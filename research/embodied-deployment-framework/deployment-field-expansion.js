(() => {
  const source = (label, url) => ({ label, url });
  const record = (slug, fields) => ({ id: "field-exp-" + slug, route: "modular", siteType: "实体站点", ...fields });
  const tongzhou = source("北京时间／北京国资公司 · 通州垃圾吊升级验收", "https://item.btime.com/42g7jul196s89ordogps6sb1gmv");
  const sanfeng = source("新华网 · 三峰御临真实运行、激光料位识别与抓斗优先级调度", "https://www.news.cn/fortune/20251218/0869cf07dde34217b25aec9761f26060/c.html");
  const fieldFukushima = source("大林组 · 饭舘村工程三机联作现场实证", "https://www.obayashi.co.jp/news/detail/news20221024_1.html");
  const backhoe = source("大林组 · 反铲挖掘机扫描、装载预测及自适应控制", "https://www.obayashi.co.jp/solution_technology/detail/tech_d221.html");
  const obayashiConcrete = source("大林组 · 新丸山大坝自动抑制吊桶摆动现场验证", "https://www.obayashi.co.jp/news/detail/news20250416_1.html");
  const hbcSpec = source("Bollegraaf · HBC 压包机与 APCP 自学习压力选件", "https://www.bollegraaf.com/technologies/hbc-balers/");
  const a2aBaler = source("Macpresse · A2A Pontericcio 移动压包及缠膜已作业半年", "https://www.macpresse.com/en/case-studies/mobile-baler/");
  const innoduraPackaging = source("InnoRobot · JTEKT 齿条包装 3D 视觉和客户反馈", "https://www.innorobot.fr/use-case/jtekt---systeme-de-vision-pour-lemballage-automatise");
  const records = [
    record("tongzhou-waste-cranes", {
      title: "北京通州 · 三台垃圾吊自主抓料与均衡投料",
      customer: "绿色动力环保集团通州公司", site: "北京市通州区 · 绿色动力通州垃圾焚烧发电厂",
      country: "中国", region: "cn", industry: "G6", segment: "环境治理", family: "A",
      task: "垃圾仓抓取、堆料、翻料与焚烧炉均衡投料",
      form: "三台抓斗桥式起重机、激光定位和外接 TCS 控制器", vendor: "绿色动力环保集团（集成供应商未披露）",
      stage: "accepted", year: "2026",
      technology: "雷达构建随来料变化的三维堆形，感知不同区域的料位和分布。TCS 控制器按作业状态和优先级决定三台起重机的任务、三轴联动和运行路径。",
      operation: "在真实垃圾仓自主完成抓料、堆料、倒料和投料。新旧控制系统并行，供三台焚烧炉并行生产。",
      outcome: "项目已验收。北京国资披露垃圾吊作业自动化效率达到 80%，未给出测量分母或吨料能耗。",
      differentiation: "机器在散乱物料库中抓取和跨区转运，动态调度同时要协调三台共用料仓的起重机。",
      sources: [tongzhou]
    }),
    record("chongqing-waste-cranes", {
      title: "重庆洛碛 · 垃圾储坑按料位调度抓斗",
      customer: "三峰御临环保发电", site: "重庆市两江新区洛碛镇 · 三峰御临垃圾焚烧发电厂",
      country: "中国", region: "cn", industry: "G6", segment: "环境治理", family: "A",
      task: "卸料区至堆料区转运、堆形整理及焚烧投料",
      form: "三台桥式垃圾吊、三台 3D 扫描仪与调度服务器", vendor: "三峰御临环保发电（外部系统商未披露）",
      stage: "running", year: "截至 2025 年披露",
      technology: "3D 扫描仪感知各区域实时料位。调度服务器据此决定先执行哪个任务，驱动抓斗跨区转运、整形或投料。",
      operation: "已用于处理卸料区堆积、整理堆垛以保障排水和防垮塌，并将可用物料投进炉口。",
      outcome: "运营方接受采访时表示系统已投运两年，夜班可少一人值守。厂方未披露逐班处理率和抓斗专属能耗。",
      differentiation: "物料堆垛须保障排水和堆体稳定。现场披露夜间人员配置的改变，并记录了两年以上的持续运行。",
      sources: [sanfeng]
    }),
    record("iitate-earthworks", {
      title: "福岛饭舘村 · 挖装、转运与摊压联作",
      customer: "大林组工程团队", site: "日本福岛县饭舘村 · 回填土方工程现场",
      country: "日本", region: "overseas", industry: "G11", segment: "建筑", family: "B",
      task: "按土堆几何挖装、转运及摊压",
      form: "改装反铲挖掘机、履带运输机与推土机联作", vendor: "大林组／NEC／大裕",
      stage: "ended", year: "2022",
      technology: "挖掘机依据土堆的 3D 表面选择取料位置，按立体相机所见车斗修正装载动作，并根据设备响应变化作适应性预测控制。",
      operation: "2021 年 10 月至 2022 年 6 月在饭舘村工程完成装土、现场运输、卸料和摊压。联作由一名管理人员远程指令及监督。",
      outcome: "公开项目确认实际现场三机联作和压实次数热图记录。产量及质量的逐班分母未披露。",
      differentiation: "挖掘机在变化的土堆中选取挖点，与运输机和推土机按上下游工序衔接。自适应证据以反铲挖掘机为主。",
      demo: fieldFukushima.url, demoLabel: "查看现场作业照片和说明",
      sources: [fieldFukushima, backhoe]
    }),
    record("shinmaruyama-bucket", {
      title: "新丸山大坝 · 浇筑吊桶自动防摆",
      customer: "日本国土交通省中部地方整备局（发包方）、大林组施工团队", site: "日本岐阜县 · 新丸山大坝建设工程",
      country: "日本", region: "overseas", industry: "G11", segment: "建筑", family: "A",
      task: "坝体混凝土吊桶调运与自动抑摆",
      form: "高差索道式起重机、吊钩与小车端传感器和专用 5G", vendor: "大林组／KDDI Engineering",
      stage: "pilot", year: "2025",
      technology: "吊钩和小车上的无线上行端实时测得吊桶摆动，控制器即时修正索道行走和提升动作。钩载 4K 镜头将画面传至监控室用于现场监督。",
      operation: "2025 年 2 月，施工方在坝体浇筑区验证混凝土运送用缆索起重机的自动控制，以减少操作员与放料区指挥员之间的手动协调。",
      outcome: "公开材料确认吊桶防摇现场验证完成。混凝土用量估算和整段无人浇筑仍为后续开发。",
      differentiation: "高差索道吊运中的摆动控制是主动作，实时负载扰动触发反馈修正。与川上大坝按吊物几何和实时障碍调整塔吊路线的控制对象不同。",
      demo: obayashiConcrete.url, demoLabel: "查看新丸山大坝工地验证",
      sources: [obayashiConcrete]
    })
  ];

  const reviews = {
    G1D: {
      status: "searched",
      description: "JTEKT 法文供方页给出装箱机械臂、齿条和柔性防护物的 3D 定位及客户反馈，现场工厂未披露。NTN-SNR 案例按盒姿态拆垛供件，作业重点在入线搬运。",
      queries: ["emballage automatique crémaillères JTEKT localisation usine", "automotive parts kit case packing 3D vision actual site", "汽车零部件 视觉装箱 出货 产线"],
      sources: [innoduraPackaging, source("InnoRobot · NTN-SNR 零件盒按层拆垛实装", "https://www.innorobot.fr/use-case/www-innorobot-fr-ntn-vision-3d-for-depalettizing")]
    },
    G1F: {
      status: "searched",
      description: "湖北日报的东风十堰调查确认厂内机器人用于车轮生产，厂商开发的 AI 消防车对应高层建筑灭火，公开进度为展会亮相。现代的无人消防设备交付对象为消防机构。汽车厂内特种应急处置仍缺具名作业闭环。",
      queries: ["automotive plant autonomous emergency response fire suppression robot field test", "汽车厂 无人灭火 机器人 自主 工厂 现场"],
      sources: [source("荆楚网／湖北日报 · 东风十堰分工序走访", "http://news.cnhubei.com/content/2025-02/11/content_18931894.html"), source("现代汽车集团 · 韩国国家消防机构接收设备", "https://www.hyundaimotorgroup.com/en/news/hyundai-motor-group-donates-unmanned-firefighting-robots-to-korea-national-fire-agency-for-safeguarding-firefighters")]
    },
    G2F: {
      status: "searched",
      description: "面板厂已用移动设备处理高空吊轨积尘，作业人员通过遥控器选择动作。芯片厂的危险设施自主维护公开披露仍集中于评估计划和通用维保方案。",
      queries: ["semiconductor fab autonomous track cleaning maintenance or emergency response robot", "半导体 面板 工厂 自主 清障 装置 泄漏 现场"],
      sources: [source("Samsung Display · 高空轨道清洁的遥控方式", "https://global.samsungdisplay.com/28980/"), source("GlobalFoundries · Atlas 合作与评估公告", "https://gf.com/news-and-events/news/boston-dynamics-and-globalfoundries-expand-robotics-collaboration/")]
    },
    G4F: {
      status: "searched",
      description: "中国公开专利描述生产现场清洁、验收一体化及执行端切换，缺实际使用证据。PDA 公开的无菌干预机器人以概念验证为阶段。具名药企量产线的封装和搬运已按各自工序统计。",
      queries: ["aseptic intervention in filling line robotic anomaly removal commissioning named plant", "药品生产 机器人 清洁 验收 无菌干预 项目"],
      sources: [source("中国发明申请 · 药品生产智能清洁验收机器人的结构", "https://www.xjishu.com/zhuanli/40/202610830649.html"), source("PDA · 无菌灌装产线机器人干预验证", "https://link.springer.com/article/10.1007/s12247-024-09845-7")]
    },
    G5D: {
      status: "searched",
      description: "英国 Sellafield 已完成污染手套箱的远程拆解与安全包装。ARGO 手套箱验证和 D-Bay 热区清理披露了人工远程操控。核废装桶、封盖仍缺同一现场的自主感知、定位与动作证据。",
      queries: ["nuclear decommissioning autonomous waste packaging cask lid loading named nuclear site", "核废物 自主装桶 目标识别 现场部署"],
      sources: [source("Sellafield Ltd · 污染手套箱远程拆解与安全包装", "https://www.gov.uk/government/news/sellafield-pioneers-safer-smarter-flat-pack-approach"), source("英国政府 · Sellafield ARGO 手套箱遥控操作", "https://www.gov.uk/government/news/rrobo-world-first-demonstrates-the-future-of-nuclear-clean-up-is-in-safe-hands"), source("英国政府 · D-Bay 热区清理方式", "https://www.gov.uk/government/news/robots-tackle-sellafields-notorious-radioactive-hot-spot")]
    },
    G6D: {
      status: "searched",
      description: "A2A 的 Pontericcio 旧废料站用移动压包设备和包装机实作半年，动作闭环未披露。Ecogen 的 HBC120S 和 Papierhandel Jansen 在 Coevorden 的 HBC110 已投入生产，HBC 系列可选配自学习压力控制，两个现场的实装选件仍缺证据。",
      queries: ["Adaptive Proportional Channel Pressure baler installed at recycler", "anlagenreferenz selbstlernende Presskanaldruck Ballenpresse Recycling", "废料 压包 缠膜 压力 自适应 项目 验收"],
      sources: [a2aBaler, hbcSpec, source("Bollegraaf · Jansen HBC110 安装和七年融资租赁", "https://www.bollegraaf.com/stories/leasing-balers-as-a-solution/"), source("Bollegraaf · Ecogen HBC120S 实际工况", "https://www.bollegraaf.com/stories/ecogen-the-1000-kg-bales-from-the-bollegraaf-baler-are-a-game-changer/")]
    },
    G9D: {
      status: "notApplicable",
      description: "道路交通类别覆盖车辆运行、车场车辆作业与道路设施服务。运输前后的货品包装与分装归入物流与零售。挂接气管与拖车转运归入车辆作业。",
      queries: ["trucking depot 3D vision adaptive pallet stretch wrapping installed by carrier", "公路货运场站 缠膜 托盘 机器人 自适应 包装"],
      sources: [source("Outrider · 芝加哥配送车场实际挂接作业", "https://www.outrider.ai/press-releases/outrider-completes-its-1000th-autonomous-zero-emission-trailer-move-at-georgia-pacific-distribution-center/"), source("美国交通部 · 运输机器人应用类别", "https://www.transportation.gov/sites/dot.gov/files/2026-08/Strategy%20Report%20on%20the%20State%20of%20Robotics%20in%20Transportation%20-%20508.pdf")]
    },
    G11D: {
      status: "searched",
      description: "公开项目实录证明移动制砖车在凤桐花园工地作业。另有视觉识别后抓砖码垛的设备交付介绍，两份材料缺乏同一现场或确切设备的对应关系，工地成品包装的实时适应性仍待确认。",
      queries: ["construction rubble onsite block palletizing vision confirmed worksite", "再生砖 工地现场 视觉拣砖 自动码垛 包装 项目"],
      sources: [source("博智林 · 凤桐花园移动制砖现场", "https://www.bzlrobot.com/contents/11/197.html"), source("供方项目页 · 视觉取砖码垛设备", "https://www.zbj.com/al/428775.html")]
    }
  };

  window.deploymentFieldExpansion = { records, reviews };
})();
