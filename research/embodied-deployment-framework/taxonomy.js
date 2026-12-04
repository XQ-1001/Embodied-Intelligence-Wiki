(() => {
  const segmentGroups = {
    G1: {
      "整车制造": "整车制造|汽车整车",
      "汽车零部件与动力总成": "汽车零部件|发动机制造|轮胎再制造",
      "汽车电子": "汽车电子",
      "工程车辆制造": "工程机械车辆"
    },
    G2: {
      "消费电子及零组件": "3C电子|家用电器|服务器及电子组件制造|通信电子设备翻新|电连接器制造",
      "半导体": "半导体|半导体制造配套物流",
      "动力电池": "动力电池",
      "工业电气与设备": "工业仪表计量|工业电机|工业电气|液压传动设备|电气设备"
    },
    G3: {
      "矿产开采与矿用设备": "深部地下采矿|矿业|矿用输送装备|重型采煤装备|金属矿业|铁矿|露天煤矿",
      "金属冶炼与加工": "精密金属冲压|金属及过程装备制造|金属基础设施装备|金属结构件|钢铁|钢铁冶炼|钢铁连铸|锻件精密加工",
      "工业废物与回收": "工业回收|金属回收",
      "化工与油气": "农化装备制造园区|化工|塑料成型|天然气液化|油气开采",
      "新材料与建材": "先进陶瓷材料|复合材料|建材|航空复合材料制造",
      "重型装备与船舶": "工程机械|港口机械与重型装备|船舶与海工装备|船舶修造工程"
    },
    G4: {
      "食品与饮料制造": "植物基食品|水产加工|水果分级与包装|禽肉加工|糕点制造|肉品加工|食品分级与包装前段|食品制造|食品饮料|马铃薯加工",
      "制药及医疗器械": "中药生产|医药|医药制造|精密医疗器械制造",
      "消费品制造及仓储": "化妆品制造|家电|小型家电|日用消费品|消费品仓储",
      "家具与鞋服制造": "家具制造|运动消费品|鞋服"
    },
    G5: {
      "光伏建设与发电": "光伏发电|公用事业级光伏建设|海上光伏",
      "电网与火电": "电力|火力发电机组检修",
      "核电和核退役": "核电|核能"
    },
    G6: {
      "供排水与污水处理": "供水管网|水务市政",
      "固废治理与环境清洁": "环境治理",
      "生态监测与修复": "森林生态监测|生态修复"
    },
    G7: {
      "仓储与履约": "工业零部件分销|物流仓储|合同物流|物流增值作业|消费电子电商仓|电商仓储|电商合同物流|电商履约中心|第三方物流|第三方物流与合同包装|第三方电商履约中心|移动配件履约|美妆全渠道物流|鞋服履约|鞋服零售仓配",
      "实体及即时零售": "医疗器械即时零售|即时零售|即时零售物流|商超零售|本地生活履约|生鲜零售履约|药品零售|零售|零售卖场",
      "快递与末端运输": "低空物流|快递快运|末端配送|电商末端物流|电商物流|社区末端配送|餐食末端配送",
      "港口与航空地勤": "港口危货监管|港口海关监管|港口集装箱维护|航空地勤"
    },
    G8: {
      "城市与公共设施": "交通枢纽保洁|城市公园运维|城市轨道交通站务|机场旅客设施|活动与公共空间|大型活动水域安保|办公空间保洁|商场与园区|景区与公共安全",
      "体育训练与赛事": "体育训练与体验|体育赛事",
      "教育与文化设施": "教育|教育与公共文化|教育与物业|图书馆|文化场馆运维|文物数字化",
      "家庭与机构养老": "家庭服务|机构养老服务|社区养老助餐",
      "餐饮服务": "公园与公众餐饮服务|机构餐饮|连锁餐饮|餐饮|餐饮与娱乐场所|餐饮与非遗展示空间|教育餐饮",
      "酒店与布草服务": "自助洗衣与布草服务|酒店布草服务|酒店物业|酒店设施维护|酒店迎宾",
      "建筑维护": "建筑",
      "农业服务": "农业"
    },
    G9: {
      "道路客运与接驳": "园区与公交|网约客运|道路客运",
      "道路货运": "公路货运|道路货运场站",
      "交通管理与道路维护": "城市路口协管|运营高速公路隧道|道路养护|道路结构|高速公路施工",
      "车辆补能": "电动汽车补能"
    },
    G10: {
      "田间种植": "农业|有机露地种植|露地花卉|露地蔬菜",
      "果园与设施种植": "丘陵果园|设施种植",
      "畜牧": "畜牧|规模化畜牧",
      "采后处理": "农业采后"
    },
    G11: {
      "房建与市政施工": "建筑",
      "交通工程施工": "交通基础设施|交通枢纽房建"
    },
    G12: {
      "诊疗与临床检查": "医疗机构|治疗服务|眼科诊断|风湿病临床影像",
      "康复医疗": "康复医疗",
      "院内物流与末端配送": "医疗样本配送|医疗物流|药房与居家交付|血液急送"
    }
  };

  const taskGroups = {
    A: [
      ["样本与器械流转", /样本|试管|污染器械/],
      ["废弃物分选与投料", /废|垃圾|提纯|铝流|焚烧/],
      ["订单拣选与理货", /订单|货架|商品|鞋盒|混合配件/],
      ["托盘与料箱拆码垛", /码垛|拆垛|复垛|堆垛|上垛|拆堆|末端码垛/],
      ["装卸与跨设备交接", /装车|卸车|异形行李|车内排放|挂接|跨设备|吊桶|吊运/],
      ["生产上料与线边补料", /上料|下料|补料|进料|测试|供件|铸造|上线|投料|注塑/],
      ["物料搬运与编组", /./]
    ],
    B: [
      ["手术与穿刺操作", /椎板|膝关节|穿刺|放射/],
      ["焊接与焊缝跟踪", /焊接|焊缝|弧焊/],
      ["打磨抛光与去毛刺", /打磨|抛光|抛磨|磨抛|去毛刺/],
      ["喷涂、除锈与表面处理", /喷涂|除锈|去污/],
      ["装配对位与连接", /装配|组装|锁付|绑扎|组件.*安装|水口更换/],
      ["视觉定位与贴标", /标签.*贴附/],
      ["食品切分与备料", /食材|去皮|剔骨|奶酪|牛油果|胴体|西兰花|糕点|三文鱼|鸡胸肉/],
      ["砌筑、摊铺与路面修复", /标高|挖装|摊压|摊铺|路面|砌块/],
      ["切割、开袋与打标", /割开|开袋|切割|切制|打标/],
      ["加工装配其他", /./]
    ],
    C: [
      ["临床影像与扫描", /甲状腺|超声探头取像|眼底/],
      ["检漏与压力校验", /检漏|泄漏|压力表|超声复测/],
      ["现场三维测绘", /测绘|巷道|三维采集|补档|巡拍|量测管内|3D 采集/],
      ["安全巡检与应急识别", /自主巡逻|火点|水下自主|指挥手势|水面异常|先行勘察/],
      ["设备巡检与异常复测", /设备|设施水下巡检|冷壁|跨门禁|异常温度|热状态|异常后复测|热像/],
      ["产线检测与质量控制", /厂.*巡检|汽车质检|整车视觉|接插件|钢液/],
      ["货架盘点与状态检查", /盘点|货架|箱号/],
      ["农业与生物状态巡测", /牛只|墒情/],
      ["检测巡检其他", /./]
    ],
    D: [
      ["药物配制与灌封", /静脉|西林瓶/],
      ["食品分级与定量包装", /柑橘|樱桃|托盒|蓝莓|脂肪|肉料|逐片称重|食品称量|定量分装/],
      ["按单装袋与交接", /装袋|骑手/],
      ["包装成形与装箱", /制袋|制箱|外箱|包装设备|装箱/],
      ["包装保护与标识", /标签|保护垫/],
      ["包装分装其他", /./]
    ],
    E: [
      ["康复与辅助训练", /康复|辅助步行|站立与步行|走路训练|助力或阻力训练/],
      ["诊疗辅助与按摩", /手术|按摩|截骨|活检|聚焦超声/],
      ["家庭整理及衣物护理", /长者需求|住户环境|毛巾|餐巾/],
      ["地面与设施清洁", /清扫|清洁|洗地|自动干扫|刷洗|污渍|保洁/],
      ["取送、导览与现场服务", /递送|配送|带路|取货|手推车|盘点|通行劝导/],
      ["餐饮制作", /餐饮制作|咖啡|冰淇淋|食材|沙拉|炸篮/],
      ["废弃物分拣回收", /废弃物|废铝|回收|固废|分流|纯度/],
      ["挤奶与套杯", /挤奶/],
      ["体育操作与对练", /带球|来球/],
      ["充电接插", /充电枪/],
      ["服务操作其他", /./]
    ],
    F: [
      ["农产品采摘", /采摘|草莓/],
      ["除草与精准喷施", /除草|杂草|喷药|喷施|喷洒/],
      ["特种清洗与消毒", /清洗|喷洗|清扫|紫外消毒|水面清理/],
      ["水面及危险区域救援", /救援|危货|事件识别|隐患排查/],
      ["管廊及地下作业", /掌子面|管廊/],
      ["农业与特种作业其他", /./]
    ],
    G: [
      ["无人机配送与投递", /空运|低空|飞行|空中|无人机转运|超视距入户/],
      ["低速地面配送", /人行道|校园末端|处方药/],
      ["自主载客与接驳", /试乘|载客|无人客运|驾驶接驳/],
      ["无人货运与车辆转场", /货运|矿卡|露天矿|转场|牵引|转运行驶|洁净室/],
      ["施工与农机自主行驶", /摊铺|碾压|推土|农机/],
      ["无人巡飞与水域作业", /巡飞|走航/],
      ["自主行驶与飞行其他", /./]
    ]
  };

  const entityAliases = {
    "ABB": ["ABB", "ABB Robotics"],
    "ANYbotics": ["ANYbotics", "ANYmal"],
    "Agility-Robotics": ["Agility Robotics", "Agility", "Digit"],
    "Amazon": ["Amazon", "Amazon Prime Air", "亚马逊"],
    "Ambi-Robotics": ["Ambi Robotics"],
    "Apptronik": ["Apptronik"],
    "Boston-Dynamics": ["Boston Dynamics", "波士顿动力"],
    "Covariant": ["Covariant"],
    "FieldAI": ["Field AI", "FieldAI"],
    "Figure-AI": ["Figure AI", "Figure"],
    "Flexiv非夕": ["Flexiv", "非夕", "非夕科技"],
    "Google-DeepMind": ["Google DeepMind"],
    "Neura-Robotics": ["Neura Robotics"],
    "Physical-Intelligence": ["Physical Intelligence"],
    "Sanctuary-AI": ["Sanctuary AI"],
    "Skild-AI": ["Skild AI"],
    "Tesla-Optimus": ["Tesla", "特斯拉"],
    "Tutor-Intelligence": ["Tutor Intelligence"],
    "Universal-Robots": ["Universal Robots", "优傲机器人", "优傲"],
    "XYZ-Robotics星猿哲": ["XYZ Robotics", "星猿哲", "星猿哲科技"],
    "万勋科技": ["万勋科技"],
    "世航智能": ["世航", "世航智能"],
    "乐聚机器人": ["乐聚", "乐聚机器人"],
    "云深处科技": ["云深处", "云深处科技", "DEEP Robotics"],
    "云迹科技": ["云迹", "云迹科技", "YUNJI"],
    "众擎机器人": ["众擎", "EngineAI"],
    "优必选": ["优必选", "UBTECH"],
    "优艾智合": ["优艾智合", "Youibot"],
    "傅利叶": ["傅利叶", "傅利叶智能", "Fourier"],
    "剑桥医疗机器人": ["CMR Surgical", "剑桥医疗机器人"],
    "加速进化": ["加速进化", "Booster Robotics"],
    "北京人形机器人创新中心": ["北京人形机器人创新中心", "北京人形", "X-Humanoid"],
    "千寻智能": ["千寻智能", "Spirit AI"],
    "卧安机器人": ["卧安机器人", "OneRobotics", "SwitchBot"],
    "发那科": ["发那科", "發那科", "FANUC", "FANUC Corporation"],
    "埃夫特": ["埃夫特", "EFORT"],
    "埃斯顿": ["埃斯顿", "ESTUN"],
    "大晓机器人": ["大晓机器人"],
    "大界机器人": ["大界", "大界机器人"],
    "宇树科技": ["宇树", "宇树科技", "Unitree"],
    "安努智能": ["安努", "安努智能", "Annu"],
    "安川电机": ["安川", "安川电机", "Yaskawa", "Yaskawa Electric", "Motoman"],
    "库卡": ["库卡", "庫卡", "KUKA", "KUKA Robotics"],
    "开普勒机器人": ["开普勒", "开普勒机器人", "Kepler Robotics"],
    "影智科技": ["影智", "影智科技"],
    "微亿智造": ["微亿", "微亿智造"],
    "思灵机器人": ["思灵", "Agile Robots"],
    "拓斯达": ["拓斯达", "Topstar"],
    "擎仓机器人": ["擎仓", "擎仓机器人"],
    "擎朗智能": ["擎朗", "擎朗智能", "KEENON"],
    "新松机器人": ["新松", "新松机器人", "SIASUN"],
    "星动纪元": ["星动纪元", "Robot Era"],
    "星尘智能": ["星尘智能", "Astribot"],
    "星海图": ["星海图", "Galaxea"],
    "星源智机器人": ["星源智", "星源智机器人"],
    "普渡机器人": ["普渡", "普渡机器人", "Pudu"],
    "智元机器人": ["智元", "智元机器人", "智元创新", "AGIBOT", "AgiBot"],
    "智平方": ["智平方", "AI2 Robotics"],
    "有鹿机器人": ["有鹿", "有鹿机器人"],
    "木蚁机器人": ["木蚁", "木蚁机器人", "Mooe Robot"],
    "松延动力Noetix": ["松延", "松延动力", "Noetix"],
    "松灵机器人": ["松灵", "松灵机器人", "AgileX"],
    "极佳视界": ["极佳视界", "GigaAI"],
    "极智嘉Geek+": ["极智嘉", "Geek+", "Geekplus", "Geek Plus"],
    "梅卡曼德": ["梅卡曼德", "Mech-Mind", "MechMind"],
    "法奥机器人": ["法奥", "法奥机器人", "Fairino"],
    "派宝机器人": ["派宝", "派宝机器人", "PadBot"],
    "海康机器人": ["海康", "海康机器人", "Hikrobot"],
    "海柔创新": ["海柔", "海柔创新", "Hai Robotics"],
    "珞石机器人": ["珞石", "珞石机器人", "Rokae"],
    "睿尔曼智能": ["睿尔曼", "睿尔曼智能", "RealMan"],
    "知来具身": ["知来具身", "Foresee Robotics"],
    "自变量机器人": ["自变量", "自变量机器人", "X Square Robot", "X-Square Robotics"],
    "节卡机器人": ["节卡", "节卡机器人", "JAKA"],
    "视比特机器人": ["视比特", "视比特机器人", "SpeedBot"],
    "越疆机器人": ["越疆", "越疆机器人", "Dobot"],
    "银河通用机器人": ["银河通用", "银河通用机器人", "Galbot"],
    "零次方机器人": ["零次方", "零次方机器人", "Zerith"],
    "高仙机器人": ["高仙", "高仙机器人", "Gausium"],
    "魔法原子": ["魔法原子", "MagicLab"],
    "鹿明机器人": ["鹿明", "鹿明机器人", "LuMoS"]
  };

  const formGroups = [
    ["human", /人形|仿人|Booster T1|Figure 0[23]|\bDigit\b/i],
    ["leg", /四足|机器狗|机器犬|六足|轮足|轮腿|\bANYmal\b/i],
    ["mobile", /轮式|移动|履带|AMR|AGV|Robotaxi|接驳|无人车|矿.*卡车|矿卡|牵引|洗地机|扫地机|清扫车|正面吊|推土机|压路机|货运牵引车|园区配送|低速配送|运载车|自动驾驶.*车辆|乘用车|公路卡车|机器人出租车|输送底盘|滑移底盘|无人运粮车|拖拉机|无人驾驶物流车|重型卡车|六轮配送/i],
    ["arm", /机械臂|操作臂|协作臂|机器臂|抓取臂|分拣臂|双臂|机械手|工作站|工站|机器人臂|工业臂|\bSCARA\b|\bDelta\b|\bIRB\b|\bxArm\b|\bFlippy\b|\bQualiBot\b|\bZenRobotics\b|码垛单元|固定.*机器人|多关节|末端执行器|挤奶单元|CRX 协作机器人|喷涂臂|焊接臂/i],
    ["air", /无人机|无人直升机|飞行|低空|植保机/],
    ["water", /水面|水下|无人船|自主.*船|测绘船|\bROV\b|\bASV\b|USV|\bAUV\b/i],
    ["wearable", /外骨骼|康复|步行辅具|穿戴/],
    ["equipment", /产线|分选|剔选|分级|挤奶|定位系统|扫描切割|浇注|灌封|测绘系统|机组|输送设备|控制系统|起重|轨式|挂轨|吊篮|车载伸缩|治疗设备|取样设备|清扫装置|视觉系统|专机|功能模块|光伏清扫|地面清扫|裁切装置|检查单元|去骨设备|切分系统|内腔作业机器人|识别线|切削机器人|铣削机器人|采血机器人|手术机器人|巡检机器人系统|垃圾吊|执行线|挂签系统|除草机|码垛设备|车身工位|分拣墙|铺筋设备|剔骨机构|具身清洁机器人|爬壁机器人|箱式仓储机器人/]
  ];

  const formLabels = {
    human: "人形", leg: "四足与轮足", mobile: "轮式、履带及车辆",
    arm: "机械臂与工作站", air: "飞行", water: "水面与水下",
    wearable: "外骨骼与康复", equipment: "专用设备与产线", other: "其他或形态未披露"
  };
  const deliveryRoleLabels = {
    manufacturer: "本体或设备供应商",
    integrator: "系统集成商",
    operator: "运营商",
    selfDeveloped: "终端自研",
    software: "模型或软件供应商",
    partner: "其他明确项目合作方",
    unknown: "主交付角色未核验"
  };
  const rolePatterns = [
    ["manufacturer", /本体商|提供本体|定制本体|提供.{0,25}(本体|移动导览|机器人|机型|DR02)|设备供货|设备与方案供给|提供焊接方案与设备|机器人(提供方|供应商)|配套活检工具|康复设备|^(拣选机器人|扫描和分选设备|自动进料)/i],
    ["integrator", /系统集成|集成场景|现场部署|方案提供方|产线设计|参与整仓|数字化总承包|^SI$|^大界负责/],
    ["operator", /运营商|负责门店方案和运营|零售方案运营方|主导项目/],
    ["selfDeveloped", /终端自研|自主集成、/],
    ["software", /具身大脑|提供.{0,15}模型|提供.{0,15}软件|负责软件|比赛策略|数据采集/],
    ["partner", /提供.{0,15}(现场与工况数据|算力)|通过公开案例披露/]
  ];
  const reviewedRoles = {
    N14: ["manufacturer", "integrator", "software"],
    N53: ["manufacturer", "operator"],
    "CN-JD-SHA": ["integrator", "operator"],
    "US-DOOR-ABAGY": ["manufacturer", "software"],
    "US-PRODIG-ABAGY": ["manufacturer", "software"],
    "cn-beijing-humanoid-foton-cummins": ["manufacturer"],
    "cn-followup-leju-zhaofeng-xiaoshan": ["manufacturer", "integrator"],
    "cn-followup-x-square-58-shenzhen": ["manufacturer", "software", "operator"],
    "cn-followup-giga-faw-tooling": ["manufacturer", "software", "partner"],
    "cn-zerith-ole-shenzhen": ["manufacturer", "integrator"],
    "br-followup-booster-robocup-salvador": ["manufacturer", "software", "operator"],
    "cn-svc-kunshan-kunshuxingqi": ["manufacturer", "integrator"],
    "cn-svc-sensetime-zerith-baoshan-binjiang": ["manufacturer", "integrator", "operator", "software"],
    "cn-svc-zerith-hefei-xinqiao": ["manufacturer"],
    "cn-svc-x-square-shenzhen-welfare": ["manufacturer", "software", "operator"]
  };

  const lookup = new Map(Object.entries(segmentGroups).flatMap(([industry, groups]) =>
    Object.entries(groups).flatMap(([group, entries]) =>
      entries.split("|").map((segment) => [industry + "|" + segment, group]))));
  const comparable = (value) => String(value || "").normalize("NFKC").toLowerCase();
  const quote = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const entities = Object.entries(entityAliases).map(([page, aliases]) => ({
    page,
    aliases,
    patterns: aliases.map((alias) => {
      const word = comparable(alias);
      const boundary = /^[a-z0-9]/.test(word) ? "(^|[^a-z0-9])" : "";
      const suffix = /[a-z0-9]$/.test(word) ? "($|[^a-z0-9])" : "";
      return new RegExp(boundary + quote(word) + suffix);
    })
  }));

  function normalize(record) {
    const taskGroup = taskGroups[record.family]?.find(([, pattern]) => pattern.test(record.task))?.[0] || "其他工序";
    const legacyHealthcare = {
      "康复与辅助训练": "康复医疗",
      "取送、导览与现场服务": "院内物流与末端配送",
      "地面与设施清洁": "医院设施与卫生"
    };
    const segmentGroup = record.industry === "G12" && record.segment === "医药"
      ? legacyHealthcare[taskGroup] || "诊疗与临床检查"
      : lookup.get(record.industry + "|" + record.segment) || "其他细分行业";
    const formTags = formGroups.filter(([, pattern]) => pattern.test(record.form)).map(([key]) => key);
    const deliveryRoles = reviewedRoles[record.id] || rolePatterns
      .filter(([, pattern]) => pattern.test(record.role || "")).map(([key]) => key);
    const vendor = comparable(record.vendor);
    const matchedVendors = entities.filter(({ patterns }) => patterns.some((pattern) => pattern.test(vendor)));
    const vendorLinks = matchedVendors.map(({ page, aliases }) => ({
      name: aliases[0],
      href: "../../entities/" + encodeURIComponent(page) + ".html"
    }));
    return {
      segmentGroup,
      taskGroup,
      formTags: formTags.length ? formTags : ["other"],
      deliveryRoles: deliveryRoles.length ? deliveryRoles : ["unknown"],
      vendorLinks,
      aliases: [...new Set([...(record.aliases || []), ...matchedVendors.flatMap(({ aliases }) => aliases)])]
    };
  }

  window.deploymentTaxonomy = { normalize, formLabels, deliveryRoleLabels };
})();
