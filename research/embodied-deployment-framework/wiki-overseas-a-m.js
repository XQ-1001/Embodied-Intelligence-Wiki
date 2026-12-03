window.wikiOverseasAM = [
  {
    id: "wiki-am-amazon-vulcan-spokane",
    customer: "Amazon", site: "华盛顿州 Spokane · Amazon 履约中心",
    region: "overseas", country: "美国", industry: "G7", segment: "电商仓储",
    family: "A", task: "高低层拥挤储格内触觉放货与视觉取件",
    form: "Vulcan 触觉工作站 · 双工具机械臂", vendor: "Amazon Robotics",
    stage: "live", route: "model", year: "2025",
    operation: "接管人工货架高、低层储格的拣放。入库时在拥挤软格中挪开已有物品后送入新件，拣货时从格中提取目标商品。",
    technology: "立体视觉判断余量，入库工具移开现有物品并按货物大小和形状调压。拣取工具视觉选吸点并检查是否误带其他商品。",
    differentiation: "高、低货位中的柔性分隔和未定姿态的既有库存共同约束接触动作。系统不能妥善处理某件货时交给员工。",
    outcome: "Amazon 明确列出 Spokane 与 Hamburg 两个作业地区，按同一机制和工况合并展示。公开能力约覆盖 75% 商品类型，是系统能力口径。",
    image: "assets/wiki-am-amazon-vulcan-spokane.jpg",
    imageAlt: "Vulcan 机械臂在储格前抓取纸盒", credit: "Amazon · 设备使用图",
    demo: "https://www.aboutamazon.com/news/operations/amazon-vulcan-robot-pick-stow-touch",
    demoLabel: "查看 Vulcan 实际拣取与放货",
    sources: [{label:"Amazon · Spokane 和 Hamburg 实施、抓取与推挪动作",url:"https://www.aboutamazon.com/news/operations/amazon-vulcan-robot-pick-stow-touch"}]
  },
  {
    id: "wiki-am-amazon-sparrow-shreveport",
    customer: "Amazon", site: "路易斯安那州 Shreveport · Amazon 下一代履约中心",
    region: "overseas", country: "美国", industry: "G7", segment: "电商仓储",
    family: "A", task: "订单拣取后对混放余货逐件抓取和并箱",
    form: "Sparrow 机器视觉机械臂", vendor: "Amazon Robotics",
    stage: "running", route: "model", year: "2024",
    operation: "从混放料箱识别、抓取及归并余货，后续满箱返库。站点还应用另外的订单包裹机械臂处理已包装对象。",
    technology: "计算机视觉和 AI 将箱中外形、尺寸、质量及姿态不同的商品转为可选抓取目标，逐件搬入库存周转箱。",
    differentiation: "工序发生在员工取出订单商品后的库存归并。末端处理的是未标准外包的零售商品。",
    outcome: "Amazon 官方披露已在 Shreveport 使用。Houston 先行中心亦部署 Sequoia 与 Sparrow 的归并工序，作为同机制对照。",
    image: "assets/wiki-am-amazon-sparrow-shreveport.jpg",
    imageAlt: "Shreveport 履约中心的机器人作业场景", credit: "Amazon · 现场组图",
    demo: "https://www.aboutamazon.com/news/operations/amazon-fulfillment-center-robotics-ai",
    demoLabel: "查看 Shreveport 现场图片",
    sources: [
      {label:"Amazon · Shreveport 履约中心的实际作业",url:"https://www.aboutamazon.com/news/operations/amazon-fulfillment-center-robotics-ai"},
      {label:"Amazon · Houston 先行点与 Sparrow 余货归并流程",url:"https://www.aboutamazon.com/news/operations/amazon-introduces-new-robotics-solutions"}
    ]
  },
  {
    id: "wiki-am-amazon-robin-shreveport",
    customer: "Amazon", site: "路易斯安那州 Shreveport · Amazon 下一代履约中心",
    region: "overseas", country: "美国", industry: "G7", segment: "电商物流",
    family: "A", task: "混放软袋与纸箱的视觉拆堆、转向读标及分流",
    form: "Robin 固定视觉拣选机械臂", vendor: "Amazon Robotics",
    stage: "running", route: "model", year: "2024",
    operation: "将输送线上的软包裹和纸箱逐件拾起，转动搜寻标签，扫码后把包裹放入后续载具。",
    technology: "机器学习视觉对堆叠来料逐件分割并决定抓点和抓取顺序。标签难以识别或外包受损时改变去向，把包裹交给人工处理。",
    differentiation: "出库已封装邮件混线，旋转读码及异常送人工。与同站 Sparrow 的入库单品归并有独立的工艺、物料和检验要求。",
    outcome: "Amazon 2024 年正式披露 Robin 已在 Shreveport 站点应用。具体站点单机性能及收费未披露，Amazon 自建自用。",
    demo: "https://www.amazon.science/latest-news/amazon-robotics-see-robin-robot-arms-in-action", demoLabel: "观看 Robin 抓取和翻转混放包裹",
    sources: [
      {label:"Amazon · Shreveport 具名现场及设备",url:"https://www.aboutamazon.com/news/operations/amazon-fulfillment-center-robotics-ai"},
      {label:"Amazon Science · Robin 视觉得出抓取和异常分流动作",url:"https://www.amazon.science/latest-news/amazon-robotics-see-robin-robot-arms-in-action"}
    ]
  },
  {
    id: "wiki-am-boston-mras",
    customer: "ST Engineering MRAS", site: "马里兰州 Baltimore · Middle River Aerostructure Systems 工厂",
    region: "overseas", country: "美国", industry: "G3", segment: "航空复合材料制造",
    family: "C", task: "压力釜等关键设备热声巡检与旧车间三维补档",
    form: "Spot 四足机器人＋热成像、声学阵列、Leica 载荷", vendor: "Boston Dynamics／Leica Geosystems",
    stage: "running", route: "modular", year: "2026",
    operation: "巡查复合材料压力釜、驱动电机与电气部件，收集对运行风险有影响的热或声学信息，并扫描既有厂房结构。",
    technology: "四足控制适应车间实地通道并携带热、声学和点云设备运行。Leica BLK ARC 点云采集用于不断补足老厂房已有图纸的遗漏。",
    differentiation: "行业对象为压力釜及航空工装，除设备监测外还用移动点云构建设施模型。厂方团队具名确认当前履历。",
    outcome: "客户工程师在厂商影片说明已执行自主巡检和设施模型采集。未公布设备实付或异常自动改变下一任务的规则。",
    image: "assets/wiki-am-boston-mras.jpg",
    imageAlt: "Spot 携带声学阵列在 MRAS 工厂", credit: "Boston Dynamics · 现场图",
    demo: "https://bostondynamics.com/case-studies/spot-at-st-engineering-mras/",
    demoLabel: "查看 MRAS 设施影片",
    sources: [
      {label:"Boston Dynamics／MRAS · 客户工程师现场说明",url:"https://bostondynamics.com/case-studies/spot-at-st-engineering-mras/"},
      {label:"MRAS · 工厂业务与 Baltimore 地址",url:"https://mras-usa.com/"}
    ]
  },
  {
    id: "wiki-am-amazon-cardinal-shreveport",
    customer: "Amazon", site: "路易斯安那州 Shreveport · Amazon 下一代履约中心",
    region: "overseas", country: "美国", industry: "G7", segment: "电商物流",
    family: "A", task: "重件和大件包裹抓取、扫码与笼车内排放",
    form: "Cardinal 重载分流机械臂工作站", vendor: "Amazon Robotics",
    stage: "running", route: "model", year: "2024",
    operation: "拣取待发出的大件或较重包裹，读取标签，按目的地将包裹放进指定 GoCart 笼车。",
    technology: "视觉模型从来料堆选取实物、定位抓点及标签，再在笼车约束内选择实际放置位置。原始型号资料给出最高五十磅的原型测试口径。",
    differentiation: "围绕笼车内空间和大件负载组织末端动作，与 Robin 的软袋纸箱混线转向读码及载具分流相比，客户证据明确强调在有限空间排放重件。",
    outcome: "Amazon 2024 年 Shreveport 案例确认 Cardinal 已用于运营，单机现场节拍和重量分布没有公开。",
    demo: "https://www.aboutamazon.com/news/operations/10-years-of-amazon-robotics-how-robots-help-sort-packages-move-product-and-improve-safety",
    demoLabel: "查看 Cardinal 取件及笼车装载",
    sources: [
      {label:"Amazon · 具名履约中心确认使用",url:"https://www.aboutamazon.com/news/operations/amazon-fulfillment-center-robotics-ai"},
      {label:"Amazon · Cardinal 识别、扫码及笼车装载",url:"https://www.aboutamazon.com/news/operations/10-years-of-amazon-robotics-how-robots-help-sort-packages-move-product-and-improve-safety"}
    ]
  },
  {
    id: "wiki-am-covariant-wuerth",
    customer: "Würth Industrie Service", site: "巴登－符腾堡州 Bad Mergentheim · 欧洲物流中心",
    region: "overseas", country: "德国", industry: "G7", segment: "工业零部件分销",
    family: "A", task: "按订单从混合料箱选取工业用品单件",
    form: "Pick-it-Easy Robot 机器视觉机械臂", vendor: "KNAPP／Covariant",
    stage: "running", route: "model", year: "2024",
    operation: "在工业消耗品仓库从料箱中拣取不同包装和表面特性的商品，并转送订单流。",
    technology: "Covariant Brain 视觉与 KNAPP KiSoft 结合，识别订单商品和当前可行抓法。尺寸、表面和包装差异影响抓取动作。",
    differentiation: "工业紧固件和用品的实物种类与包装差异决定单次拾取。客户公开的 13 台为包括拣选和码垛的各类工业机器人总数。",
    outcome: "KNAPP 指明在 Bad Mergentheim 以两台 Pick-it-Easy Robot 自动拣单。客户官网独立确认中心持续用自学习机器人完成库存拣选。",
    image: "assets/wiki-am-covariant-wuerth.jpg",
    imageAlt: "Würth 欧洲物流中心的两台 KNAPP 自动拣单机器人", credit: "KNAPP · 现场案例",
    demo: "https://www.knapp.com/en/solutions/technologies/robotics-and-artificial-intelligence-in-logistics/",
    demoLabel: "查看 Würth 自动拣选及现场资料",
    sources: [
      {label:"Würth · 具名欧洲物流中心与在运工序",url:"https://www.wuerth-industrie.com/web/de/wuerthindustrie/ueberuns/europaeisches_logistikzentrum/profil.php"},
      {label:"KNAPP · Bad Mergentheim 现场与客户发言",url:"https://www.knapp.com/en/solutions/technologies/robotics-and-artificial-intelligence-in-logistics/"},
      {label:"KNAPP／Covariant · Pick-it-Easy 控制机制及客户",url:"https://www.knapp.com/en/newsroom/press/knapp-and-covariant-extend-their-success-story/"}
    ]
  },
  {
    id: "wiki-am-zoox-las-vegas",
    customer: "Zoox／Amazon", site: "内华达州 Las Vegas · Strip 及周边开放服务区",
    siteType: "运营区", region: "overseas", country: "美国", industry: "G9", segment: "网约客运",
    family: "G", task: "娱乐场所周边按应用呼叫的无人客运",
    form: "Zoox 双向四座 Robotaxi", vendor: "Zoox",
    stage: "running", route: "modular", year: "2026",
    operation: "乘客通过应用程序从开放地区叫车，车辆在服务区接送乘客至可选目的地。",
    technology: "车辆以相机、雷达与激光雷达的环视感知判断行人、自行车和其他交通参与者，在适用的天气和道路条件下自行执行驾驶。",
    differentiation: "专用双向车在旅游商业区接送，有独立于车载控制的远程指导及乘客支持。",
    outcome: "运营方公开宣布 Las Vegas 服务已启动。旧金山有独立的候选名单试乘，Austin、Miami 的路测需和乘客运营区分。",
    image: "assets/wiki-am-zoox-las-vegas.jpg",
    imageAlt: "乘客在 Zoox Robotaxi 外候车的运营方图片", credit: "Zoox · 案例配图",
    demo: "https://zoox.com/las-vegas", demoLabel: "查看 Las Vegas 服务和车辆",
    sources: [
      {label:"Zoox · Las Vegas 乘客服务与开放运营",url:"https://zoox.com/journal/las-vegas"},
      {label:"Zoox · 环境感知、运营边界与远程指导",url:"https://zoox.com/safety"}
    ]
  },
  {
    id: "wiki-am-zoox-san-francisco",
    customer: "Zoox／Amazon", site: "加利福尼亚州 San Francisco · Zoox Explorers 试乘区",
    siteType: "运营区", region: "overseas", country: "美国", industry: "G9", segment: "网约客运",
    family: "G", task: "城市坡道和交叉路口中的受邀无人试乘",
    form: "Zoox 双向四座 Robotaxi", vendor: "Zoox",
    stage: "pilot", route: "modular", year: "2026",
    operation: "Zoox 按名单邀请候选乘客申请免费出行，车辆在城区执行自主接驳。",
    technology: "车载相机、激光雷达和雷达识别丘陵街区道路参与者，依路况重新选择驾驶动作，运营人员提供独立远程支持。",
    differentiation: "试乘对实际城市坡度和转弯进行验证，以开放给受邀公众和收集反馈为运营条件。",
    outcome: "2026 年运营方确认仍在扩大公众试乘。名单准入与地理范围有限，正式票价未公开。",
    image: "assets/wiki-am-zoox-san-francisco.jpg",
    imageAlt: "Zoox 旧金山市区的无人驾驶专用车辆", credit: "Zoox · 运营区域资料",
    demo: "https://zoox.com/san-francisco", demoLabel: "查看旧金山无人试乘和车型",
    commercial: {
      offer: "Zoox Explorers 受邀试乘",
      basis: "公开招募的候选名单与乘次",
      amount: "已获邀用户免费试乘。",
      payment: "在应用注册，收到邀请后可叫车。试乘以反馈为目的。",
      asOf: "2026-12", source: {label:"Zoox · 免费试乘和名单规则",url:"https://zoox.com/journal/zoox-robotaxi-in-san-francisco"}
    },
    sources: [
      {label:"Zoox · San Francisco 试乘、城市道路条件及免费规则",url:"https://zoox.com/san-francisco"},
      {label:"Zoox · 试乘运行和资格扩展",url:"https://zoox.com/journal/zoox-robotaxi-in-san-francisco"},
      {label:"Zoox · 车载与远程安全机制",url:"https://zoox.com/safety"}
    ]
  },
  {
    id: "wiki-am-aes-oak-ridge",
    customer: "AES · Amazon 支持的 Oak Ridge 项目", site: "路易斯安那州 · Oak Ridge Solar Farm 工地",
    region: "overseas", country: "美国", industry: "G5", segment: "公用事业级光伏建设",
    family: "B", task: "室外光伏组件搬举和视觉定位安装",
    form: "Maximo 移动式机械臂安装车", vendor: "AES／AWS",
    stage: "pilot", route: "modular", year: "2024",
    operation: "在户外商用光伏建设现场随施工队搬举组件，把光伏板送到安装支撑结构位置。",
    technology: "现场视觉和实时施工数据用于定位板件与支架并改变放置动作，机器人负责重件搬举，工人协同安装。",
    differentiation: "组件摆位及户外高温、光照对安装构成约束。即使是同一光伏标准件，安装现场目标位置也随实际结构变化。",
    outcome: "参与方披露 2024 年已在实际 Oak Ridge 项目安装组件。公开资料未给出本站总装机块数和机器人付费条款。",
    image: "assets/wiki-am-aes-oak-ridge.jpg",
    imageAlt: "Maximo 机械臂搬举和放置光伏组件", credit: "Amazon／AES · 项目配图",
    demo: "https://www.aboutamazon.com/news/sustainability/ai-powered-robot-amazon-solar-farms",
    demoLabel: "查看 Oak Ridge 安装照片及 Maximo 工作说明",
    sources: [
      {label:"Amazon／AES · 已完成场地作业和视觉定位说明",url:"https://www.aboutamazon.com/news/sustainability/ai-powered-robot-amazon-solar-farms"},
      {label:"AES · Oak Ridge 及机械安装定位、作业模式",url:"https://www.aes.com/about-us/innovation/maximo"}
    ]
  },
  {
    id: "wiki-am-amazon-primeair-tolleson",
    customer: "Amazon Prime Air", site: "亚利桑那州 Tolleson 当日配送站 · Phoenix 都会区西谷",
    siteType: "运营区", region: "overseas", country: "美国", industry: "G7", segment: "电商末端物流",
    family: "G", task: "当日配送仓发货与超视距入户投递",
    form: "MK30 自主飞行无人机", vendor: "Amazon Prime Air",
    stage: "running", route: "modular", year: "2024",
    operation: "实时从当日配送站发运符合重量要求的日用商品，飞至用户指定收货区域安全投放。",
    technology: "机载视觉得出空中与投递区的障碍态势，必要时自主改变飞行或停止投放，监管许可覆盖超视距作业。",
    differentiation: "首个与 Amazon 同日仓配网络同址集成的 Prime Air MK30 现场。面向普通零售结算和郊区家庭投递。",
    outcome: "Amazon 官方记录已向西谷客户实配，启动时覆盖符合条件的五磅以下商品。公开来源确认有配送服务费，页面未给该站具体费率。",
    image: "assets/wiki-am-amazon-primeair-tolleson.jpg",
    imageAlt: "Tolleson Prime Air 配送现场的亚马逊无人机", credit: "Amazon · 运营现场",
    demo: "https://www.aboutamazon.com/news/operations/mk30-drone-amazon-delivery-packages",
    demoLabel: "查看 MK30 设备及障碍响应",
    commercial: {
      offer: "Amazon 电商订单可选无人机末端交付",
      basis: "针对该服务设服务费",
      payment: "官方启动页确认收取服务费，金额与计费条件未随文公开。",
      asOf: "2024", source: {label:"Amazon · Tolleson 投运与服务费说明",url:"https://www.aboutamazon.com/news/transportation/amazon-drone-delivery-arizona"}
    },
    sources: [
      {label:"Amazon · 同日仓、实际运营区和服务费",url:"https://www.aboutamazon.com/news/transportation/amazon-drone-delivery-arizona"},
      {label:"Amazon · MK30 机载感知和动作逻辑",url:"https://www.aboutamazon.com/news/operations/mk30-drone-amazon-delivery-packages"}
    ]
  },
  {
    id: "wiki-am-amazon-pharmacy-college-station",
    customer: "Amazon Pharmacy", site: "得克萨斯州 College Station · Amazon 药房无人机配送区",
    siteType: "运营区", region: "overseas", country: "美国", industry: "G12", segment: "药房与居家交付",
    family: "G", task: "药师复核后处方药六十分钟内入户投递",
    form: "Prime Air 视觉避障自动投递无人机", vendor: "Amazon Prime Air",
    stage: "ended", route: "modular", year: "2023",
    operation: "合格客户选择无人机交付，药师放行药包后由无人机配送至住址的指定区域。",
    technology: "摄像机和神经网络识别投递区的人、宠物和障碍物。安全下降、投包和返航取决于实际净空。",
    differentiation: "商品是已由药师确认的处方，履约承诺为六十分钟内，当时合格用户无额外无人机运费。",
    outcome: "Amazon 药房确认该项目曾向实际客户开放，现已结束且站点停止接单。站点收入和药品支付结构未随无人机公告公开。",
    image: "assets/wiki-am-amazon-pharmacy-college-station.jpg",
    imageAlt: "Amazon 药房无人机处方配送案例图", credit: "Amazon · 项目配图",
    demo: "https://www.aboutamazon.com/news/retail/amazon-pharmacy-amazon-air-prescription-drone-delivery",
    demoLabel: "查看立体避障、投递过程和试点公告",
    commercial: {
      offer: "Amazon 药房处方客户可选的附加配送服务",
      basis: "每笔合格药房订单的增量物流费",
      amount: "试点期间符合条件的订单不收额外无人机运费。",
      payment: "下单结账时选择，处方本身支付条件未在公告列出。",
      asOf: "2023", source: {label:"Amazon Pharmacy · 试点支付和停运状态",url:"https://www.aboutamazon.com/news/retail/amazon-pharmacy-amazon-air-prescription-drone-delivery"}
    },
    sources: [{label:"Amazon Pharmacy · 具名站点、技术、付费及项目结束",url:"https://www.aboutamazon.com/news/retail/amazon-pharmacy-amazon-air-prescription-drone-delivery"}]
  },
  {
    id: "wiki-am-miso-insert-coin",
    customer: "Insert Coin", site: "华盛顿州 Olympia · Insert Coin 餐饮和游戏门店",
    region: "overseas", country: "美国", industry: "G8", segment: "餐饮与娱乐场所",
    family: "E", task: "高低峰订单波动下的混合炸篮管理",
    form: "第三代 Flippy Fry Station · 机械臂与智能视觉", vendor: "Miso Robotics",
    stage: "running", route: "modular", year: "2025–2026",
    operation: "门店员工上料与取餐，机器人控制现有炸炉中的多个炸篮、抖匀并按产品结束炸制。",
    technology: "型号页披露视觉识别食品、监控炸制完成度并调整时间。站点案例记录机器人按订单高低峰管理炸篮，未公开现场模型配置。",
    differentiation: "周需求跨度约 456–1,413 篮，人员配合保持相近。作为门店工况观察该证据，不使用规格页的估算作为现场实测。",
    outcome: "案例原图列明 Olympia 店 2025 年 9 月部署第三代 Flippy。2026 年案例报告累计炸制 14,740 篮，软件更新可远程完成，合同价格没有公开。",
    image: "assets/wiki-am-miso-insert-coin.jpg",
    imageAlt: "Miso Robotics 发布的 Insert Coin 炸制案例情况", credit: "Miso Robotics · 门店案例",
    demo: "https://info.misorobotics.com/video/real-operator.-real-results.-flippy-ai-robotic-fry-station-at-insert-coin-miso-robotics",
    demoLabel: "观看 Insert Coin 店内演示和业主说明",
    sources: [
      {label:"Miso Robotics／Insert Coin · 门店作业与需求波动",url:"https://info.misorobotics.com/case-studies/how-ai-is-solving-the-labor-crisis-in-washington-state"},
      {label:"Miso Robotics／Insert Coin · Olympia 现场、部署时间和第三代型号",url:"https://info.misorobotics.com/hubfs/Flippy%20Case%20Study_Insert%20Coin.jpg"},
      {label:"Miso Robotics · 炸篮工序和视觉反馈",url:"https://www.misorobotics.com/products"}
    ]
  },
];
