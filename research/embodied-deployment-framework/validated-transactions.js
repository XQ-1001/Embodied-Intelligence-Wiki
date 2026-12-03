(() => {
  const misoSec = {
    label: "Miso Robotics · 美国证交会申报文件",
    url: "https://www.sec.gov/Archives/edgar/data/1710670/000110465921059344/tm2114854d1_partii.htm"
  };
  window.deploymentValidatedTransactions = [
    {
      sites: ["CN-GALBOT"], asOf: "2025-08",
      offer: "机器人零售点面向消费者销售商品并完成取货和交付。",
      basis: "消费者按商品购买。部署商与场地的租赁、分成及服务结算未公开。"
    },
    {
      sites: ["CN-ISV"], asOf: "2023-08",
      offer: "易思维披露该涂装修饰线经过发包、改造后进入批量应用，视觉和磨抛由不同供应方交付。",
      basis: "完整工位与各分项报价未公开。"
    },
    {
      sites: ["US-ARVATO"], asOf: "客户投用披露",
      offer: "Boston Dynamics 披露 Arvato 购入 Stretch，Arvato 公告 Louisville 首两台已投用。",
      basis: "硬件采购。设备价格、集成费与售后结算未公开。"
    },
    {
      sites: ["US-MISO-DODGER"], asOf: "2018",
      offer: "Compass Group／Levy 现场试点协议，包含采购与服务。",
      amount: "6 万美元设备采购价，另收每年 6,000 美元服务费。",
      payment: "设备采购价约定预付，服务费按年计。实收未公开。",
      source: misoSec
    },
    {
      sites: ["US-MISO-CHASE"], asOf: "2019",
      offer: "在 Chase Field 的独立场地合同，包含安装与按使用收费。",
      amount: "每台 17,500 美元安装费，每次使用或活动 75 美元。",
      payment: "公开文件列明约定费率，账期和实收未公开。",
      source: misoSec
    },
    {
      sites: ["US-MISO-FORT"], asOf: "2019",
      offer: "CaliBurger 主协议约定整机采购与后续订阅。SEC 文件同时披露 Fort Myers 门店已装机两台。",
      basis: "主协议每台设备 5 万美元，另收每台每月 1,000 美元，约定每台至少运营 5 年。",
      payment: "门店的单独发票、合同项下实收和账期未公开。",
      source: misoSec
    },
    {
      sites: ["field-sydney-cleanup"],
      offer: "供应商披露以 RaaS 提供 WasteShark 水面清理。",
      risk: "供应商提供维护和软件升级。费率和账期未公开。",
      source: {
        label: "RanMarine · BIC Consolidated 站点案例",
        url: "https://www.ranmarine.io/success_story/bic-consolidated/"
      }
    }
  ];
})();
