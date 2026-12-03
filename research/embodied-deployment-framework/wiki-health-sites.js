window.wikiHealthSites = [
  {
    id: "wiki-health-fourier-ruijin-m2",
    title: "上海瑞金医院 · 按上肢功能分层的卒中康复训练",
    customer: "上海交通大学医学院附属瑞金医院", site: "上海 · 瑞金医院住院康复中心",
    country: "中国", region: "cn", siteType: "实体站点", industry: "G12", segment: "康复医疗", family: "E",
    task: "测量主动可达范围并以个体化助力或阻力训练上肢",
    vendor: "傅利叶智能", form: "ArmMotus M2 上肢末端执行器式康复机器人", route: "modular", stage: "ended", year: "2024 年公布结果",
    technology: "每次训练前用机器人测试患者能到达的位置，并将实际测得的运动范围用于限定训练工作区。助力或阻力由治疗师按患者本次测试表现逐步校准。训练中患者抓住机器人手柄，机器人向当次变化的目标位置提供导引、助力或阻力。",
    operation: "瑞金医院住院康复中心将商业设备用于单盲随机对照试验。2020 年至 2021 年入组，训练在治疗师监督下进行，每人约四周。",
    outcome: "53 人随机分组，48 人完成干预。论文报告机器人训练组的上肢运动评分改善速度高于对照组，日常生活能力评分组间差异未达显著。样本是单中心临床试验。",
    differentiation: "医院公开了人机交互的作用力校准、实时手柄控制、完成试验人数及对照证据，可与日常康复部署对照。",
    demo: "https://www.frontiersin.org/journals/neurology/articles/10.3389/fneur.2024.1453508/full", demoLabel: "查看临床试验流程与设备图",
    sources: [
      {label: "瑞金医院研究团队 · 住院现场、设备、干预方式和试验结果", url: "https://www.frontiersin.org/journals/neurology/articles/10.3389/fneur.2024.1453508/full"},
      {label: "中国临床试验注册中心 · ChiCTR2000039010", url: "https://www.chictr.org.cn/showproj.html?proj=61834"}
    ]
  },
  {
    id: "wiki-health-fourier-barrow-weekend",
    title: "美国巴洛神经研究所 · 周末住院机器人康复",
    customer: "Barrow Neurological Institute", site: "美国亚利桑那州凤凰城 · 巴洛神经研究所住院康复单元",
    country: "美国", region: "overseas", siteType: "实体站点", industry: "G12", segment: "康复医疗", family: "E",
    task: "按不同功能障碍为住院患者提供周末上肢辅助康复",
    vendor: "傅利叶智能等设备商", form: "ArmMotus M2 上肢末端执行器与其他多型号康复设备", route: "modular", stage: "ended", year: "2026 年公布结果",
    technology: "项目明确使用 ArmMotus M2。该型号以手柄反馈约束患者可达范围，并施加对应练习目标的导引、助力或阻力。该站点的治疗师依据患者关节活动度、耐受和治疗目标实时选择设备，论文未披露 M2 单独的作用力记录。",
    operation: "2022 年 1–4 月，北亚利桑那大学作业治疗学生在院方持证治疗师监督下补充周末训练，提供与实际患者功能目标相配的设备选择。",
    outcome: "整个多设备项目覆盖 55 人、120 次训练，论文没有分列 M2 单机的参与次数或疗效。",
    differentiation: "项目在实际住院单元扩充周末训练，验证了持证治疗师监督与专业实训相结合的运营流程。",
    sources: [
      {label: "巴洛神经研究所和北亚利桑那大学 · 现场、设备清单与周末实训结果", url: "https://europepmc.org/articles/PMC13283011"},
      {label: "瑞金医院同型号研究 · ArmMotus M2 作用力和目标适配机制", url: "https://www.frontiersin.org/journals/neurology/articles/10.3389/fneur.2024.1453508/full"}
    ]
  },
  {
    id: "wiki-health-fourier-yongci",
    title: "上海永慈康复医院 · 多工位物联网康复港",
    customer: "上海永慈康复医院（盈康生命托管）", site: "上海 · 永慈康复医院智能物联康复港",
    country: "中国", region: "cn", siteType: "实体站点", industry: "G12", segment: "康复医疗", family: "E",
    task: "在治疗师跨工位监督下提供力反馈康复训练",
    vendor: "傅利叶智能", form: "上下肢、腕踝训练机器人与康复信息管理系统", route: "modular", stage: "live", year: "2023 年确认采购及应用",
    technology: "医院参与的康复机器人项目采用感知患者发力的力反馈方案，以按需提供助力或阻力。康复港配置多工位、联网管理和治疗师监督。公开资料没有列出院内各机型的单独控制参数。",
    operation: "托管医院采购设备并用于患者训练。盈康生命也披露，傅利叶将部分新品放在康复港，供医院定期免费试用。",
    outcome: "合作方称多工位可由一名治疗师管理，未提供同期开工率、分设备疗效或支付数据。",
    differentiation: "院方对同一现场分别使用采购和免费试用两种机制。跨工位管理减少了治疗师逐台操作的需求。",
    commercial: {offer: "医院采购用于康复港的设备，并接受供应商新品的定期免费试用", payment: "采购金额、付款节点和免费试用后的转购条件未披露", source: {label: "盈康生命投资者互动答复 · 采购与免费试用", url: "https://www.163.com/dy/article/I8PSEB6U05198ETO.html"}},
    sources: [
      {label: "盈康生命投资者互动答复 · 采购与免费试用", url: "https://www.163.com/dy/article/I8PSEB6U05198ETO.html"},
      {label: "盈康生命投资者答复 · 永慈现场建设和应用", url: "https://stock.stockstar.com/RB2025020600015967.shtml"},
      {label: "傅利叶联合项目材料 · 自适应力反馈及多工位部署", url: "https://www.sohu.com/a/560217618_120178509"}
    ]
  }
];
