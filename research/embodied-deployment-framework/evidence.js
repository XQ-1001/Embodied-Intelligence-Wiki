(() => {
  const levels = {
    A: "正式文件",
    B: "客户、公共机构或第三方实证",
    C: "项目参与方披露",
    D: "转述与间接材料",
    U: "来源关系待核验"
  };
  const levelDescriptions = {
    A: "报告、监管文件或正式公告能对应项目事实。需另看文件是否支持所述工序与成效。",
    B: "客户、运营方、公共机构、研究团队或到场记者提供项目证据。来源与项目的关系在详情中标注。",
    C: "供应商、联合交付方或其他项目参与方披露了项目。",
    D: "部署依据主要是转述、公开索引或间接描述。",
    U: "现有来源标签和发布主体不足以界定项目证据，待人工阅读正文。"
  };
  const claimLabels = {
    deployment: "部署与阶段",
    action: "感知与动作",
    outcome: "现场结果",
    payment: "交易条款",
    product: "同型号或产品背景"
  };
  const sourceTypeLabels = {
    formal: "正式文件", government: "公共机构发布", company: "公司披露",
    association: "行业机构发布", institution: "机构发布", registry: "登记披露平台",
    library: "学术索引平台", journal: "学术期刊", media: "媒体报道",
    platform: "发布平台", report: "署名资料", repost: "转载或引述",
    technical: "技术报告", case: "项目案例", unknown: "来源类型待核验"
  };
  const partyLabels = {
    provider: "供应商或联合交付方", client: "客户或使用机构", operator: "实际运营方",
    public: "公共机构或活动组织者", thirdParty: "第三方现场核验",
    secondary: "转述或发布关系待核验", unknown: "项目关系待核验"
  };
  const publishers = [
    ["Boston Dynamics", "bostondynamics.com", "company"],
    ["May Mobility", "maymobility.com", "company"],
    ["ANYbotics", "anybotics.com", "company"],
    ["Amazon", "aboutamazon.com,amazon.science,amazon.com", "company"],
    ["Carbon Robotics", "carbonrobotics.com", "company"],
    ["JBT Marel", "jbtmarel.com,marel.com", "company"],
    ["易控智驾", "eacon.com", "company"],
    ["高仙机器人", "gausium.com", "company"],
    ["Mujin", "mujin.co.jp,mujin-corp.com", "company"],
    ["Waymo", "waymo.com", "company"],
    ["Wandercraft", "wandercraft.eu", "company"],
    ["陶朗", "tomra.cn,tomra.com", "company"],
    ["ABAGY", "abagy.com", "company"],
    ["AMP", "ampsortation.com,amprobotics.com", "company"],
    ["Wing", "wing.com", "company"],
    ["Chef Robotics", "chefrobotics.ai", "company"],
    ["云深处科技", "deeprobotics.cn", "company"],
    ["Keeta Drone", "keetadrone.com", "company"],
    ["FANUC", "fanuc.eu,fanucamerica.com,fanuc.co.jp", "company"],
    ["大林组", "obayashi.co.jp", "company"],
    ["IFR", "ifr.org", "association"],
    ["Ecorobotix", "ecorobotix.com", "company"],
    ["Recycleye", "recycleye.com", "company"],
    ["Universal Robots", "universal-robots.com", "company"],
    ["美团", "meituan.com", "company"],
    ["Zoox", "zoox.com", "company"],
    ["Nordic Recycling Systems", "nordic-recycling.com", "company"],
    ["博智林", "bzlrobot.com", "company"],
    ["RanMarine", "ranmarine.io", "company"],
    ["Terex", "terex.com", "company"],
    ["Diligent Robotics", "diligentrobots.com", "company"],
    ["智元机器人", "agibot.com", "company"],
    ["Advanced Construction Robotics", "constructionrobots.com", "company"],
    ["Tutor Intelligence", "tutorintelligence.com", "company"],
    ["万勋科技", "wissonrobotics.com", "company"],
    ["Serve Robotics", "serverobotics.com", "company"],
    ["Starship Technologies", "starship.xyz", "company"],
    ["大界机器人", "roboticplus.com", "company"],
    ["BMW Group", "bmwgroup.com", "company"],
    ["ABB", "abb.com", "company"],
    ["Figure AI", "figure.ai", "company"],
    ["RightHand Robotics", "righthandrobotics.com", "company"],
    ["Miso Robotics", "misorobotics.com", "company"],
    ["Avride", "avride.ai", "company"],
    ["Aurora", "aurora.tech", "company"],
    ["FBR", "fbr.com.au", "company"],
    ["科沃斯商用", "ecovacsb2b.com", "company"],
    ["Scott Automation", "scottautomation.com", "company"],
    ["Simbe", "simberobotics.com", "company"],
    ["Nomagic", "nomagic.ai", "company"],
    ["Inwatec", "inwatec.dk", "company"],
    ["Chipotle", "chipotle.com", "company"],
    ["WakeMed", "wakemed.org", "institution"],
    ["Verdant Robotics", "verdantrobotics.com", "company"],
    ["Odd.Bot", "odd.bot", "company"],
    ["Magazino", "magazino.eu", "company"],
    ["Path Robotics", "path-robotics.com", "company"],
    ["Tevel", "tevel-tech.com", "company"],
    ["Agility Robotics", "agilityrobotics.com", "company"],
    ["Caterpillar", "cat.com", "company"],
    ["施罗德", "srodcn.com", "company"],
    ["FieldAI", "fieldai.com", "company"],
    ["FedEx", "fedex.com", "company"],
    ["Dexterity", "dexterity.ai", "company"],
    ["Photoneo", "photoneo.com", "company"],
    ["小马智行", "pony.ai", "company"],
    ["文远知行", "weride.ai", "company"],
    ["易思维", "isv-tech.com", "company"],
    ["EverestLabs", "everestlabs.ai", "company"],
    ["Byte Motion", "bytemotion.se", "company"],
    ["英特尔", "intel.cn,intel.com", "company"],
    ["智平方", "ai2robotics.com", "company"],
    ["卧安机器人", "onerobot.com", "company"],
    ["KNAPP", "knapp.com", "company"],
    ["Verus Digital", "verus.digital", "company"],
    ["Veho", "shipveho.com", "company"],
    ["Radial", "radial.com", "company"],
    ["Plus One Robotics", "plusonerobotics.com", "company"],
    ["Fizyr", "fizyr.com", "company"],
    ["Teqram", "teqram.com", "company"],
    ["AWL", "awl.nl", "company"],
    ["Newmont", "newmont.com", "company"],
    ["Fortescue", "fortescue.com", "company"],
    ["Exyn Technologies", "exyn.com", "company"],
    ["BHP", "bhp.com", "company"],
    ["Avidbots", "avidbots.com", "company"],
    ["Epiroc", "epiroc.com", "company"],
    ["Ocado Group", "ocadogroup.com", "company"],
    ["Siemens", "siemens.com", "company"],
    ["Fabmatics", "fabmatics.com", "company"],
    ["Monster Laundry", "monsterlaundry.com", "company"],
    ["Micropsi Industries", "micropsi-industries.com", "company"],
    ["ICE Cobotics", "ice4usa.com", "company"],
    ["现代汽车集团", "hyundai.com,hyundaimotorgroup.com", "company"],
    ["Marriott International", "marriott.com", "company"],
    ["W Hotels", "w-hotels.marriott.com", "company"],
    ["Carilion Clinic", "carilionclinic.org", "institution"],
    ["ThedaCare", "thedacare.org", "institution"],
    ["Cedars-Sinai", "cedars-sinai.org", "institution"],
    ["Lehigh Valley Health Network", "lvhn.org", "institution"],
    ["CHI Mont de Marsan", "ch-mt-marsan.fr", "institution"],
    ["Duke Eye Center", "dukeeyecenter.duke.edu", "institution"],
    ["Stanford Health Care", "stanfordhealthcare.org,med.stanford.edu", "institution"],
    ["河北科技大学", "hebust.edu.cn", "institution"],
    ["San Francisco International Airport", "flysfo.com", "institution"],
    ["美国医院协会", "aha.org", "association"],
    ["中国电力发展促进会", "chinapower.org.cn", "association"],
    ["新西兰能源效率与节能局", "eeca.govt.nz", "government"],
    ["WIRED", "wired.com", "media"],
    ["上海观察", "shobserver.cn", "media"],
    ["深圳新闻网", "sznews.com", "media"],
    ["Machine Design", "machinedesign.com", "media"],
    ["Maeil Business Newspaper", "mk.co.kr", "media"],
    ["星海图", "galaxea-ai.com", "company"],
    ["北京人形机器人创新中心", "x-humanoid.com", "company"],
    ["南京大学图书馆", "lib.nju.edu.cn", "institution"],
    ["清华大学", "tsinghua.edu.cn", "institution"],
    ["RoboCup", "robocup.org", "association"],
    ["ClinicalTrials.gov", "clinicaltrials.gov", "registry"],
    ["美国 FDA", "fda.gov", "government"],
    ["美国证券交易委员会", "sec.gov", "registry"],
    ["港交所披露易", "hkexnews.hk", "registry"],
    ["巨潮资讯网", "cninfo.com.cn", "registry"],
    ["PubMed", "pubmed.ncbi.nlm.nih.gov,pmc.ncbi.nlm.nih.gov", "library"],
    ["DOI", "doi.org", "library"],
    ["Frontiers", "frontiersin.org", "journal"],
    ["Springer Nature", "nature.com,springer.com,biomedcentral.com", "journal"],
    ["IEEE", "ieee.org", "journal"],
    ["美国国家医学图书馆", "ncbi.nlm.nih.gov", "library"],
    ["新华网", "news.cn,xinhuanet.com", "media"],
    ["人民网", "people.com.cn,people.cn", "media"],
    ["中国新闻网", "chinanews.com,chinanews.com.cn", "media"],
    ["中国日报网", "chinadaily.com.cn", "media"],
    ["科技日报", "stdaily.com", "media"],
    ["南方网", "southcn.com", "media"],
    ["新京报", "bjnews.com.cn", "media"],
    ["证券时报", "stcn.com", "media"],
    ["第一财经", "yicai.com", "media"],
    ["每日经济新闻", "nbd.com.cn,mrjjxw.com", "media"],
    ["凤凰网", "ifeng.com", "platform"],
    ["新浪新闻", "sina.com.cn,sina.cn", "platform"],
    ["腾讯新闻", "qq.com", "platform"],
    ["网易", "163.com", "platform"],
    ["搜狐", "sohu.com", "platform"],
    ["澎湃新闻", "thepaper.cn", "platform"],
    ["东方财富网", "eastmoney.com", "platform"],
    ["自动化网", "zidonghua.com.cn", "platform"],
    ["PR Newswire", "prnewswire.com", "platform"],
    ["Business Wire", "businesswire.com", "platform"],
    ["GlobeNewswire", "globenewswire.com", "platform"],
    ["Medium", "medium.com", "platform"],
    ["YouTube", "youtube.com,youtu.be", "platform"],
    ["哔哩哔哩", "bilibili.com", "platform"],
    ["今日头条", "toutiao.com", "platform"],
  ];
  const outletNames = new Set([
    "新华社", "新华网", "人民网", "中国日报", "中国日报财经", "中国日报网", "中国新闻网", "科技日报",
    "证券时报", "界面新闻", "南方网", "南方+", "第一财经", "新京报", "每日经济新闻", "凤凰网科技",
    "海报新闻", "深圳广电第一现场", "北京日报", "人民周刊", "长江日报", "人民网江苏", "机器人创新观察",
    "地方日报", "环球时报", "央视新闻", "中国经济网", "上海证券报", "经济观察报", "36氪", "极客公园",
    "IT之家", "广州日报新花城", "广州日报客户端", "凤凰科技", "甲子光年", "经济日报报道", "启迪之星"
  ]);
  const knownAuthors = [
    ["极佳科技 GigaAI", "provider"], ["智元", "provider"], ["深圳市血液中心", "operator"],
    ["清华火神队", "operator"], ["瑞金医院研究团队", "client"], ["瑞金医院同型号研究", "client"],
    ["浦东政务", "public"], ["苏州工信", "public"], ["苏州工信局", "public"]
  ];
  const formalPattern = /招股书|上市申请版本|年度报告|年报|SEC (申报|文件)|法定申报|监管批文|成交公告|中标公告|政府采购|财务报告|交易所披露/;
  const replayPattern = /转载|转述|转引|援引|搜索摘要|索引摘要|报道汇总|报道合集|供应商口径|厂商供稿|厂商转载/;
  const taskPattern = /动作|工序|操作|控制|反馈|感知|引导|识别|扫描|抓取|执行|作业|分选|回避|适应|定位/;
  const deploymentPattern = /站点|现场|部署|投运|投用|试点|试验|商用|运行|进厂|上线|验收|客户案例|首例|安装|医院|门店|运营区|工厂|园区|产线|厂区|交付|落地/;
  const outcomePattern = /效果|结果|运行数据|任务记录|成功率|运行指标|实绩|量化|吞吐|精度|节拍|班次|产量|成果|连续实作/;
  const payPattern = /费用|收费|付款|定价|采购|计费|合同|条款|结算/;
  const productPattern = /原理|产品说明|产品资料|技术说明|技术原理|控制说明|设备说明|对应型号|适用范围|技术路线|同型号|传感器|机制资料/;
  const normalizedName = (text) => String(text || "").normalize("NFKC").toLowerCase()
    .replace(/官方网站|官方账号|官方|机器人|集团|科技|公司|incorporated|corporation|robotics|inc\.?|ltd\.?|co\.?\b/gi, "")
    .replace(/[^a-z0-9\p{Script=Han}]/gu, "");
  const excludedAuthor = /^(补充|资料|具名|项目|客户|同型号|供方案例|现场|工况|运营|设备|当地|技术|方案|来源|属地|自研|厂方|协会|案例|产品|研究|原文|政策|技术)/;

  function readUrl(value) {
    try { return new URL(value); } catch { return null; }
  }

  function publisherFor(host) {
    return publishers.find(([, domains]) => domains.split(",").some((domain) => host === domain || host.endsWith("." + domain)));
  }

  function mentions(name, combined) {
    const candidate = normalizedName(name);
    const value = normalizedName(combined);
    return candidate.length >= 2 && value.length >= 2 && (value.includes(candidate) || (value.length >= 4 && candidate.includes(value)));
  }

  function sourceKey(rawUrl) {
    const url = readUrl(rawUrl);
    if (!url) return rawUrl;
    for (const key of [...url.searchParams.keys()]) {
      if (/^(utm_.+|spss|spm|fbclid|gclid)$/i.test(key)) url.searchParams.delete(key);
    }
    url.searchParams.sort();
    return url.hostname.replace(/^www\./, "") + url.pathname.replace(/\/$/, "") + url.search + url.hash;
  }

  function hints(label) {
    const context = label.replace(/^.*?\s[·｜]\s/, "");
    const out = [];
    if (deploymentPattern.test(context)) out.push("deployment");
    if (taskPattern.test(context)) out.push("action");
    if (outcomePattern.test(context)) out.push("outcome");
    if (payPattern.test(context)) out.push("payment");
    if (productPattern.test(context) && (!out.includes("deployment") || /同型号/.test(context))) {
      return ["product"];
    }
    return out;
  }

  // These entries record substantive checks of the exact source and specific case.
  // Other sources carry attribution and claim cues from their existing citation metadata.
  const reviewedSources = [
    ["cn-followup-leju-zhaofeng-xiaoshan", "doc-inivmtxh1632117", "第一财经", "media", "thirdParty", ["deployment", "action", "outcome"], ["deployment", "action"]],
    ["cn-followup-leju-zhaofeng-xiaoshan", "e8cd0e7233", "南方网", "media", "thirdParty", ["deployment", "action"]],
    ["cn-beijing-humanoid-foton-cummins", "t20251112_4316988", "北京经济技术开发区", "government", "public", ["deployment", "action"]],
    ["cn-beijing-humanoid-foton-cummins", "KIMS64PV05568W0A", "北京人形机器人创新中心", "repost", "provider", ["deployment", "action"]],
    ["cn-zerith-ole-shenzhen", "WS69d8c32aa310942cc49a71d9", "中国日报财经", "repost", "provider", ["deployment"]],
    ["cn-zerith-ole-shenzhen", "KTV05D8G0556K70K", "机器人创新观察", "media", "secondary", ["deployment", "action"]],
    ["cn-followup-x-square-58-shenzhen", "3681518", "证券时报", "repost", "provider", ["deployment", "action"]],
    ["cn-followup-x-square-58-shenzhen", "4352789", "每日经济新闻", "media", "secondary", ["deployment", "action"]],
    ["cn-followup-x-square-58-shenzhen", "20260319201658237697350", "东方财富财富号", "media", "thirdParty", ["deployment", "action", "payment"]],
    ["cn-followup-x-square-58-shenzhen", "L5OLDQ0N05568IBO", "市象", "media", "secondary", ["payment", "outcome"]],
    ["cn-followup-giga-faw-tooling", "83720", "极佳科技 GigaAI", "repost", "provider", ["deployment", "action"]],
    ["cn-followup-giga-faw-tooling", "t20260417_4586689", "北京市科委", "government", "public", ["product"]],
    ["br-followup-booster-robocup-salvador", "2025.robocup.org", "RoboCup", "association", "public", ["deployment"]],
    ["br-followup-booster-robocup-salvador", "schedule-and-results", "RoboCup", "association", "public", ["deployment", "outcome"]],
    ["br-followup-booster-robocup-salvador", "Tsinghua_Hephaestus-tdp", "清华火神队", "technical", "operator", ["action"]],
    ["br-followup-booster-robocup-salvador", "1743602721129659", "新京报", "media", "thirdParty", ["product"]],
    ["cn-svc-kunshan-kunshuxingqi", "594503", "科技日报", "media", "thirdParty", ["deployment", "action", "outcome"], ["deployment", "action"]],
    ["cn-svc-kunshan-kunshuxingqi", "20260929A04ZA300", "界面新闻", "media", "secondary", ["deployment", "action"]],
    ["cn-svc-kunshan-kunshuxingqi", "kunshan-first-people-hospital-r1-pro", "星海图", "case", "provider", ["deployment", "action", "outcome"]],
    ["cn-svc-sensetime-zerith-baoshan-binjiang", "516615", "科技日报", "media", "secondary", ["deployment", "action", "outcome"]],
    ["cn-svc-sensetime-zerith-baoshan-binjiang", "20260526A05T0W00", "海报新闻", "media", "secondary", ["deployment"]],
    ["cn-svc-sensetime-zerith-baoshan-binjiang", "KTV05D8G0556K70K", "机器人创新观察", "media", "secondary", ["deployment", "action"]],
    ["cn-svc-zerith-hefei-xinqiao", "WS69d8c32aa310942cc49a71d9", "中国日报财经", "repost", "provider", ["deployment"]],
    ["cn-svc-zerith-hefei-xinqiao", "KTV05D8G0556K70K", "机器人创新观察", "media", "secondary", ["deployment", "action"]],
    ["cn-svc-x-square-shenzhen-welfare", "20260706A090IC00", "深圳广电第一现场", "media", "thirdParty", ["deployment", "action"]],
    ["cn-svc-x-square-shenzhen-welfare", "WS6a4f5422a310d709c2fbca87", "中国日报网", "repost", "provider", ["deployment", "action"]],
    ["N14", "agibot-and-longcheer-technology-achieve-60", "智元机器人", "case", "provider", ["deployment", "action", "outcome"]],
    ["N14", "agibot-concludes-six-day-real-factory-li-83", "智元机器人", "case", "provider", ["deployment", "action", "outcome"]],
    ["N14", "agibot-wins-unido-award-for-embodied-ai-in-manuf-7j2cwx", "智元机器人", "case", "provider", ["action", "outcome"]],
    ["CN-JD-SHA", "gembawalk.mujin.co.jp/blog/mujin-story", "Mujin", "case", "provider", ["deployment"]],
    ["CN-JD-SHA", "the-opportunity-to-move-from-manufacturing-to-logistics", "Mujin", "case", "provider", ["deployment"]],
    ["US-DOOR-ABAGY", "case-studies/door-engineering", "ABAGY", "case", "provider", ["deployment", "action", "outcome"]],
    ["US-PRODIG-ABAGY", "case-studies/pro-dig", "ABAGY", "case", "provider", ["deployment", "action", "outcome"]],
    ["CN-MEISHAN-SEAL", "article_detail_1_20260304A1110", "杭州日报", "media", "thirdParty", ["deployment", "action"]],
    ["dir-alpha-airport", "ai2robotics.com/", "智平方", "case", "provider", ["deployment", "action"]],
    ["N53", "chinapost.com.cn/cn/report/2606/0746-1", "中国邮政", "institution", "client", ["deployment", "action"]],
    ["N53", "80ead05177a04c239895afc6aab7028c", "广州市白云区融媒体中心", "media", "thirdParty", ["deployment", "action", "outcome"], ["deployment", "action"]]
  ];

  function attribution(record, source) {
    const host = readUrl(source.url)?.hostname.replace(/^www\./, "") || "";
    const listed = publisherFor(host);
    const labelName = source.label.split(/\s[·｜]\s/)[0].trim();
    const namedAuthor = knownAuthors.find(([name]) => labelName.startsWith(name));
    const formal = formalPattern.test(source.label) || host === "sec.gov" || host.endsWith(".sec.gov");
    const aimedAt = [record.vendor, ...(record.aliases || [])].join("／");
    const identifiable = labelName !== source.label && labelName.length <= 38 && !excludedAuthor.test(labelName);
    const vendorCredit = labelName.match(/^(.{2,22}?)(?:官方公告|官方稿|公开方案|联合项目材料|官方发布)/)?.[1];
    const authorMatchesVendor = identifiable && labelName.split(/／|、|\s与\s/).some((name) => mentions(name, aimedAt))
      || vendorCredit && mentions(vendorCredit, aimedAt);
    const authorMatchesClient = identifiable && mentions(labelName, record.customer);
    const listedMatchesVendor = listed && mentions(listed[0], aimedAt);
    const listedMatchesClient = listed && mentions(listed[0], record.customer);
    const official = /(^|\.)(govt?|mil)(\.[a-z]{2})?$/.test(host) || listed?.[2] === "government";
    const outlet = outletNames.has(labelName);
    const type = formal ? "formal" : official ? "government" : namedAuthor ? "report"
      : listed?.[2] || (outlet ? "media" : "unknown");
    const publisher = namedAuthor?.[0] || (outlet ? labelName : vendorCredit && authorMatchesVendor ? vendorCredit
      : identifiable && (authorMatchesVendor || authorMatchesClient) ? labelName : listed?.[0]) || host || "发布方待核";
    const party = namedAuthor?.[1] || ((authorMatchesVendor || listedMatchesVendor) ? "provider"
      : (authorMatchesClient || listedMatchesClient) ? "client"
        : official && !replayPattern.test(source.label) ? "public"
          : (outlet || type === "media") ? "secondary" : "unknown");
    return { publisher, host, hostPublisher: listed?.[0] || host, type, party, claims: hints(source.label), reviewed: false };
  }

  function sourceEvidence(record, source) {
    const base = attribution(record, source);
    const row = reviewedSources.find(([id, path]) => id === record.id && source.url.includes(path));
    const [, , publisher, type, party, claims, directlyVerifiedClaims] = row || [];
    const metadata = row ? { ...base, publisher, type, party, claims, reviewed: true } : base;
    const independentClaims = metadata.reviewed && ["thirdParty", "public"].includes(metadata.party)
      ? (directlyVerifiedClaims || metadata.claims).filter((claim) => claim !== "product") : [];
    const checks = window.deploymentSourceStatus;
    const httpStatus = checks?.statuses[source.url];
    return { ...source, ...metadata, independent: independentClaims.length > 0, independentClaims,
      ...(httpStatus !== undefined ? { lastChecked: checks.date, httpStatus } : {}) };
  }

  function levelFor(source) {
    if (source.type === "formal") return "A";
    if (["client", "operator"].includes(source.party)) return "B";
    if (source.reviewed && ["public", "thirdParty"].includes(source.party)) return "B";
    if (source.party === "provider") return "C";
    if (source.party === "secondary" || replayPattern.test(source.label)) return "D";
    return "U";
  }

  function classify(record) {
    const sourceByKey = new Map();
    for (const original of record.sources || []) {
      const key = sourceKey(original.url);
      const source = sourceEvidence(record, original);
      const existing = sourceByKey.get(key);
      if (!existing || (source.reviewed && !existing.reviewed)) {
        sourceByKey.set(key, source);
      } else if (!source.reviewed && !existing.reviewed) {
        existing.claims = [...new Set([...existing.claims, ...source.claims])];
      }
    }
    const sources = [...sourceByKey.values()];
    const deployment = sources.filter((source) => source.claims.includes("deployment"));
    const eligible = deployment.length ? deployment : sources.filter((source) =>
      !source.claims.length && ["formal", "government", "company", "institution"].includes(source.type));
    const selected = eligible.reduce((best, source) => {
      const tier = levelFor(source);
      return "ABCDU".indexOf(tier) < "ABCDU".indexOf(best) ? tier : best;
    }, "U");
    const independentClaims = [...new Set(sources.flatMap((source) => source.independentClaims))];
    const reviewed = deployment.some((source) => source.reviewed && levelFor(source) === selected);
    const basis = reviewed ? "本站点的相关原文已逐项核对"
      : selected === "U" ? "发布主体与项目关系待正文核对" : "按现有来源标签和发布方标注，待逐条核对正文";
    return {
      level: selected, label: levels[selected], sources, basis, reviewed, independentClaims
    };
  }

  window.deploymentEvidence = { classify, levels, levelDescriptions, claimLabels, sourceTypeLabels, partyLabels };
})();
