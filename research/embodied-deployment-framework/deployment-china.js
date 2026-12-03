window.deploymentChinaMore = [
  {
    id: "cn-more-changan-stamping",
    title: "长安汽车 · 冲压件视觉引导装箱",
    customer: "长安汽车",
    site: "重庆渝北 · 长安汽车数智工厂冲压车间",
    facility: "重庆渝北 · 长安汽车数智工厂",
    region: "cn", country: "中国", industry: "G1", segment: "整车制造",
    family: "A", task: "冲压尾线非精定位盛具装箱",
    form: "固定工业机械臂＋3D 相机＋AMR",
    vendor: "海康机器人／长安汽车", stage: "running", route: "modular", year: "2024",
    technology: "3D 视觉测量盛具的尺寸、到位偏差和各特征之间的相对位置，在线生成抓放路径。发现变形的盛具时，向 AMR 发出切换信号。",
    operation: "把冲压件放入位置存在偏差的盛具，异常时用移动机器人更换盛具。",
    outcome: "供应商 2024 年披露相关工序已在渝北工厂投入使用，并报告盛具成本下降。合同、连续运行时长未公开。",
    differentiation: "允许普通盛具到位，机械臂用实测姿态补偿，无需为每种盛具做精密对位。",
    sources: [{ label: "海康机器人官方账号 · 重庆渝北工厂、非精定位盛具和异常切换", url: "https://www.163.com/dy/article/JI5EKPNP0531NGS6.html" }]
  },
  {
    id: "cn-more-changan-welding-feed",
    title: "长安汽车 · 焊装上料机械臂",
    customer: "长安汽车",
    site: "重庆渝北 · 长安汽车数智工厂焊装车间",
    facility: "重庆渝北 · 长安汽车数智工厂",
    region: "cn", country: "中国", industry: "G1", segment: "整车制造",
    family: "A", task: "混车型车身件定位与抓取上料",
    form: "固定工业机械臂＋DLS 系列 3D 相机",
    vendor: "海康机器人／长安汽车", stage: "running", route: "modular", year: "2024",
    technology: "3D 相机采集车身覆盖件和结构件的点云。软件识别工件特征与位姿，引导机械臂在实测位置抓取。",
    operation: "把车身覆盖件和结构件供给焊装工位。",
    outcome: "2024 年供应商记录渝北工厂投用该视觉上料系统，并称同工序效率提升超过 20%。",
    differentiation: "工件由来料点云定位，可在同一车间处理多车型的不同结构件。",
    sources: [{ label: "海康机器人官方账号 · 焊装上料与点云抓取", url: "https://www.163.com/dy/article/JI5EKPNP0531NGS6.html" }]
  },
  {
    id: "cn-more-hik-chuangxing",
    title: "创兴电机 · 定子与转子视觉抓放",
    customer: "浙江创兴智能电机",
    site: "浙江 · 创兴智能电机未来工厂高冲车间",
    region: "cn", country: "中国", industry: "G2", segment: "工业电机",
    family: "A", task: "冲压成型件抓取及自适应装筐",
    form: "固定机械臂＋激光振镜 3D 相机",
    vendor: "海康机器人", stage: "running", route: "modular", year: "2025",
    technology: "扫描工件和料筐后规划每排落点。每排完成后重新测量姿态和异物，意外停机后按复扫结果续码。",
    operation: "机械臂从高冲设备取出定子和转子，分规格放入料筐。",
    outcome: "2025 年案例报道高冲车间有 18 条产线，四个车间合计投入超过 100 套视觉引导系统，数字来自案例披露。",
    differentiation: "工件码放目标会随当前料筐状态更新，支持多品种小批次和中断后续码。",
    image: "assets/cn-more-hik-chuangxing.jpg",
    imageAlt: "创兴电机与海康机器人项目报道配图", credit: "仪器信息网／搜狐转载",
    sources: [
      { label: "厂方负责人采访 · 视觉引导抓放与复扫续码", url: "https://news.sohu.com/a/870119289_121371783" },
      { label: "杭州职业技术学院就业网 · 工厂主体", url: "https://jy.hzvtc.edu.cn/company/view?id=624249&tab=4" }
    ]
  },
  {
    id: "cn-more-midea-jingzhou",
    title: "美的荆州工厂 · 洗衣机后桶送检与取回",
    customer: "美的洗衣机",
    site: "湖北荆州 · 美的洗衣机荆州工厂注塑车间",
    region: "cn", country: "中国", industry: "G2", segment: "家用电器",
    family: "A", task: "后桶跨工位送检及按检测结果取回",
    form: "美罗 1 号轮式人形机器人＋3D 质检台",
    vendor: "美的集团", stage: "running", route: "modular", year: "2025",
    technology: "3D 质检结果进入工厂调度系统。检测合格时调度机器人返程取件，检测异常时联动工艺和设备运维环节调整注塑参数。",
    operation: "在实际注塑生产区移动，将洗衣机后桶送入检测台并按工位检测结果接续物料流转。",
    outcome: "2025 年 8 月厂方总经理接受采访时披露，美罗自 5 月起已在注塑车间作业，设备采购或计费资料未披露。",
    differentiation: "感知闭环跨越独立检测台、物料机器人及注塑设备，质检状态改变后续物理作业。",
    image: "assets/cn-more-midea-jingzhou.jpg",
    imageAlt: "美罗正在将洗衣机后桶运往荆州工厂质检台", credit: "荆州工厂现场报道",
    demo: "https://www.chinanews.com/shipin/cns/2025/12-15/news1038383.shtml",
    demoLabel: "观看中新社荆州工厂现场视频",
    sources: [
      { label: "工厂现场报道 · 送检、复取和异常分流", url: "https://www.163.com/dy/article/K84PC01D0514BE2Q.html" },
      { label: "中新社 · 美罗在厂作业逾半年", url: "https://www.chinanews.com/shipin/cns/2025/12-15/news1038383.shtml" }
    ]
  },
  {
    id: "cn-more-foxconn-zhengzhou",
    title: "富士康郑州 · 无人物流车装配工位供料",
    customer: "富士康新能源汽车／UQI 优奇",
    site: "河南郑州 · 富士康新能源汽车研发中心装配线",
    region: "cn", country: "中国", industry: "G1", segment: "整车制造",
    family: "A", task: "人形与移动底盘协同完成套件上线",
    form: "Walker S2 双足人形机器人＋瓦力 U1500 顶升移动机器人",
    vendor: "优必选／UQI 优奇", stage: "pilot", route: "modular", year: "2026",
    technology: "顶升移动机器人从库区运至内饰线。人形机器人在接到调度后按照现场工况识别料箱和交付位置，执行末段搬运。",
    operation: "赤兔 α 无人物流车辆生产验证期间，按套件任务把料箱从仓储区送到内饰装配工位。",
    outcome: "2026 年 2 月披露用于车辆生产验证，覆盖该批车辆装配、检测和下线。持续生产节拍和该站采购金额未披露。",
    differentiation: "组合车辆工厂库区转运与人形的工位末段放置，公开阶段为生产验证。",
    sources: [
      { label: "IT之家 · 郑州工厂生产验证和跨机器人协作", url: "https://finance.sina.com.cn/tech/digi/2026-02-05/doc-inhkuccm2927179.shtml" },
      { label: "河南产业报道 · 新能源汽车研发中心地点", url: "https://finance.sina.com.cn/wm/2026-05-17/doc-inhyekzt3806421.shtml" }
    ]
  },
  {
    id: "cn-more-haier-jiaozhou-label",
    title: "海尔上合冰箱互联一工厂 · 混型号能耗标签贴附",
    customer: "海尔冰箱",
    site: "山东青岛胶州 · 海尔上合冰箱互联一工厂",
    region: "cn", country: "中国", industry: "G2", segment: "家用电器",
    family: "B", task: "冰箱能耗标签视觉定位与贴附",
    form: "固定工业机械臂＋AI 视觉定位＋标签打印",
    vendor: "海尔／卡奥斯（本体厂商未披露）", stage: "running", route: "modular", year: "2024",
    technology: "通过相机对不同造型的冰箱定位贴标位置，工站取得对应打印数据，再由机械臂贴上能耗标签。",
    operation: "在同时生产不同尺寸、颜色和外观型号的冰箱产线上自动贴附能耗标识。",
    outcome: "《华夏时报》记者 2024 年实探见到设备作业，报道给出工序提效约 30%。",
    differentiation: "同一工位随型号改变贴标数据，并按视觉定位结果进行实际贴附。",
    sources: [{ label: "海尔官网转华夏时报 · 胶州工厂现场和贴标动作", url: "https://www.haier.com/press-events/news/20240925_251392.shtml" }]
  },
  {
    id: "cn-more-catl-zhongzhou-pack",
    title: "宁德时代中州基地 · 动力电池下线测试插接",
    customer: "宁德时代",
    site: "河南洛阳 · 宁德时代中州基地动力电池 PACK 线",
    region: "cn", country: "中国", industry: "G2", segment: "动力电池",
    family: "C", task: "电池下线测试接插件对位及异常识别",
    form: "小墨人形机器人＋全身力控",
    vendor: "千寻智能", stage: "running", route: "model", year: "2025",
    technology: "机器人将测试插头对准电池包接口并执行柔性插接，识别线束连接状态并上报异常。供应商与报道将现场适应能力归于力控和具身模型，未公开逐步骤控制参数。",
    operation: "在动力电池 PACK 量产末端接入 EOL 和 DCR 测试工位，对电池包进行测试插头连接。",
    outcome: "2025 年末披露投运。2026 年 2 月报道记录已在量产线上稳定作业，累计覆盖近千块电池，插接成功率来自企业口径。",
    differentiation: "机器人直接操作实体接插件，面向来料和线束变化。测试设备随后完成电气功能测量。",
    sources: [
      { label: "新战略机器人 · 中州基地 PACK 工序和投运", url: "https://www.zhineng518.com/page119?article_id=12984" },
      { label: "证券时报 · 插接和连接状态识别", url: "http://news.10jqka.com.cn/field/20260123/674277361.shtml" },
      { label: "界面新闻 · 中州量产线运行及产量披露", url: "https://news.qq.com/rain/a/20260223A06BN100" }
    ]
  },
  {
    id: "cn-more-medbot-shigatse",
    title: "日喀则市人民医院 · 膝关节置换截骨导航",
    customer: "日喀则市人民医院",
    site: "西藏日喀则 · 日喀则市人民医院骨科手术室",
    region: "cn", country: "中国", industry: "G12", segment: "医疗机构",
    family: "E", task: "个体化膝关节术中配准与截骨导板定位",
    form: "鸿鹄骨科手术机器人＋光学导航",
    vendor: "微创畅行机器人／上海第九人民医院", stage: "running", route: "modular", year: "2025",
    technology: "用患者 CT 建模，术中光学导航测量解剖标志并配准，机械臂根据定位结果补偿导板位置。医生在机器人定位辅助下完成骨切削。",
    operation: "在真实关节置换手术中，根据患者解剖结构保持经医生确认的截骨定位。",
    outcome: "医院发布首例手术。供应商于 2026 年 7 月披露已连续开展，机器人辅助关节置换突破 100 例。",
    differentiation: "术中实测会改变机械臂实际停靠位置，医生保留切削控制。",
    image: "assets/cn-more-medbot-shigatse.jpg",
    imageAlt: "日喀则市人民医院鸿鹄机器人临床应用现场照片", credit: "微创机器人官网",
    sources: [
      { label: "日喀则市人民医院 · 首例和援助安排", url: "https://m.thepaper.cn/baijiahao_31926136" },
      { label: "微创机器人 · 日喀则常规应用和百例里程碑", url: "https://www.medbotsurgical.com/news/535.html" },
      { label: "健康界 · 同型号机械臂术中光学定位和配准机制", url: "https://www.cn-healthcare.com/articlewm/20230523/content-1554580.html" }
    ],
    commercial: {
      offer: "医疗援藏期间试用及临床技术支持", basis: "以试用援助方式提供设备及技术保障",
      amount: "医院首例公告称不增加当地医院及患者的经济负担", payment: "援助方之间结算、长期采购及付款节点未披露",
      risk: "上海援藏团队协调，上海第九人民医院与微创畅行提供技术支持，当地医院负责临床应用",
      asOf: "2025", source: { label: "日喀则市人民医院 · 试用援助及费用说明", url: "https://m.thepaper.cn/baijiahao_31926136" }
    }
  },
  {
    id: "cn-more-fourier-gaohang",
    title: "浦东高行社区 · 上下肢机器人辅助训练",
    customer: "浦东新区高行社区卫生服务中心",
    site: "上海浦东 · 高行社区康复中心",
    region: "cn", country: "中国", industry: "G12", segment: "康复医疗",
    family: "E", task: "上肢轨迹训练与下肢辅助步行",
    form: "上肢康复机器人＋下肢外骨骼",
    vendor: "傅利叶", stage: "running", route: "modular", year: "2022",
    technology: "傅利叶公开康复方案通过力传感判断患者主动发力，并按训练模式提供助力或阻力。站点确认在治疗师监督下用上肢机器人调控关节活动及下肢外骨骼辅助步行，公开资料未列逐台设备型号。",
    operation: "治疗师安排步行、关节活动和手眼协调训练，机器人执行物理支撑和运动训练。",
    outcome: "中心 2022 年起引入相关设备。2026 年浦东政务报道确认十余台设备在用，中心累计服务逾 4600 名康复治疗者。",
    differentiation: "治疗师监督下的设备交互需匹配不同患者的活动能力和训练强度。",
    image: "assets/cn-more-fourier-gaohang.jpg",
    imageAlt: "高行社区康复中心报道配图", credit: "新浪上海现场报道",
    sources: [
      { label: "浦东政务 · 高行社区在用设备和治疗流程", url: "https://m.thepaper.cn/newsDetail_forward_33069780" },
      { label: "傅利叶公开方案 · 感知患者发力并提供助力或阻力", url: "https://www.sohu.com/a/560217618_120178509" }
    ]
  },
  {
    id: "cn-more-snowvalley-peeling",
    title: "雪川食品 · 整薯光学剔除与蒸汽去皮反馈",
    customer: "雪川食品",
    site: "河北张家口察北管理区 · 雪川食品马铃薯加工基地",
    region: "cn", country: "中国", industry: "G4", segment: "马铃薯加工",
    family: "B", task: "按去皮状态反馈调整蒸汽去皮",
    form: "整薯光学分选机＋去皮扫描模块＋蒸汽执行阀",
    vendor: "陶朗 TOMRA", stage: "running", route: "modular", year: "2021",
    technology: "后端 TOMRA 5A 检查整薯的去皮状态，并把结果反馈至前端 Eco 去皮系统，自动优化去皮效果。分选机同时按整薯病变和外观缺陷剔除。",
    operation: "在切条前识别整薯瑕疵，用批次中的去皮质量调整上游蒸汽去皮。",
    outcome: "2021 年厂商案例披露去皮方案用于雪川三条生产线，整薯分选与扫描反馈已安装运行。站点单项合同金额未披露。",
    differentiation: "质量传感器同时驱动本工位剔除和前工位参数修正，组成加工过程闭环。",
    image: "assets/cn-more-snowvalley-peeling.jpg",
    imageAlt: "雪川食品马铃薯生产现场案例图", credit: "陶朗厂商案例",
    sources: [
      { label: "陶朗 · 雪川三条产线及去皮扫描反馈", url: "https://www.tomra.cn/food/case-studies/snowvalley-food/" },
      { label: "张家口察北管理区 · 雪川食品设施", url: "http://www.zjkcb.gov.cn/single/224/18744.html" }
    ]
  },
  {
    id: "cn-more-xiangjia-citrus",
    title: "湘佳橘友 · 柑橘采后分级包装",
    customer: "湘佳橘友",
    site: "湖南常德石门 · 湘佳橘友智能优选中心",
    region: "cn", country: "中国", industry: "G4", segment: "水果分级与包装",
    family: "D", task: "柑橘品质检测后分级与包装供料",
    form: "多通道果杯式光谱分选及包装线",
    vendor: "陶朗 TOMRA", stage: "running", route: "modular", year: "2021",
    technology: "结合表面影像和近红外检测的糖度、酸度等品质信号给单果分级。分选设备按等级让果实进入相应包装流。",
    operation: "把到场的石门柑橘按规格及实际品质分至对应包装、冷藏和销售档位。",
    outcome: "2021 年起先后引进两套产线。2023 年公开案例记录两线承担销售旺季的分选，也用于不同柑橘品种换季。",
    differentiation: "同一条线根据单果外观和内部品质联合决定包装等级，适用于不同产季来料。",
    image: "assets/cn-more-xiangjia-citrus.jpg",
    imageAlt: "湘佳橘友智能优选中心柑橘分选案例图", credit: "陶朗厂商案例",
    sources: [
      { label: "陶朗 · 湘佳橘友投运、果品检测和分级包装", url: "https://www.tomra.cn/food/case-studies/xiangjiajuyou-fruits-2/" },
      { label: "陶朗 · 石门优选中心两套产线", url: "https://www.tomra.cn/food/case-studies/xiangjiajuyou-fruits/" }
    ]
  },
  {
    id: "cn-more-decaiblueberry-deyang",
    title: "德彩优品 · 蓝莓软果识别及称重包装",
    customer: "四川德彩优品农业",
    site: "四川德阳 · 德彩鲜果智慧工厂",
    region: "cn", country: "中国", industry: "G4", segment: "水果分级与包装",
    family: "D", task: "蓝莓多属性分级与称重包装",
    form: "小浆果 AI 分选及称重包装线",
    vendor: "陶朗 TOMRA／德彩优品", stage: "running", route: "modular", year: "2024",
    technology: "LUCAi 分析每颗蓝莓的颜色、大小和软硬度，按分级结果分离软果等不合格果实，合格果进入称重包装。",
    operation: "在采后工厂进行预分选、蓝莓逐颗分级、称重和包装，衔接产地预冷库。",
    outcome: "2024 年已披露投用，客户表示安装后稳定运行，并用本地蓝莓数据补充判别样本。",
    differentiation: "肉眼难辨的软果可通过单果检测改变后续分流，包装环节接收按等级分流的实物。",
    image: "assets/cn-more-decaiblueberry-deyang.jpg",
    imageAlt: "德彩优品蓝莓智能分选生产线", credit: "陶朗厂商案例",
    sources: [
      { label: "陶朗 · 德彩鲜果工厂与分选包装线", url: "https://www.tomra.cn/food/case-studies/decai-blueberry/" },
      { label: "美通社分发 · 四川德阳站点、投运和软果分选", url: "https://www.163.com/dy/article/J9J0NFC1051494RM.html" }
    ]
  },
  {
    id: "cn-more-yuqian-tongchuan",
    title: "煜谦铜川工厂 · 樱桃分流与标准化包装",
    customer: "煜谦集团",
    site: "陕西铜川 · 煜谦樱桃分选包装厂",
    region: "cn", country: "中国", industry: "G4", segment: "水果分级与包装",
    family: "D", task: "樱桃按瑕疵和规格分级包装",
    form: "SFS 多通道小果分选机＋AI 视觉",
    vendor: "陶朗 TOMRA", stage: "running", route: "modular", year: "2026",
    technology: "检测果梗、裂口等外观和软果等隐性瑕疵，按等级控制水果出料通道。设备资料显示进料可按感知到的通道负荷自动分流。",
    operation: "在铜川采后处理工厂内，将预冷后樱桃分级并送入相应称重包装流。",
    outcome: "2026 年 5 月工厂启用，11 月供应商案例记录该产季已使用分选线处理实际果品。",
    differentiation: "多通道按果实质量分级处理，较适合采收季批量、大小和缺陷分布变化明显的来料。",
    sources: [
      { label: "中华网科技 · 铜川工厂及实际启用时间", url: "https://m.tech.china.com/articles/20260527/202605271879669.html" },
      { label: "陶朗 · 煜谦运行及果品等级处理", url: "https://www.tomra.cn/food/case-studies/yuqian/" },
      { label: "陶朗 · 同型号动态通道分流", url: "https://www.tomra.cn/food/sorting-equipment/sfs/" }
    ]
  }
];
