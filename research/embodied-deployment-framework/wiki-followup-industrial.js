window.wikiFollowupIndustrial = [
  {
    id: "cn-followup-quicrobot-loreal-suzhou",
    title: "欧莱雅苏州工厂 · 透明反光玻璃瓶抓放",
    customer: "欧莱雅",
    site: "江苏苏州 · 欧莱雅苏州工厂美妆产线",
    region: "cn", country: "中国", industry: "G4", segment: "化妆品制造",
    family: "A", task: "按来料实际状态抓取并放置玻璃瓶",
    form: "轮式双臂机器人＋视觉传感器＋夹爪",
    vendor: "擎仓机器人", stage: "running", route: "model", year: "2026",
    technology: "端侧视觉语言动作模型根据瓶体图像和作业目标生成连续抓放动作。面对透明和反光瓶体，团队结合现场数据调整抓取姿态、放置及异常恢复策略。",
    operation: "在日化生产工位抓取玻璃瓶并按下一工序所需姿态放置。",
    outcome: "2026 年 7 月公开报道披露从进场到部署用时 30 天，现场优化后的成功率超过 99%。同年 11 月客户赛事报道确认项目位于苏州工厂。",
    differentiation: "在反光和透光条件下按实际图像决定动作，后续优化补入真实产线的偏差与异常样本。",
    image: "assets/cn-followup-quicrobot-loreal-suzhou.jpg", imageAlt: "擎仓与欧莱雅苏州项目报道配图", credit: "钛媒体",
    sources: [
      { label: "新华网 · 苏州工厂部署与欧莱雅 BIG BANG 项目", url: "https://www.news.cn/finance/20261109/6fd70903cb334ae6837e5aca89eb1bcc/c.html" },
      { label: "新华网 · 玻璃瓶工序、模型动作生成及部署数据", url: "https://www.xinhuanet.com/finance/20260708/d579b5fdce4d4cadbbc781644a05d04e/c.html" },
      { label: "钛媒体 · 苏州工厂负责人说明与轮式双臂形态", url: "https://www.tmtpost.com/8033573.html" }
    ]
  },
  {
    id: "cn-followup-astrall-jinwang-jintan",
    title: "金旺智能金坛园区 · 四足巡检与异常复测",
    customer: "金旺智能",
    site: "江苏常州金坛 · 金旺智能园区",
    region: "cn", country: "中国", industry: "G3", segment: "农化装备制造园区",
    family: "C", task: "表计巡视、泄漏监测和异常后复测",
    form: "Hypertron-SW01 轮足机器人＋气体检测及双光载荷",
    vendor: "璇玑动力", stage: "running", route: "modular", year: "2026",
    technology: "气体模块和热成像用于发现泄漏迹象。预警后机器人可继续追踪浓度变化并开启录像，周界视觉识别异常后可触发语音提示。任务完成后自动返航补能。",
    operation: "在园区及产线相关区域巡查设备和环境，结合异常信号进行现场监测和取证。",
    outcome: "璇玑动力公开案例确认金旺智能园区已启用该设备，连续值守实测和采购条款未披露。",
    differentiation: "同一移动平台覆盖日常点检和异常后的监测动作，在复杂场地复用检测载荷。",
    image: "assets/cn-followup-astrall-jinwang-jintan.jpg", imageAlt: "机器人在金旺智能园区自主巡检", credit: "璇玑动力",
    sources: [{ label: "璇玑动力官方案例 · 具名园区、设备型号和异常后的动作", url: "https://astralldynamics.com/case-detail/15.html" }]
  },
  {
    id: "cn-followup-rimn-remote-dongkeng",
    title: "远图东莞东坑工厂 · ICT 测试工位柔性上下料",
    customer: "广东远图未来科技",
    site: "广东东莞东坑 · 远图未来 ICT 测试工位",
    region: "cn", country: "中国", industry: "G2", segment: "服务器及电子组件制造",
    family: "A", task: "印刷电路板上测试治具、异常来料跳过及退盘",
    form: "双机械臂视觉力控工站＋在线测试治具",
    vendor: "日冕开物", stage: "pilot", route: "model", year: "2026",
    technology: "视觉测得物料盘位置变化后重新定位并改写手臂轨迹。发现与工单不匹配的物料时跳过该件，其余物料完成后自动退盘。",
    operation: "在客户真实 ICT 工位连续完成两类物料上下料，对接要求约 ±0.05 毫米的测试治具。",
    outcome: "2026 年 9 月公开展示真实产线概念验证。企业披露验证成功率超过 99%，规模化部署仍属于后续计划。",
    differentiation: "现场同时验证工装偏移和来料混入两类异常，对非当前工单物料采取跳过动作。",
    image: "assets/cn-followup-rimn-remote-dongkeng.jpg", imageAlt: "日冕超级工站在远图 ICT 产线真机作业", credit: "36氪项目报道",
    sources: [
      { label: "央广网 · 东坑具名现场、移动托盘与错料应对", url: "https://www.cnr.cn/gd/guangdonglueying/20260917/t20260917_527816449.shtml" },
      { label: "36氪 · 产线验证阶段、成功率和工站模型", url: "https://www.163.com/dy/article/L74FLCP105118DFD.html" }
    ]
  },
  {
    id: "cn-followup-tri-tuoketuo-boiler",
    title: "大唐托克托电厂 · 飞爬协同锅炉检测",
    customer: "大唐托克托电厂",
    site: "内蒙古呼和浩特 · 大唐托克托电厂炉膛",
    region: "cn", country: "中国", industry: "G5", segment: "火力发电机组检修",
    family: "C", task: "炉膛初筛定位与水冷壁抵近测厚",
    form: "巡检无人机＋磁吸爬壁机器人＋超声探头",
    vendor: "吉泰智能", stage: "running", route: "modular", year: "2026",
    technology: "无人机先扫描炉膛并给出疑似缺陷及路径。系统融合视觉里程计、激光定位和惯性测量，让爬壁机器人按统一坐标抵近疑似位置复核、测厚。",
    operation: "先完成炉膛大范围检查，随后在水冷壁等关键部位清理测点、检查缺陷与测量壁厚。",
    outcome: "公开案例披露在托克托电厂部署飞爬协同检测，分享的性能为项目方案数据，持续作业次数和采购合同未公开。",
    differentiation: "无人机初筛结果改变爬壁机器人的复测位置，两类设备承担粗查和精测。",
    image: "assets/cn-followup-tri-tuoketuo-boiler.jpg", imageAlt: "托克托锅炉检测案例报道配图", credit: "神州财经／搜狐",
    demo: "https://v.youku.com/v_show/id_XNTg4MDA3MDcxMg==.html", demoLabel: "观看吉泰锅炉爬壁检测产品演示",
    sources: [{ label: "项目报道 · 托克托部署与飞爬协同感知机制", url: "https://it.sohu.com/a/1053239781_121154772" }]
  },
  {
    id: "cn-followup-robotplusplus-nantong-cosco",
    title: "南通中远船坞 · 爬壁机器人船体外板除锈",
    customer: "南通中远海运船务工程",
    site: "江苏南通 · 南通中远船坞船舶修理现场",
    region: "cn", country: "中国", industry: "G3", segment: "船舶修造工程",
    family: "B", task: "船体外板超高压水射流除锈",
    form: "磁吸爬壁机器人＋水射流除锈盘＋废水回收装置",
    vendor: "史河机器人／南通中远克莱芬", stage: "running", route: "modular", year: "2022",
    technology: "HighMate 方案融合外部图像、编码器、惯导和激光测距，定位于船体立面。控制器根据测得的运动和附着状态调整行走，在规则区域生成自主作业路径。",
    operation: "设备沿船体外板移动进行超高压水除锈，由人员在地面监控。",
    outcome: "2022 年披露向南通中远等四处中远修造船企业供货，后续报道确认南通船坞用于船体外板除锈。单个船坞作业量和合同金额未公开。",
    differentiation: "在曲面立面同时解决附着行走与工艺输出，可脱离高空作业车作业。",
    image: "assets/cn-followup-robotplusplus-nantong-cosco.jpg", imageAlt: "史河船体除锈机器人贴附立面作业", credit: "史河科技／机器人大讲堂",
    commercial: {
      offer: "史河与南通中远克莱芬向修船企业联合供货，合作方还提供超高压水除锈施工及成套装备销售。",
      payment: "本船坞的采购金额、验收比例及账期未披露。",
      source: { label: "启迪之星 · HighMate 联合供货和合作方服务", url: "http://news.sohu.com/a/615596942_765681" }
    },
    sources: [
      { label: "极客公园 · 南通船坞实际作业", url: "https://www.geekpark.net/news/367542" },
      { label: "启迪之星 · HighMate 与南通中远供货关系", url: "http://news.sohu.com/a/615596942_765681" },
      { label: "中国造船工程学会获奖项目报道 · 感知定位和自主路径", url: "https://news.qq.com/rain/a/20211229A0D30W00" }
    ]
  }
];
