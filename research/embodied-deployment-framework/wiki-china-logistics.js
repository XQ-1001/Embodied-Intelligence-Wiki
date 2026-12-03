window.wikiChinaLogistics = [
  {
    id: "cn-xyz-proya-huzhou",
    title: "珀莱雅湖州 · 按订单数量从整垛取箱",
    customer: "珀莱雅",
    site: "浙江湖州 · 珀莱雅仓储物流中心",
    region: "cn", country: "中国", industry: "G7", segment: "美妆全渠道物流",
    family: "A", task: "识别不同箱型和托盘堆型后按需拆垛",
    vendor: "星猿哲／中鼎集成", form: "六台拆垛机械臂与主动双目 3D 视觉", stage: "running", route: "modular", year: "2023",
    role: "星猿哲提供视觉拆垛设备与规划软件，中鼎集成参与整仓升级",
    technology: "主动双目相机采集纸箱点云，深度学习识别箱型、位置和实际垛型。机器人按订单数量拆垛，并在托盘、缓存位与狭小通道约束下重新规划抓放轨迹。",
    operation: "从高密货架送来的整垛中按渠道订单抽取所需纸箱，余箱留在托盘上，取出的纸箱进入分拣线。",
    outcome: "2023 年 11 月厂商确认湖州物流中心已投产，六台设备接入出库流程。厂商称在披露的狭小工位条件下可达到每小时 500 箱以上，未披露合同价。",
    differentiation: "按订单数量部分拆垛，箱型与堆叠变化会改变目标、夹取位置和取放路径。无需清空托盘再退回余箱。",
    image: "assets/cn-xyz-proya-huzhou.jpg",
    imageAlt: "珀莱雅湖州仓储物流中心外景，来自现场视频封面", credit: "星猿哲 · 现场视频封面",
    demo: "https://www.xyzrobotics.com.cn/news/depalletizing-cosmetics-distribution",
    demoLabel: "观看湖州仓拆垛视频",
    sources: [
      { label: "星猿哲 · 具名湖州仓、设备数、按需拆垛和动态规划", url: "https://www.xyzrobotics.com.cn/news/depalletizing-cosmetics-distribution" }
    ]
  },
  {
    id: "cn-beijing-humanoid-foton-cummins",
    title: "福田康明斯 · 料箱取放与搬运验证",
    customer: "北京福田康明斯发动机有限公司",
    site: "北京 · 福田康明斯发动机工厂",
    region: "cn", country: "中国", industry: "G1", segment: "发动机制造",
    family: "A", task: "按料箱类型与货位高度调整抓取及放置",
    vendor: "北京人形机器人创新中心", form: "具身天工 2.0 双足人形与天轶 2.0 双臂移动机器人",
    stage: "pilot", route: "modular", year: "2025–2026",
    technology: "厂内实作披露机器人自主取放不同料箱，并适配货位高度。各型号的感知配置和针对箱型的参数未公开。",
    operation: "在发动机工厂生产线上验证料箱取放、搬运及上架。",
    outcome: "开发区政府于 2025 年 11 月确认两款机器人进厂测试。2026 年公开报道说明不同货位和箱型的适配，持续运营与合同细节未披露。",
    differentiation: "货位高度和料箱类型变化会改变手臂抓取与放置动作。该现场另有进排气门插入验证，公开工况资料主要支持物料搬运。",
    sources: [
      { label: "北京经开区 · 发动机工厂实际搬运与进排气门插入验证", url: "https://kfqgw.beijing.gov.cn/ywdt/tt/cxcg/202511/t20251112_4316988.html" },
      { label: "网易转载 · 同一生产线的多箱型和不同货位高度验证", url: "https://www.163.com/dy/article/KIMS64PV05568W0A.html" }
    ]
  },
  {
    id: "cn-zerith-ole-shenzhen",
    title: "万象城 Olé · 营业超市抓取分拣与货架整理",
    customer: "Olé 超市",
    site: "广东深圳 · 万象城 Olé 超市",
    region: "cn", country: "中国", industry: "G7", segment: "商超零售",
    family: "A", task: "识别不同软硬程度和外形的商品后抓取、分拣入袋与归位",
    vendor: "零次方机器人", form: "具身操作机器人", stage: "pilot", route: "modular", year: "2026",
    technology: "视觉识别货架和商品位置，系统规划接近路线与抓放。公开报道说明现场作业对象在形状和软硬上有差异，门店设备型号与控制版本未披露。",
    operation: "在营业超市执行商品抓取、分拣入袋与货架整理。",
    outcome: "中国日报财经列明深圳和合肥两家 Olé。随后报道列出两处实际工序，未公布单店运行时长、节拍及采购条件。",
    differentiation: "机器人进入现有营业超市做后续拣选和理货，面临开放货架及非标准包装。与定制零售柜直接承接消费者订单的项目工况不同。",
    relatedSites: [
      { site: "安徽合肥 · 万象城 Olé 超市", note: "同样开展多品类商品抓取、分拣入袋和货架整理。",
        source: { label: "实作报道 · 深圳及合肥 Olé 的实际工序", url: "https://www.163.com/dy/article/KTV05D8G0556K70K.html" } }
    ],
    sources: [
      { label: "中国日报财经 · 两处具名商超地点", url: "https://caijing.chinadaily.com.cn/a/202604/10/WS69d8c32aa310942cc49a71d9.html" },
      { label: "网易转载 · 两家 Olé 的货架、软硬包装和抓取工序", url: "https://www.163.com/dy/article/KTV05D8G0556K70K.html" }
    ]
  }
];
