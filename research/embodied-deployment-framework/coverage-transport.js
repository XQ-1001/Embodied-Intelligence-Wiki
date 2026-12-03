(() => {
  const source = (label, url) => ({ label, url });
  const study = "https://www.transportation.gov/sites/dot.gov/files/2026-08/Strategy%20Report%20on%20the%20State%20of%20Robotics%20in%20Transportation%20-%20508.pdf";
  const records = [
    {
      id: "road-outrider-gp", country: "美国", customer: "Georgia-Pacific", site: "芝加哥都会区 · Georgia-Pacific 配送场站",
      segment: "道路货运场站", family: "A", task: "自主挂接挂车与制动气管", form: "电动场内牵引车和挂接机械臂",
      vendor: "Outrider", stage: "running", year: "2021",
      operation: "接收仓储系统的调车任务，识别挂车并倒车接合，连接制动气管后把挂车送到指定月台。",
      technology: "相机及定位模块识别挂车、挂点、气管接头与候选泊位。挂接机械臂按挂车位置调整操作，再联动牵引车执行转运。",
      differentiation: "闭环同时包含拖挂车辆定位、机械挂接和制动气管操作。场内项目与干线自主驾驶有不同的物理交接和异常处理。",
      outcome: "厂商称，在该配送场站完成超过 1,000 次日常作业中的自主移车。发布未给失败和接管分母。",
      demo: "https://www.outrider.ai/press/", demoLabel: "查看场站作业视频入口",
      sources: [
        source("Outrider · Georgia-Pacific 站点和 1,000 次自主移车", "https://www.outrider.ai/press-releases/outrider-completes-its-1000th-autonomous-zero-emission-trailer-move-at-georgia-pacific-distribution-center/"),
        source("Vision Systems Design · 场站视觉、挂接和气管操作", "https://www.vision-systems.com/cameras-accessories/article/14302068/colorado-company-develops-autonomous-freight-yard-solution")
      ]
    },
    {
      id: "road-robotiz-herts", country: "英国", customer: "Hertfordshire County Council", site: "赫特福德郡 · 郡政府合作开放道路试验段",
      segment: "道路养护", family: "B", task: "路面裂缝自主封填", form: "ARRES Prevent 轮式机器人与封缝执行器",
      vendor: "Robotiz3d", stage: "pilot", year: "2024–2025",
      operation: "巡查与识别路面细裂纹，依据缺陷位置执行封缝，验证裂缝扩大前的预防性养护。",
      technology: "成像及 AI 区分裂纹和道路表面信息，将定位结果用于驱动机器人的封填动作。",
      differentiation: "地方公路主管部门试验的是小裂缝的检测到封填闭环，以早期预防作业为目标。",
      outcome: "地方政府案例确认公共道路试验。材料报告的识别率提升来自项目扫描测试，未披露封填长期耐久性。",
      demo: "https://lb2.local.gov.uk/case-studies/hertfordshire-county-council-ai-road-maintenance-robot", demoLabel: "查看地方政府案例",
      sources: [
        source("英国地方政府协会 · 郡政府项目及道路试验", "https://lb2.local.gov.uk/case-studies/hertfordshire-county-council-ai-road-maintenance-robot"),
        source("Engineers Ireland · 现场首测和封缝流程", "https://www.engineersireland.ie/Engineers-Journal/News/uk-council-deploys-worlds-first-pothole-fixing-robot")
      ]
    },
    {
      id: "road-heron-megara", country: "希腊", customer: "Olympia Odos", site: "Megara · Elefsina–Korinthos–Patra 高速公路试验段",
      segment: "道路养护", family: "B", task: "路面识别后修补与复划", form: "HERON 地面机械臂施工车、无人机和现场感知系统",
      vendor: "HERON 欧盟项目联合体", stage: "ended", year: "2025",
      operation: "在高速公路养护窗口采图，定位裂缝、坑洞及褪色标线，分别验证布锥、坑洞修补、封缝与标线重绘。",
      technology: "深度学习识别不同缺陷，将目标的地理位置和分割掩膜联到机器人工序。系统规划和执行动作，人员可监督与接管。",
      differentiation: "在同一公路维护窗口将空地检查、不同物理工具和道路运营方管理系统连接起来。",
      outcome: "2025 年 4–5 月实际高速公路现场开展从检查到实体施工的全流程，按已结束的项目期记录。",
      demo: "https://www.heron-h2020.eu/?p=1618", demoLabel: "查看高速公路试验照片",
      sources: [
        source("HERON · Megara 现场试验和物理作业", "https://www.heron-h2020.eu/?p=1618"),
        source("欧盟 CORDIS · 项目成果与监督方式", "https://cordis.europa.eu/article/id/461223-ai-powered-robots-transform-road-repairs-in-europe")
      ]
    },
    {
      id: "road-robospect-metsovo", country: "希腊", customer: "Egnatia Odos", site: "Metsovo · Egnatia 高速运营隧道",
      segment: "道路结构", family: "C", task: "隧道裂纹识别与超声复测", form: "移动工程平台、升降臂和超声接触探头",
      vendor: "ROBO-SPECT 联合体", stage: "ended", year: "2016",
      operation: "建立隧道三维模型，识别结构表面裂纹，再用升降臂靠近选定缺陷并测量。",
      technology: "视觉及三维感知定位裂纹。测量任务联动车辆与机械臂运动，让超声探头对目标位置实施复测。",
      differentiation: "根据发现的裂纹执行物理近接复检，覆盖从视觉检测到超声接触动作的完整链路。",
      outcome: "项目组发布运营隧道最终现场验证，同期测试当地和控制中心发起的任务。",
      demo: "https://i-sense.iccs.gr/news/robo-spect-project-a-succesfull-final-demonstration/", demoLabel: "查看隧道现场验证",
      sources: [source("ICCS · Metsovo 自动检测和超声测量", "https://i-sense.iccs.gr/news/robo-spect-project-a-succesfull-final-demonstration/")]
    },
    {
      id: "road-zhangzhuo", country: "中国", customer: "河北高速公路集团", site: "河北 · 张涿高速隧道现场",
      segment: "道路结构", family: "F", task: "隧道事件识别与设施联动", form: "多模块隧道巡检机器人系统",
      vendor: "冀翔通公司", stage: "demonstration", year: "2025",
      operation: "采集隧道环境、车流和高温数据，展示与隧道机电设施协同执行处置流程。",
      technology: "运营方披露 AI 解析环境传感数据并与含卷闸门在内的隧道设施进行自动联动。独立的联动阈值和现场响应时长未披露。",
      differentiation: "高速运营隧道验证机器人感知与具名实体设施联动，入库范围限于现场展示。",
      outcome: "河北高速公路集团发布了张涿隧道现场展示。连续值守、具体事故处置与验收公开资料不足。",
      sources: [source("河北高速 · 张涿隧道现场展示与卷闸联动", "https://www.hbgs.com.cn/c/2025-03-18/1295804.html")]
    },
    {
      id: "road-trombia-helsinki", country: "芬兰", customer: "Helsinki City Construction Services／Forum Virium Helsinki", site: "赫尔辛基 · Jätkäsaari 公共道路",
      segment: "道路养护", family: "E", task: "公共道路自主清扫", form: "Trombia Free 全电道路清扫车",
      vendor: "Trombia Technologies", stage: "ended", year: "2021",
      operation: "在夜间清扫 Baana 和 Välimerenkatu 实际街道，行走同时驱动清扫执行系统。",
      technology: "激光雷达及其他光学传感用于车体定位和动态道路参与者识别，实时决定是否继续清扫移动。测试中有人现场监督。",
      differentiation: "在有开放街道通行约束的夜间市政环境自主完成清扫，项目专门测量噪声与清扫效率。",
      outcome: "赫尔辛基项目运营方确认了两周试验中的路段与夜间作业。",
      demo: "https://trombia.com/fi/case-study-autonomous-sweeper-can-revolutionize-the-way-urban-streets-are-cleaned/", demoLabel: "查看夜间清扫试验回顾",
      sources: [
        source("Forum Virium Helsinki · 实际清扫路段", "https://forumvirium.fi/en/year-2021-drones-for-medical-services-and-tools-for-urban-developers/"),
        source("Trombia · Jätkäsaari 试验结果", "https://trombia.com/fi/case-study-autonomous-sweeper-can-revolutionize-the-way-urban-streets-are-cleaned/"),
        source("美国交通部 · 道路机器人应用与传感机制", study)
      ]
    }
  ].map((item) => ({
    industry: "G9", route: "modular", ...item, region: item.country === "中国" ? "cn" : "overseas"
  }));
  const reviews = {
    G9D: {
      status: "searched",
      description: "补查道路承运商与车场的打包、封装及耗材操作。公开方案集中在运输车辆调度和装卸。可复核的袋件自适应抓取是物流分拣工序，按订单调整箱体的链路归入履约仓。未找到开放道路运营或运输车场中同时具备具名点位与对应打包闭环的材料。",
      queries: [
        "road transit cargo packaging robotic operations depot automated vision parcel bag packaging road carrier packaging service AI robot",
        "公路运输 货运场站 货物 视觉机器人 自动 包装 装袋 物流 运营",
        "road transport bus truck freight road operator adaptive autonomous robot packaging reusable transport crates at depot case study"
      ],
      sources: [
        source("美国交通部 · 2026 年道路交通机器人应用分类", study),
        source("BEUMER 应用报道 · 袋件与箱件的分拣归属", "https://packagingeurope.com/news/robotpick-automates-999-of-parcel-picking-and-singulation-for-efficiency/14783.article")
      ]
    }
  };
  window.coverageTransport = { records, reviews };
})();
