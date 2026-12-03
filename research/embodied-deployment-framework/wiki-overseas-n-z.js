(() => {
  const source = (label, url) => ({ label, url });
  const record = (slug, fields) => ({ id: "wiki-nz-" + slug, region: "overseas", route: "modular", siteType: "实体站点", ...fields });
  const serveRobot = source("Serve Robotics · 机器人道路感知和操作说明", "https://serverobotics.com/robot");
  const serveLaundry = source("Serve Robotics · NoScrubs 洗护配送实际试点", "https://serverobotics.com/blog/autonomous-laundry-delivery-noscrubs-la");
  const serveGoldCoast = source("Serve Robotics · Gold Coast 试点及 Griffith University 基地", "https://serverobotics.com/blog/australia-s-first-delivery-robots-arrive-on-the-gold-coast");
  const vcn = source("Universal Robots／Archytas · VCN 站点与生产动作", "https://www.universal-robots.com/case-stories/vmc-peche-via-prisma/");
  const wandIcu = source("Wandercraft／Brigham and Women’s Hospital · 首例入组公告", "https://www.wandercraft.eu/articles/first-patient-enrolled-in-groundbreaking-clinical-trial-of-early-mobilization-in-icu-using-wandercrafts-self-balancing-exoskeleton");
  const wandWalk = source("Wandercraft · Walk in New York 预约、筛查与治疗流程", "https://www.wandercraft.eu/articles/announcing-walk-in-new-york-by-wandercraft-where-movement-is-medicine");
  const tomraLevitated = source("TOMRA 与 Levitated Metals · 铝合金分选线及运行实绩", "https://www.tomra.com/waste-metal-recycling/media-center/customer-stories/levitated-metals");
  const tomraSysav = source("TOMRA／STADLER · Sysav 纺织回收厂交付和政府项目", "https://www.tomra.com/waste-metal-recycling/media-center/customer-stories/sysav-industri-ab");
  const starshipBolt = source("Starship 与 Bolt · 塔林三家门店、商业合作与试行费用", "https://www.starship.xyz/press/starship-technologies-and-bolt-launch-robot-powered-grocery-delivery/");
  const starshipRobot = source("Starship · 人行道通行感知与远程监督机制", "https://www.starship.xyz/our-robots/");
  const starshipFinland = source("Starship／S Group · 芬兰实际订单和冬季技改", "https://www.starship.xyz/press/one-million-deliveries-finland/");
  const verusCases = source("Verus Digital · 博物馆和教堂具名作业", "https://verus.digital/case-studies");
  const verusRobot = source("Universal Robots · CultArm3D 按表面/几何选择相机位姿", "https://www.universal-robots.com/case-stories/verus-digital-gmbh/");
  const veho = source("Veho · Austin 实际试点启动与人员分工", "https://www.shipveho.com/news/veho-and-rivr-partner-to-improve-e-commerce-delivery-through-ai-powered-robots-d071a");
  const viridor = source("TOMRA／STADLER／Viridor · Masons 回收站改造、招采与运行", "https://www.tomra.com/waste-metal-recycling/media-center/customer-stories/viridor");

  window.wikiOverseasNZ = [
    record("vcn-laser-marking", {
      title: "VCN Industries · 松散牙科植入件激光打标",
      customer: "VCN Industries", site: "法国多尔多涅省 · Sigoulès-et-Flaugeac 生产车间", country: "法国",
      industry: "G4", segment: "精密医疗器械制造", family: "B", task: "小型植入件散料抓取、校位与激光打标",
      vendor: "Universal Robots／Archytas Robotics", form: "UR5e 协作机械臂、振动料盘与视觉相机", stage: "running", year: "截至 2026 年披露",
      technology: "相机识别未定位的微型植入件并将实际坐标送入机器人。缺料时触发补料，机械臂依坐标抓取后用定位治具复位，再送入激光打标机。",
      operation: "现有生产车间已形成白班与无人夜班的连续打标流程。",
      outcome: "供应商披露月打标最高约 3 万件，生产率提升约 50%。这两个值由案例报告给出。",
      differentiation: "针对随机散落且尺寸小的植入件，结合在线补料、坐标抓取和复位治具，允许单站夜间运行。",
      demo: vcn.url, demoLabel: "查看现场图片与工艺说明", sources: [vcn]
    }),
    record("serve-noscrubs-la", {
      title: "洛杉矶 · NoScrubs 洗护订单末端配送",
      customer: "NoScrubs Laundry", site: "美国洛杉矶 · NoScrubs 开放的试点配送街区", country: "美国", siteType: "运营区",
      industry: "G7", segment: "本地生活履约", family: "G", task: "人行道自主运送洗护订单",
      vendor: "Serve Robotics", form: "四轮人行道低速配送机器人", stage: "pilot", year: "2026",
      technology: "机器人用车载感知识别人行道通行条件、行人和交叉口，连续估计位置并更新轨迹。配送匹配另按时段、可用车辆与货舱条件决定。",
      operation: "在洛杉矶指定街区使用已运营的餐食配送车队交付洗护订单，用户在 NoScrubs 应用选择时间窗。",
      outcome: "供应商确认试点已向部分居民开放。单量、合同费率和接管率未披露。",
      differentiation: "洗护交付有预约回送窗口，能够利用餐饮高峰之外的现有车队，验证同一车队跨业态的运营方式。",
      demo: serveLaundry.url, demoLabel: "查看洗护配送现场", sources: [serveLaundry, serveRobot]
    }),
    record("serve-gold-coast-doordash", {
      title: "澳大利亚黄金海岸 · 园区外卖人行道配送",
      customer: "DoorDash／Gnocchi Gnocchi／Griffith University", site: "澳大利亚 Southport · Gold Coast Health and Knowledge Precinct", country: "澳大利亚", siteType: "运营区",
      industry: "G7", segment: "餐食末端配送", family: "G", task: "校医创新园区人行道路段送餐与回库",
      vendor: "Serve Robotics", form: "四轮人行道低速配送机器人", stage: "pilot", year: "2026",
      technology: "机器人车载感知识别人行道交通参与者，动态规划通行和减速动作。班次结束后从配送片区返回校内运营基地。",
      operation: "本地餐厅先通过 DoorDash 向指定片区顾客开放，下班后机器人回到 Griffith University。",
      outcome: "项目已开始实际接单，公开口径为试点。服务规模、持续订单量和平台结算未披露。",
      differentiation: "从开放街区的餐厅订单运行至名校管理的固定回库点，DoorDash 接单与校方提供运营基地共同构成交付。",
      demo: serveGoldCoast.url, demoLabel: "查看黄金海岸项目", sources: [serveGoldCoast, serveRobot]
    }),
    record("wandercraft-ny-clinic", {
      title: "纽约社区诊所 · 按患者体征调整步态训练",
      customer: "Walk in New York", site: "美国纽约市曼哈顿 · Park Avenue South 345 号康复诊所", country: "美国",
      industry: "G12", segment: "康复医疗", family: "E", task: "个体化走路训练与自主平衡支持",
      vendor: "Wandercraft", form: "Atalante X 自平衡外骨骼", stage: "live", year: "2026",
      technology: "外骨骼按患者移重和姿态反馈调整髋、膝与踝执行器，临床人员根据人体测量和目标设置步态参数。",
      operation: "持证治疗师提供一对一项目。预约筛查后患者进入按周排班的外骨骼训练，单次活动产生客观运动指标。",
      outcome: "具名门诊开放预约，常规疗程通常每周两至三次，收费、保险安排与样本临床效果未披露。",
      differentiation: "具名社区门诊直接提供预约、体征测量、步态参数调整和连续治疗。",
      sources: [wandWalk, source("Walk in New York · 诊所地址及患者服务", "https://www.winypt.health/"), source("Wandercraft · Atalante 自平衡系统", "https://www.wandercraft.eu/atalante")]
    }),
    record("wandercraft-bwh-icu", {
      title: "波士顿 BWH 重症监护 · 胸外科术后早期活动试验",
      customer: "Brigham and Women’s Hospital", site: "美国波士顿 · Brigham and Women’s Hospital ICU", country: "美国",
      industry: "G12", segment: "康复医疗", family: "E", task: "胸外科术后重症患者辅助站立与步行",
      vendor: "Wandercraft", form: "Atalante X 自平衡外骨骼", stage: "pilot", year: "2026",
      technology: "自平衡控制根据佩戴者的姿态与重心变化调节髋、膝、踝关节，训练时由临床人员操作与监护。",
      operation: "在真实重症监护场景验证术后早期站立与移动的可行性及人员需求。",
      outcome: "2026 年 1 月供方与院方负责人确认首例入组。公开材料暂未给疗效、使用规模或结算条款。",
      differentiation: "作业对象是急性术后患者的早期活动流程，临床评估重点为可行性、安全性及人员负担。",
      sources: [wandIcu, source("ClinicalTrials.gov · 登记的作业现场及收治方案", "https://clinicaltrials.gov/study/NCT07220733"), source("Wandercraft · Atalante 自平衡系统", "https://www.wandercraft.eu/atalante")]
    }),
    record("tomra-levitated-alloy", {
      title: "Levitated Metals · 混合废铝合金分选",
      customer: "Levitated Metals", site: "美国得州 New Caney · Levitated Metals 废铝处理厂", country: "美国",
      industry: "G3", segment: "金属回收", family: "E", task: "重介质精选后废铝逐件识别与按合金分离",
      vendor: "TOMRA／WENDT", form: "AUTOSORT PULSE 3D、LIBS 与气动剔选单元", stage: "running", year: "2026",
      technology: "机器视觉将贴靠或有重叠的碎片逐件分离建模，3D 定位决定激光采样点，材料光谱分析后触发对应位置的实体剔选。",
      operation: "在既有重介质精选厂，其混合铝料经过第二段精分，单独提取 5052 与 6063 目标合金。",
      outcome: "受访厂方称扩建后已有数月持续作业，现场按 24 小时运行，观察到适配来料超过每小时 10 吨的运行速度。",
      differentiation: "分类变量是铝合金元素组成与碎片真实几何。尽调前先用实际原料在供应链测试中心试验，随后购入分选和质量复核设备。",
      commercial: { offer: "来料试验后购入 AUTOSORT PULSE 并配 X-TRACT 复核", payment: "采购价格、验收支付比例及账期未披露", source: tomraLevitated },
      sources: [tomraLevitated]
    }),
    record("tomra-sysav-textile", {
      title: "瑞典马尔默 · 混合旧纺织品按纤维与颜色分选",
      customer: "Sysav Industri AB", site: "瑞典马尔默 · SIPTex 纺织品回收厂", country: "瑞典",
      industry: "G6", segment: "环境治理", family: "E", task: "整件纺织品的纤维和颜色识别与分流",
      vendor: "TOMRA／STADLER", form: "AUTOSORT NIR/VIS 光谱感知与气流分选单元", stage: "live", year: "2020",
      technology: "近红外与可见光扫描材料的纤维和颜色，系统按识别类别和传送位置触发对应气流分选。来料包括裁片、衣物和带非纺织小附件的家纺。",
      operation: "从 Avesta 验证厂逐步扩大至工业设施。四台识别单元联动送料和输送，人员主要负责启停、投放原包与移走成品。",
      outcome: "2020 年交付投运，单线设计能力最高每小时约 4.5 吨。2025 年 12 月 Sysav 宣布启动资产处置，指出回收料自 2024 年起缺稳定销路。",
      differentiation: "纤维实测补足标签不准的问题。政府资助项目覆盖来料实测、小型试点和工厂交付。",
      commercial: { offer: "政府资助的 SIPTex 项目采购整线，TOMRA 与 STADLER 共同交付", payment: "设备合同金额和账期未披露", source: tomraSysav },
      sources: [tomraSysav, source("Sysav · 投运、下游销路和资产处置状态", "https://www.sysav.se/om-oss/press-och-media/nyheter/sysav-inleder-process-for-avyttring-av-textilsorteringsanlaggningen-siptex/"), source("TOMRA · AUTOSORT 实时识别与气流分选方式", "https://www.tomra.com/waste-metal-recycling/products/machines/autosort")]
    }),
    record("starship-tallinn-bolt", {
      title: "塔林 · Bolt Market 食杂商品末端配送",
      customer: "Bolt Market／Bolt Food", site: "爱沙尼亚塔林 · Tulika、Pallasti 和 Mustika 三店配送区", country: "爱沙尼亚", siteType: "运营区",
      industry: "G7", segment: "即时零售", family: "G", task: "人行道自主杂货订单配送",
      vendor: "Starship Technologies", form: "带相机和多传感器的六轮低速配送机器人", stage: "live", year: "2024",
      technology: "相机和其他车载传感器用于识别行人、车辆和路口，机器人随现场状态选择等待或跨越，并由远程人员按需监督。",
      operation: "三个具名 Bolt Market 门店通过同一个 Bolt Food 应用接入配送，顾客可下单新鲜食品、日用商品等。",
      outcome: "双方确认 2024 年 10 月向约 18 万居民开放选项。首发阶段对顾客免机器人配送费，企业间分账未披露。",
      differentiation: "在本地第三方即时配送平台内交付杂货订单，三店作为同一运营区计数。",
      commercial: { offer: "Starship 与 Bolt 商业合作，机器人配送嵌入 Bolt Food 下单入口", payment: "上线期顾客免配送费。企业间定价与结算未披露", source: starshipBolt },
      demo: starshipBolt.url, demoLabel: "查看塔林三店配送项目", sources: [starshipBolt, starshipRobot]
    }),
    record("starship-rovaniemi-sgroup", {
      title: "芬兰罗瓦涅米 · 冬季雪地食杂配送",
      customer: "S Group／S-kaupat", site: "芬兰拉普兰 · 罗瓦涅米冬季服务区", country: "芬兰", siteType: "运营区",
      industry: "G7", segment: "即时零售", family: "G", task: "积雪低温人行道自主配送食品杂货",
      vendor: "Starship Technologies", form: "带冬胎与积雪识别软件的六轮配送机器人", stage: "running", year: "2025",
      technology: "当感知识别路面雪堆时，控制软件更新路径并调节驱动，冬季轮胎提高牵引力。",
      operation: "通过 S-kaupat 服务，在芬兰北部的罗瓦涅米全年配送杂货，项目进入第三个冬季。",
      outcome: "联合公告披露芬兰网络不到三年完成 100 万单，罗瓦涅米单区订单和当地单位履约成本未披露。",
      differentiation: "积雪同时影响路线与车轮牵引，冬季版本必须识别雪堆和维持路面附着。",
      sources: [starshipFinland, starshipRobot]
    }),
    record("verus-eichstaett-cathedral", {
      title: "艾希施泰特主教座堂 · 就地扫描脆弱文物",
      customer: "艾希施泰特主教座堂文物项目（ArcTron3D 联合实施）", site: "德国巴伐利亚州 · Eichstätt Cathedral", country: "德国",
      industry: "G8", segment: "文物数字化", family: "C", task: "浮雕与雕塑近距离自适应 3D 采集",
      vendor: "Verus Digital／Universal Robots", form: "CultArm3D FT20 协作臂、相机和环形照明", stage: "ended", year: "截至 2026 年披露",
      technology: "系统从对象表面和几何判断所需视角，控制协作臂移动并以近距离调整相机位姿，然后用图像生成高精度带色三维模型。",
      operation: "FT20 在主教座堂内部扫描未拆移的艺术品、雕塑和浮雕，由 Verus Digital 与 ArcTron3D 现场实施。",
      outcome: "项目方公布现场完成数字化。工时节省、站点价格和后续批量安排未披露。",
      differentiation: "对体积大且脆弱的非标准文物在原地多视角扫描，工件位置由建筑与保护条件限制。",
      demo: verusCases.url, demoLabel: "查看现场扫描与案例", sources: [verusCases, verusRobot]
    }),
    record("verus-karlsruhe-vases", {
      title: "卡尔斯鲁厄 · 古代陶瓶馆藏批量扫描",
      customer: "Badisches Landesmuseum", site: "德国卡尔斯鲁厄 · 巴登州立博物馆馆藏数字化项目", country: "德国",
      industry: "G8", segment: "文物数字化", family: "C", task: "大批异形古代陶瓶三维采集",
      vendor: "Verus Digital／Universal Robots", form: "CultArm3D 协作臂与多视角摄影系统", stage: "ended", year: "截至 2026 年披露",
      technology: "实时获得陶器表面轮廓和材质的视觉信息，据此调整拍摄影像所需的相机位姿，采样充分后重建三维模型。",
      operation: "博物馆因宫殿维修启动 3D4Vases 项目，使用 CultArm3D 为馆藏古代陶瓶建立数字档案。",
      outcome: "项目方案方称单只古代陶瓶的扫描时间由数小时降至数分钟，公开文档未给工时样本量。",
      differentiation: "任务重心是数千只不规则馆藏的批量周转和公开目录访问，独立于不可搬移文物的原地扫描。",
      demo: verusCases.url, demoLabel: "查看 3D4Vases 项目", sources: [verusCases, verusRobot]
    }),
    record("rivr-veho-austin", {
      title: "奥斯汀 Veho · 轮腿机器人从车边配送到门口",
      customer: "Veho", site: "美国得州奥斯汀 · Veho 包裹配送试点路线", country: "美国", siteType: "运营区",
      industry: "G7", segment: "社区末端配送", family: "G", task: "跨人行道、门槛和台阶将电商包裹运到收件人门口",
      vendor: "RIVR（原 Swiss-Mile）", form: "轮腿式配送机器人与既有配送车辆", stage: "pilot", year: "2025", route: "model",
      technology: "基于强化学习的运动控制结合现场地形感知，根据门口动线、台阶和非平整表面切换滚动或抬腿动作，再调整放件路径。",
      operation: "物流司机承担车辆运输，机器人承担最终入户路段，RIVR 人员随行观察，交付通过 Veho 应用回传。",
      outcome: "运营方确认 2025 年 5 月开始 Austin 实际试点。缴付费用、日均订单和跨城市扩张实绩未披露。",
      differentiation: "末端作业包含台阶与庭院等地形变化。支持从既有送货车出发形成不同的人工和机器人分工。",
      demo: "https://www.shipveho.com/rivr", demoLabel: "查看 Veho 与 RIVR 现场展示",
      sources: [veho, source("Veho · 司机随行与门口交付流程", "https://www.shipveho.com/blog/veho-x-rivr-bringing-ai-powered-robots-to-parcel-delivery"), source("RIVR · 地形学习与轮腿控制", "https://www.rivr.ai/technology.html")]
    }),
    record("tomra-viridor-masons", {
      title: "英国 Masons · 在同厂回收多类高纯度塑料",
      customer: "Viridor／Suffolk Waste Partnership", site: "英国英格兰伊普斯威奇近郊 · Masons 材料回收设施", country: "英国",
      industry: "G6", segment: "环境治理", family: "E", task: "混合干燥家居回收物按聚合物、纸类与姿态分离",
      vendor: "TOMRA／STADLER UK", form: "AUTOSORT 光谱识别与气流剔选单元", stage: "running", year: "2021",
      technology: "用光谱感知各件混合废物的材料特性并定位后独立分离，二次工序按目标聚合物，纸类和纸板分别纯化。",
      operation: "在既有回收厂更新产线，新增十一套光选单元并更新一套既有装置软件，先做机械预分再分离各目标材料。",
      outcome: "供应方披露现场升至每年约 7.5 万吨满负荷，报纸和宣传页纯度约 98.5%，PET、HDPE 等若干塑料类达到 95% 以上。",
      differentiation: "运营商在招标文件点名指定光谱分选，项目新增同厂深加工能力，不再需要将对应塑料送往 Rochester 复处理。",
      commercial: { offer: "地方废物服务十年续约框架下实施的回收站改造，整线安装由 STADLER 执行", amount: "改造项目披露投资 1,540 万英镑，包含多种机械、电气和分选设备", payment: "TOMRA 单项价格、实际回款和分期未披露", source: viridor },
      sources: [viridor, source("TOMRA · AUTOSORT 光学识别与执行", "https://www.tomra.com/waste-metal-recycling/products/machines/autosort")]
    })
  ];
})();
