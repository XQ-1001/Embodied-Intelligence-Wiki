(() => {
  const stages = {
    live: { label: "已投运", description: "有现场投入实际业务流程的公开证据。连续运行时段与班次指标按已披露范围记录。" },
    running: { label: "常态作业", description: "有日常班次、重复执行或跨期业务作业的公开证据。记录对应公开观察窗口。" },
    accepted: { label: "已验收", description: "公开材料确认项目或设备通过验收。验收范围与实际运行阶段分别记录。" },
    pilot: { label: "现场试运行", description: "在具名现场完成有限期的真实工况工作或验证。有时间记录时标明试运行窗口。" },
    demonstration: { label: "现场示范", description: "在具名真实现场展示了具体工序。公开证据覆盖示范期间。" },
    ended: { label: "项目期结束", description: "公开材料证实试验、活动或服务期结束。记录保留其历史应用阶段。" }
  };
  const gaps = {
    searched: ["待证", "已检索，公开证据不足"],
    notApplicable: ["不适用", "按工序口径不适用"],
    regional: ["区内无", "该区域暂无入库案例"],
    pending: ["待复核", "仍待复核"]
  };
  const release = (label, url, lastChecked = "2026-12-04") => ({ label, url, lastChecked });
  const longcheerApril = release("智元 · 2026 年 4 月正式产线部署公告", "https://www.agibot.com/news/newsroom/agibot-and-longcheer-technology-achieve-60");
  const longcheerJune = release("智元 · 2026 年 6 月现场公开验证", "https://www.agibot.com/news/newsroom/agibot-concludes-six-day-real-factory-li-83");
  const shanghaiJD = release("Mujin · 京东上海履约中心投运回顾", "https://gembawalk.mujin.co.jp/blog/mujin-story#jdcom-shanghai-40000-worlds-first-unmanned-facility");
  const guangzhouPost = release("广州市白云区融媒体中心 · 江高邮件处理中心现场", "https://guangzhoubaiyun.gz-cmc.com/pages/2026/08/18/80ead05177a04c239895afc6aab7028c.html");
  const ningboCustoms = release("杭州日报 · 梅山港区重箱场查验", "https://mdaily.hangzhou.com.cn/hzrb/2026/03/04/article_detail_1_20260304A1110.html");
  const doorEngineering = release("ABAGY · Door Engineering 客户案例及结果", "https://abagy.com/case-sudies/door-engineering");
  const proDig = release("ABAGY · Pro-Dig 同厂运行和增配", "https://abagy.com/case-sudies/pro-dig");
  const jinping = release("博智林 · 汕头金平多机系统验收", "https://www.bzlrobot.com/contents/11/198.html");
  const cuizhai = release("施罗德 · 济南崔寨巡检系统验收", "https://www.srodcn.com/NewsStd_1604.html");
  const novotel = release("万勋科技 · 上海海神诺富特酒店项目验收", "https://www.wissonrobotics.com/h-nd-242.html", "2026-12-03");
  const date = (label, value, kind = "evidence") => ({ label, value, kind });
  const metric = (label, value, scope, source) => ({ label, value, scope, source });
  const dates = {
    N14: [
      date("正式接入量产线披露", "2026-04-14"),
      date("六天公开验证结束披露", "2026-06-29")
    ],
    "CN-JD-SHA": [date("投运时间", "2018 年 2 月", "deployment")],
    N53: [
      date("现场引入", "2026 年 3 月", "deployment"),
      date("常态生产披露", "2026-08-18")
    ],
    "CN-MEISHAN-SEAL": [
      date("现场作业日期", "2026-03-02", "deployment"),
      date("现场报道日期", "2026-03-04")
    ],
    "dir-alpha-airport": [date("现场示范披露", "2026-11-24")],
    "cov-svc-helsingborg": [date("项目试验披露", "2025 年 10 月")],
    "field-cuizhai": [date("项目通过验收披露", "2024-01-02")],
    "coverage-field-jinping-material": [date("多机施工系统验收", "2021-12-30", "acceptance")]
  };
  const metrics = {
    N14: [
      metric("累计运行", "超过 140 小时", "4 月供应商发布的阶段数据。统计起止与接管口径未披露。", longcheerApril),
      metric("现场验证累计运行", "超过 64 小时", "6 月六天公开验证，多台机器人累计。", longcheerJune),
      metric("验证任务数", "64,828 次", "6 月六天公开验证，覆盖多台及多个生产流程。", longcheerJune)
    ],
    "CN-JD-SHA": [
      metric("日处理量", "20 万件包裹", "供应商回顾所述整仓处理量，未提供订单拣选单元的产出。", shanghaiJD)
    ],
    N53: [
      metric("单机供件峰值", "1,200 件／小时", "广州江高现场，班次平均值未披露。", guangzhouPost)
    ],
    "CN-MEISHAN-SEAL": [
      metric("箱号识别准确率", "超过 99%", "报道所述现场数据，测试样本量未披露。", ningboCustoms),
      metric("并行作业时间", "20 分钟内", "三台同时执行报道所述查验工作量，样本范围未披露。", ningboCustoms)
    ],
    "US-DOOR-ABAGY": [
      metric("已焊接零件型号", "超过 180 种", "供应商客户案例口径，生产班次及统计区间未公开。", doorEngineering)
    ],
    "US-PRODIG-ABAGY": [
      metric("首套工位运行", "超过一年", "厂商客户案例所述增配前期间。", proDig),
      metric("同厂焊接单元", "由 1 套增至 2 套", "同一终端客户的厂内扩容。", proDig)
    ],
    "dir-wisson-novotel": [
      metric("项目清洗面积和工期", "约 2,000 平方米／3 天", "一次上海海神诺富特酒店幕墙作业。", novotel)
    ]
  };
  const acceptance = {
    "field-exp-tongzhou-waste-cranes": { ...date("验收范围", "公开报道确认通州垃圾吊自动化升级项目已验收。"),
      source: release("北京时间／北京国资公司 · 通州垃圾吊升级验收", "https://item.btime.com/42g7jul196s89ordogps6sb1gmv", "") },
    "coverage-field-jinping-material": { ...date("验收范围", "2021 年 12 月 30 日验收多机施工系统。"), source: jinping },
    "field-cuizhai": { ...date("验收范围", "供应商披露崔寨污水厂智能巡检系统升级项目通过验收，验收日未列。"), source: cuizhai },
    "dir-wisson-novotel": { ...date("验收范围", "供应商披露酒店幕墙清洗项目通过验收，验收日未列。"), source: novotel }
  };
  const relatedCases = {
    "coverage-field-klaebu-bag-opening": ["coverage-field-skurve-bag-opening"],
    "coverage-field-skurve-bag-opening": ["coverage-field-klaebu-bag-opening"],
    "DE-OBETA-BER": ["wiki-am-covariant-wuerth"],
    "wiki-am-covariant-wuerth": ["DE-OBETA-BER"],
    "US-ARVATO": ["US-GAP-FISH"],
    "US-GAP-FISH": ["US-ARVATO"]
  };
  function datesFor(item) {
    return dates[item.id] || (item.year ? [date("证据年份或期间", String(item.year))] : []);
  }

  function yearBoundsFor(item) {
    const milestones = datesFor(item);
    const deployment = milestones.filter(({ kind }) => kind === "deployment");
    const sourceDates = deployment.length ? deployment : milestones;
    const years = sourceDates.flatMap(({ value }) =>
      [...value.matchAll(/\b(?:19|20)\d{2}\b/g)].map(([year]) => Number(year))
    );
    if (!years.length) return { yearStart: null, yearEnd: null, basis: "unknown" };
    return {
      yearStart: Math.min(...years),
      yearEnd: Math.max(...years),
      basis: deployment.length ? "deployment" : "evidence"
    };
  }

  const measuredUnit = /\d[\d,.]*(?:\s*[–—~～至-]\s*\d[\d,.]*)?\s*(?:%|％|小时|分钟|秒|班次|(?:万|亿)?(?:件|次|单|箱|包|票|例|公里|米|毫米|吨|公斤|平方米|公顷|亩)(?:\s*[／/]\s*(?:小时|分钟|秒|班|天|日|年))?|(?:万|亿)?(?:吨|件|箱|单)\/h|倍)/iu;
  const durationUnit = /(?:连续|累计|持续|运行|运营|用时|耗时|用过|工期|历时)[^，。；！？\d]{0,8}\d[\d,.]*(?:\s*[–—~～至-]\s*\d[\d,.]*)?\s*(?:个月|周|天|年)(?!\s*[\d月日])/u;
  const resultCue = /产(?:出|能|量)|处理|供件|峰值|节拍|耗时|用时|时长|速度|效率|吞吐|良率|每[小时分钟秒班次天日年]|准确|成功率|精度|误差|运行|完成|清扫|清洗|清洁|覆盖|减少|下降|提升|降低|挽回|节省|节约|报废|返工|替代|手术|训练|操作|实际|装卸|分拣|匹配|焊接/;

  function metricsFor(item) {
    if (metrics[item.id]) return metrics[item.id];
    const excerpts = (item.outcome || "").split(/(?<=[。；！？])/u)
      .map((sentence) => sentence.trim())
      .filter((sentence) => durationUnit.test(sentence) || measuredUnit.test(sentence) && resultCue.test(sentence));
    return excerpts.length ? [{
      label: "数量化披露摘录",
      value: excerpts.join(""),
      scope: "摘录自案例结果。指标对象、阶段与测量范围以原句和案例所附来源为准。尚待逐项回源核对。",
      kind: "excerpt"
    }] : [];
  }

  window.deploymentSiteStatus = {
    stages,
    gaps,
    datesFor,
    yearBoundsFor,
    metricsFor,
    acceptanceFor: (item) => acceptance[item.id],
    relatedCasesFor: (item) => relatedCases[item.id] || []
  };
})();
