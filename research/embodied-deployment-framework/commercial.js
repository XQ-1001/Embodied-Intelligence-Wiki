(() => {
  const amountTypes = {
    contract: "站点合同价",
    master: "主协议费率",
    list: "公开产品报价",
    group: "集团采购额",
    investment: "整线项目投资额",
    consumer: "消费者上线价"
  };
  const paymentTypes = {
    contract: "站点合同",
    master: "主协议",
    list: "产品公开条款",
    consumer: "消费者计费或结算",
    waiver: "消费者免收政策",
    sharing: "项目收益分成"
  };

  const classifications = {
    "CN-GALBOT": { paymentType: paymentTypes.consumer },
    "US-MISO-DODGER": { amountType: amountTypes.contract, paymentType: paymentTypes.contract },
    "US-MISO-CHASE": {
      amountType: amountTypes.contract, paymentType: paymentTypes.contract,
      payment: "合同约定按次使用或活动收费。账期及实收未披露。"
    },
    "US-MISO-FORT": {
      amountType: amountTypes.master, paymentType: paymentTypes.master,
      amount: "CaliBurger 主协议约定每台设备 50,000 美元，另收每台每月 1,000 美元。",
      basis: "购买设备后按台、按月收取订阅费。",
      payment: "主协议约定每台设备至少运营 5 年。Fort Myers 门店发票、账期及实收未披露。"
    },
    "dir-tutor-productiv": { amountType: amountTypes.list, paymentType: paymentTypes.list },
    "mob-way-phoenix": { paymentType: paymentTypes.consumer, sourceIndex: 1 },
    "mob-way-bay": { paymentType: paymentTypes.consumer, sourceIndex: 2 },
    "mob-way-austin": {
      paymentType: paymentTypes.consumer,
      offer: "乘客通过 Uber 预约 Austin 服务区的无人驾驶网约车。",
      payment: "行程价格和支付由 Uber 平台处理。车队与平台的结算未披露。"
    },
    "mob-pony-gz": { paymentType: paymentTypes.consumer },
    "mob-pony-sz": { paymentType: paymentTypes.consumer, sourceIndex: 1 },
    "mob-we-ad": {
      offer: "文远知行在阿布扎比通过当地合作平台提供按需载客。",
      payment: "当地票价、支付渠道和平台结算条件未见于所引商业运营材料。",
      sourceIndex: 1
    },
    "mob-mt-huaxi": {
      offer: "医院与美团合作，开通检验样本等医疗物资的配送航线。该航线的采购费用和支付条件未公开。"
    },
    "mob-av-city-aus": {
      offer: "Avride 通过外卖平台在奥斯汀社区提供地面即时配送。",
      payment: "当地用户配送费、平台分成和运营方结算未披露。"
    },
    "mob-aur-mm": { sourceIndex: 1 },
    "US-GXO-DIGIT-FB": { sourceIndex: 1 },
    "forward-caglia-cmi": {
      amount: "", paymentType: paymentTypes.sharing,
      payment: "公开案例称新增铝罐回收收入的 50% 分给行业协会。账期与实收未披露。",
      commercialNote: "设备租期两年。"
    },
    "forward-terra-walk-hadrian": {
      amountType: amountTypes.list,
      amount: "Hadrian 设备公开基础价约 780 万澳元，选配和关税另计。TerraWalk 施工费未披露。"
    },
    "forward-kent-county-amp": {
      amount: "",
      commercialNote: "供方估计机器人投资回收期低于两年。采购金额未披露。"
    },
    "forward-portsmouth-spsa-amp": {
      amount: "",
      commercialNote: "处理服务合同期 20 年。既有设施年处理能力为 108,000 吨，区域系统设计能力为 540,000 吨／年。"
    },
    "dir-annu-fulin": { amountType: amountTypes.group },
    "cn-more-medbot-shigatse": {
      amount: "",
      commercialNote: "医院首例公告称试用援助不增加当地医院及患者的经济负担。"
    },
    "wiki-am-zoox-san-francisco": {
      amount: "", paymentType: paymentTypes.waiver,
      payment: "受邀用户免费试乘。"
    },
    "wiki-am-amazon-primeair-tolleson": { paymentType: paymentTypes.consumer },
    "wiki-am-amazon-pharmacy-college-station": {
      amount: "", paymentType: paymentTypes.waiver,
      payment: "试点期间，合格处方订单在结账时可选择免收额外无人机运费的配送。处方本身支付条件未公开。"
    },
    "wiki-nz-starship-tallinn-bolt": { paymentType: paymentTypes.waiver },
    "wiki-nz-tomra-viridor-masons": { amountType: amountTypes.investment },
    "cn-followup-x-square-58-shenzhen": { amountType: amountTypes.consumer, paymentType: paymentTypes.consumer }
  };

  function correctRecord(record) {
    if (record.id !== "mob-av-city-aus") return record;
    return {
      ...record,
      operation: "奥斯汀社区商户的外卖订单由平台派单，机器人沿开放人行道把餐食送至用户指定的接收点。"
    };
  }

  function prepare(deals, recordById) {
    return deals.map((deal) => {
      const firstSite = recordById.get(deal.sites[0]);
      const { sourceIndex = 0, ...changes } = classifications[deal.sites[0]] || {};
      const caseSource = firstSite?.sources?.[sourceIndex];
      return {
        ...deal,
        ...changes,
        provider: deal.provider || firstSite?.vendor,
        source: deal.source || caseSource,
        sourceScope: deal.source ? "商业资料" : "关联案例来源"
      };
    });
  }

  function summarize(deals, matchingIds) {
    const commercialCases = new Set();
    const termsCases = new Set();
    const monetaryCases = new Set();
    const receiptCases = new Set();
    const amountsByType = new Map();
    for (const deal of deals) {
      const sites = deal.sites.filter((id) => matchingIds.has(id));
      if (!sites.length) continue;
      for (const id of sites) {
        commercialCases.add(id);
        if (deal.paymentType) termsCases.add(id);
        if (deal.receipt) receiptCases.add(id);
        if (deal.amountType && deal.amount) {
          monetaryCases.add(id);
          if (!amountsByType.has(deal.amountType)) amountsByType.set(deal.amountType, new Set());
          amountsByType.get(deal.amountType).add(id);
        }
      }
    }
    return {
      cases: matchingIds.size,
      commercialCases: commercialCases.size,
      termsCases: termsCases.size,
      monetaryCases: monetaryCases.size,
      receiptCases: receiptCases.size,
      amountTypes: Object.fromEntries([...amountsByType].map(([type, sites]) => [type, sites.size]))
    };
  }

  window.deploymentCommercial = { correctRecord, prepare, summarize };
})();
