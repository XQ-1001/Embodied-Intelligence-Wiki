const { industries, families } = window.deploymentMethodology;
const qualification = window.deploymentQualification;
const siteStatus = window.deploymentSiteStatus;
const evidence = window.deploymentEvidence;
const taxonomy = window.deploymentTaxonomy;
const commercial = window.deploymentCommercial;
const stageNames = Object.fromEntries(Object.entries(siteStatus.stages).map(([id, { label }]) => [id, label]));
const regionNames = { all: "全球", cn: "中国", overseas: "海外合计" };
const siteTypes = ["实体站点", "独立线路", "运营区"];
const stageOrder = ["running", "live", "accepted", "pilot", "demonstration", "ended"];
const evidenceOrder = ["B", "A", "C", "D", "U"];
const byId = (id) => document.getElementById(id);
const encode = (text) => String(text ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const vendorAliases = [
  [/\bfigure\b/i, "Figure AI"],
  [/fanuc|发那科|發那科/i, "发那科 發那科 FANUC Corporation"],
  [/yaskawa|motoman|安川/i, "安川电机 安川電機 Yaskawa Electric Motoman"],
  [/kuka|库卡|庫卡/i, "库卡 庫卡 KUKA Robotics"]
];
const sectorBySegment = { 农业: "G10", 建筑: "G11", 医疗机构: "G12", 康复医疗: "G12" };
const studies = [
  window.coverageIndustrial, window.coverageField, window.coverageService, window.coverageTransport,
  window.verifiedDeployments, window.deploymentFieldExpansion
];
const reviews = Object.assign({}, ...studies.map((study) => study.reviews), siteStatus.gapReviews);
const sourceRecords = [
  ...window.deploymentValidatedSites,
  ...window.deploymentIndustrial,
  ...window.deploymentField,
  ...window.deploymentService,
  ...window.deploymentMobility,
  ...window.deploymentAdditional,
  ...studies.flatMap((study) => study.records),
  ...window.deploymentChinaMore,
  ...window.deploymentInternationalMore,
  ...window.deploymentAgriculture,
  ...window.wikiIndustrialSites,
  ...window.wikiOverseasAM,
  ...window.wikiOverseasNZ,
  ...window.wikiServiceSites,
  ...window.wikiHealthSites,
  ...window.wikiFollowupHumanoid,
  ...window.wikiFollowupIndustrial,
  ...window.wikiFollowupOverseas,
  ...window.wikiFollowupService,
  ...window.wikiChinaIndustry,
  ...window.wikiChinaLogistics,
  ...window.wikiChinaServices,
  ...window.wikiChinaField
];
const industryFor = (item) => (item.segment === "医药" && item.family === "E" ? "G12" : sectorBySegment[item.segment]) || item.industry;
const records = sourceRecords.map(commercial.correctRecord).map((item) => {
  const record = {
    ...item,
    industry: industryFor(item),
    siteType: item.siteType || "实体站点",
    relatedSites: item.relatedSites || []
  };
  const normalized = taxonomy.normalize(record);
  return {
    ...record, ...normalized,
    aliases: [...(item.aliases || []), ...(normalized.aliases || [])],
    evidence: evidence.classify(record),
    dates: siteStatus.datesFor(record),
    years: siteStatus.yearBoundsFor?.(record),
    metrics: siteStatus.metricsFor(record),
    acceptance: siteStatus.acceptanceFor(record),
    relatedCaseIds: siteStatus.relatedCasesFor(record)
  };
});
const recordById = new Map(records.map((item) => [item.id, item]));
const globalCells = new Set(records.map((item) => item.industry + item.family));
const cellStates = siteStatus.gaps;
const cellState = (key) => globalCells.has(key) ? "regional" : reviews[key]?.status || "pending";
const allTransactions = commercial.prepare([
  ...window.deploymentValidatedTransactions,
  ...window.verifiedDeployments.transactions,
  ...records.filter((item) => item.commercial).map((item) => ({
    ...item.commercial, sites: [item.id], provider: item.vendor
  }))
], recordById);
const map = { region: "all", group: "", family: "", segment: "", task: "" };
let recordPage = 0;
const filterKeys = {
  "case-country": "country", "case-type": "site", "case-stage": "stage", "case-form": "form",
  "case-route": "route", "case-evidence": "evidence", "case-role": "role",
  "case-sort": "sort", "case-size": "size"
};
const filterDefaults = { "case-sort": "default", "case-size": "15" };
const filterIds = Object.keys(filterKeys);
const sortNames = (values) => [...new Set(values)].sort((a, b) => a.localeCompare(b, "zh-CN"));

function count(items, field) {
  const tally = new Map();
  for (const item of items) tally.set(item[field], (tally.get(item[field]) || 0) + 1);
  return tally;
}

function sourceLink(url, label, className = "") {
  if (!/^https?:\/\//i.test(url || "")) return "";
  return '<a class="' + className + '" href="' + encode(url) + '" target="_blank" rel="noopener noreferrer">' + encode(label) + '</a>';
}

function field(label, value) {
  return '<div><dt>' + label + '</dt><dd>' + encode(value || "未披露") + '</dd></div>';
}

function stage(item) {
  return '<span class="stage stage-' + item.stage + '">' + stageNames[item.stage] + '</span>';
}

function evidenceBadge(item) {
  const { level, label } = item.evidence;
  return '<span class="evidence-badge evidence-' + encode(level) + '">' + encode(label) + '</span>';
}

function inRegion(item) {
  return map.region === "all" || item.region === map.region;
}

function inScenario(item) {
  return (!map.group || item.industry === map.group)
    && (!map.family || item.family === map.family)
    && (!map.segment || item.segmentGroup === map.segment)
    && (!map.task || item.taskGroup === map.task);
}

function optionMarkup(values, selected) {
  return values.map((value) => '<option value="' + encode(value) + '"' + (value === selected ? " selected" : "") + '>' + encode(value) + '</option>').join("");
}

function chart(title, entries) {
  return '<figure><figcaption>' + title + '</figcaption><ul class="profile-bars">' + entries.map(([label, total, color]) =>
    '<li><span>' + encode(label) + '</span><meter min="0" max="' + records.length + '" value="' + total
    + '" class="' + (color || "") + '" aria-label="' + encode(label) + '">' + total + '</meter><b>' + total + '</b></li>'
  ).join("") + '</ul></figure>';
}

function renderOverview() {
  const local = records.filter((item) => item.region === "cn").length;
  const types = count(records, "siteType");
  const combinations = industries.length * families.length;
  const excluded = industries.flatMap((industry) => families.map((family) => industry.id + family.id))
    .filter((key) => !globalCells.has(key) && cellState(key) === "notApplicable").length;
  const countries = new Set(records.flatMap((item) => [item.country, ...item.relatedSites.map((location) => location.country || item.country)]));
  const entitySites = records.filter((item) => item.siteType === "实体站点")
    .map((item) => item.country + "|" + (item.facility || item.site));
  const relatedSites = records.flatMap((item) => item.relatedSites
    .filter((location) => !location.siteType || location.siteType === "实体站点")
    .map((location) => (location.country || item.country) + "|" + (location.facility || location.site)));
  const entityCount = new Set([...entitySites, ...relatedSites]).size;
  const columns = [
    ["有实质差异的部署案例", records.length + " 条", "中国 " + local + " · 海外合计 " + (records.length - local) + " · 共 " + countries.size + " 个国家或地区"],
    ["部署地点", entityCount + " 个可识别实体地点", (types.get("实体站点") || 0) + " 条实体案例 · " + (types.get("独立线路") || 0) + " 条线路案例 · " + (types.get("运营区") || 0) + " 条运营区案例"],
    ["行业 × 工序覆盖", globalCells.size + " / " + (combinations - excluded) + " 个适用组合有案例",
      count(records, "taskGroup").size + " 个标准工序" + (excluded ? " · " + excluded + " 个组合不适用" : "")]
  ];
  byId("study-stats").innerHTML = columns.map(([label, value, detail]) =>
    '<div><span class="kicker">' + label + '</span><strong>' + value + '</strong><small>' + detail + '</small></div>'
  ).join("");
  const stageCounts = count(records, "stage");
  const routes = count(records, "route");
  const evidenceCounts = count(records.map((record) => record.evidence), "level");
  const industryCounts = industries.map(({ id, name }) => {
    const cases = records.filter((r) => r.industry === id);
    const china = cases.filter((r) => r.region === "cn").length;
    return { name, china, overseas: cases.length - china, total: cases.length };
  }).sort((a, b) => b.total - a.total);
  const maximum = industryCounts[0].total;
  const metricsTotal = records.filter((r) => r.metrics.length).length;
  const sourcedMetrics = records.filter((r) => r.metrics.some((metric) => metric.source)).length;
  const linked = records.filter((r) => r.relatedSites.length).length;
  byId("profile-summary").textContent = "公开案例较多的行业是 " + industryCounts.slice(0, 3)
    .map(({ name, total }) => name + "（" + total + " 条）").join("、") + "。"
    + metricsTotal + " 条有数量化披露，其中 " + sourcedMetrics + " 条将指标逐项连到原文。"
    + linked + " 条列出其他具名地点。统计基于本站收录的公开样本。";
  byId("overview-charts").innerHTML = chart("部署阶段", stageOrder.map((id) => [stageNames[id], stageCounts.get(id) || 0]))
    + chart("证据类型", evidenceOrder.map((id) => [evidence.levels[id], evidenceCounts.get(id) || 0, "chart-evidence"]))
    + chart("技术路线", Object.entries(qualification.routes).map(([id, label]) => [label, routes.get(id) || 0, "chart-route"]));
  byId("industry-profile").innerHTML = '<table class="industry-bars"><thead><tr><th scope="col">行业</th><th scope="col">中国</th><th scope="col">海外合计</th><th scope="col">案例分布</th></tr></thead><tbody>'
    + industryCounts.map(({ name, china, overseas }) => '<tr><th scope="row">' + encode(name) + '</th><td>' + china + '</td><td>' + overseas
      + '</td><td><div class="industry-bar" aria-hidden="true"><span style="width:' + 100 * china / maximum
      + '%"></span><span style="width:' + 100 * overseas / maximum + '%"></span></div></td></tr>').join("") + '</tbody></table>';
}

function renderQualification() {
  const types = qualification.rules.map(([name, description]) =>
    '<article><h3>' + encode(name) + '</h3><p>' + encode(description) + '</p></article>'
  ).join("");
  const rules = qualification.gates.map((rule) => '<li>' + encode(rule) + '</li>').join("");
  const sources = qualification.references.map(({ url, label }) => sourceLink(url, label)).join(" · ");
  const stageRows = stageOrder.map((id) => '<tr><th scope="row">' + encode(stageNames[id]) + '</th><td>'
    + encode(siteStatus.stages[id].description) + '</td></tr>').join("");
  const evidenceRows = evidenceOrder.map((id) => '<tr><th scope="row">' + encode(evidence.levels[id]) + '</th><td>'
    + encode(evidence.levelDescriptions?.[id] || "") + '</td></tr>').join("");
  byId("qualification-content").innerHTML = '<div class="findings-grid">' + types + '</div>'
    + '<div class="definition"><h3>取证与统计</h3><ul>' + rules + '</ul>'
    + '<p>按实际部署地点归属地区，海外为多个国家和地区的合计。数字反映本研究核实的公开案例。案例按实际任务和工况差异计数，实体地点数包含同类案例下的其他已核实地点。项目规模与设备台数在案例详情中披露。待证工序可从地图点开查看具体的证据缺口。</p>'
    + '<p>《部署效率专题报告》的 260 条站点记录来自较早快照，用于分析部署周期、成本与稳定性。当前样本按更新后的现场证据和阶段规则展示。'
    + '<a href="../../具身智能部署效率专题报告_20261203.html#s11">查看专题样本说明</a>。</p><p>' + sources + '</p></div>'
    + '<div class="qualification-tables"><article class="definition"><h3>部署阶段</h3><p>阶段按现场公开证据记录。合同验收和持续运营各需各自的证据。</p>'
    + '<table class="definitions-table"><tbody>' + stageRows + '</tbody></table></article>'
    + '<article class="definition"><h3>证据类型</h3><p>标签描述支撑记录的公开材料。详情列出发布主体及可支持的事实。</p>'
    + '<table class="definitions-table"><tbody>' + evidenceRows + '</tbody></table></article></div>';
}

function renderMatrix() {
  const counts = new Map();
  for (const item of records.filter(inRegion)) {
    const key = item.industry + item.family;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  const headers = families.map(({ name }) => '<th scope="col">' + name + '</th>').join("");
  const rows = industries.map((industry) => {
    const cells = families.map((family) => {
      const key = industry.id + family.id;
      const total = counts.get(key) || 0;
      const state = total ? "has-data" : cellState(key);
      const selected = industry.id === map.group && family.id === map.family;
      const label = industry.name + " × " + family.name + "，" + (total ? total + " 条案例" : cellStates[state][1]);
      return '<td><button type="button" data-group="' + industry.id + '" data-family="' + family.id
        + '" aria-label="' + label + '" aria-pressed="' + selected + '" class="' + state + '">'
        + (total || cellStates[state][0]) + '</button></td>';
    }).join("");
    return '<tr><th scope="row">' + industry.name + '</th>' + cells + '</tr>';
  }).join("");
  byId("matrix-table").innerHTML = '<thead><tr><th scope="col">行业 / 工序</th>' + headers + '</tr></thead><tbody>' + rows + '</tbody>';
}

function renderGap(title) {
  const key = map.group + map.family;
  const state = cellState(key);
  const review = reviews[key];
  const sources = review?.sources || [];
  const reason = state === "regional" ? "切换到全球可查看该组合已有的案例。" : review?.description;
  return '<h3 tabindex="-1" id="drill-title">' + title + '</h3><p class="map-label">' + cellStates[state][1] + '</p>'
    + (reason ? '<p class="coverage-description">' + encode(reason) + '</p>' : '')
    + (sources.length ? '<ul class="coverage-sources" aria-label="可复核来源">' + sources.map(({ url, label }) =>
      '<li>' + sourceLink(url, label) + '</li>').join("") + '</ul>' : '');
}

function renderDrill() {
  const cell = records.filter((item) => inRegion(item)
    && (!map.group || item.industry === map.group)
    && (!map.family || item.family === map.family));
  const segments = sortNames(cell.map((item) => item.segmentGroup));
  if (!segments.includes(map.segment)) map.segment = "";
  const segment = cell.filter((item) => !map.segment || item.segmentGroup === map.segment);
  const tasks = sortNames(segment.map((item) => item.taskGroup));
  if (!tasks.includes(map.task)) map.task = "";
  const hits = segment.filter((item) => !map.task || item.taskGroup === map.task);
  const labels = [...count(hits, "stage")].map(([key, total]) => stageNames[key] + " " + total).join(" · ");
  const picked = map.group ? hits.slice(0, 4) : [];
  const siteLinks = picked.map((item) => '<button type="button" data-case="' + item.id + '"><span>'
    + encode(item.customer) + '</span><small>' + encode(item.task) + '</small></button>').join("");
  const title = [
    industries.find((item) => item.id === map.group)?.name,
    families.find((item) => item.id === map.family)?.name
  ].filter(Boolean).join(" × ") || "全部行业与工序";
  if (map.group && !cell.length) {
    byId("drill").innerHTML = renderGap(title);
    return;
  }
  byId("drill").innerHTML = '<h3>' + title + '</h3>'
    + '<div class="drill-controls"><label>细分行业<select id="drill-segment"><option value="">全部</option>'
    + optionMarkup(segments, map.segment) + '</select></label><label>标准工序<select id="drill-task"><option value="">全部</option>'
    + optionMarkup(tasks, map.task) + '</select></label></div><p class="map-label">' + hits.length
    + ' 条案例</p><p class="muted">' + (labels || "当前组合暂无入选案例。") + '</p>'
    + '<div class="drill-cases">' + siteLinks + '</div><div class="drill-actions"><a href="#cases">浏览站点库</a><a href="#transactions">商业与付款</a></div>';
}

function selectionLine(id) {
  const labels = [
    regionNames[map.region],
    industries.find((item) => item.id === map.group)?.name,
    families.find((item) => item.id === map.family)?.name,
    map.segment, map.task
  ].filter(Boolean);
  const clear = map.group || map.segment || map.task;
  byId(id).innerHTML = '<strong>' + labels.map(encode).join(" / ") + '</strong>'
    + (clear ? ' <button type="button" class="text-button" data-clear-scope>显示全部场景</button>' : '');
}

function matchingRecords() {
  const country = byId("case-country").value;
  const type = byId("case-type").value;
  const state = byId("case-stage").value;
  const route = byId("case-route").value;
  const form = byId("case-form").value;
  const tier = byId("case-evidence").value;
  const role = byId("case-role").value;
  const words = byId("search").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = records.filter((item) => {
    const searchable = [
      item.id, item.country, item.customer, item.site, item.segment, item.task, item.segmentGroup, item.taskGroup,
      item.operation, item.form, item.vendor, item.role, ...item.vendorLinks.map((link) => link.name),
      ...vendorAliases.filter(([pattern]) => pattern.test(item.vendor)).map(([, names]) => names),
      ...(item.aliases || []), ...item.relatedSites.map((location) => location.site)
    ].join(" ").toLowerCase();
    const inCountry = country === "all" || country === item.country
      || item.relatedSites.some((location) => country === location.country);
    return inRegion(item) && inScenario(item) && inCountry
      && (type === "all" || type === item.siteType) && (state === "all" || state === item.stage)
      && (route === "all" || route === item.route) && (form === "all" || item.formTags.includes(form))
      && (tier === "all" || tier === item.evidence.level) && (role === "all" || item.deliveryRoles.includes(role))
      && words.every((word) => searchable.includes(word));
  });
  const sorters = {
    year: (a, b) => (b.years?.yearEnd || 0) - (a.years?.yearEnd || 0),
    stage: (a, b) => stageOrder.indexOf(a.stage) - stageOrder.indexOf(b.stage),
    evidence: (a, b) => evidenceOrder.indexOf(a.evidence.level) - evidenceOrder.indexOf(b.evidence.level)
  };
  const sorter = sorters[byId("case-sort").value];
  return sorter ? results.sort(sorter) : results;
}

function photo(item) {
  return '<figure><img src="' + encode(item.image) + '" alt="' + encode(item.imageAlt || item.title || item.task)
    + '" loading="lazy"><figcaption>' + encode(item.credit) + '</figcaption></figure>';
}

function renderGallery(illustrated) {
  byId("case-grid").innerHTML = illustrated.map((item) =>
    '<article class="case-card">' + photo(item) + '<div class="case-copy"><span class="eyebrow">'
    + encode(item.customer) + ' · ' + encode(item.task) + '</span><h3>' + encode(item.title || item.task)
    + '</h3><div class="case-badges">' + stage(item) + evidenceBadge(item) + '</div><p>' + encode(item.technology) + '</p><div class="case-actions">'
    + '<button type="button" class="button" data-case="' + item.id + '">查看案例</button>'
    + sourceLink(item.demo, item.demoLabel || "查看演示") + '</div></div></article>'
  ).join("");
}

function renderRecords(results = matchingRecords()) {
  selectionLine("case-scope");
  const illustrated = results.filter((item) => item.image)
    .sort((a, b) => evidenceOrder.indexOf(a.evidence.level) - evidenceOrder.indexOf(b.evidence.level));
  byId("case-count").textContent = results.length + " 条案例" + (illustrated.length ? " · " + illustrated.length + " 个图文" : "");
  byId("featured").hidden = !illustrated.length;
  byId("featured-summary").textContent = "图文案例（" + illustrated.length + "）";
  if (byId("featured").open) renderGallery(illustrated);
  const pageSize = Number(byId("case-size").value) || 15;
  const pages = Math.max(1, Math.ceil(results.length / pageSize));
  recordPage = Math.min(recordPage, pages - 1);
  const rows = results.slice(recordPage * pageSize, (recordPage + 1) * pageSize).map((item) =>
    '<tr><td><button type="button" data-case="' + item.id + '">' + encode(item.customer)
    + '</button><small>' + encode(item.site) + '</small><small>' + encode(item.country) + ' · ' + item.siteType + '</small>'
    + (item.relatedSites.length ? '<small>另有 ' + item.relatedSites.length + ' 个具名地点</small>' : '') + '</td>'
    + '<td>' + encode(item.task) + '<small>' + encode(item.segmentGroup + " · " + item.taskGroup) + '</small></td><td>' + encode(item.form)
    + '</td><td>' + encode(item.vendor) + '</td><td><div class="case-badges">' + stage(item) + evidenceBadge(item)
    + '</div><small>' + qualification.routes[item.route] + '</small></td></tr>'
  ).join("");
  byId("records").innerHTML = '<thead><tr><th scope="col">客户与站点</th><th scope="col">工序</th><th scope="col">机器人形态</th>'
    + '<th scope="col">厂商</th><th scope="col">部署阶段</th></tr></thead><tbody>'
    + (rows || '<tr><td colspan="5">当前筛选暂无案例。</td></tr>') + '</tbody>';
  byId("record-pagination").innerHTML = pages > 1
    ? '<button type="button" class="button" data-page="-1"' + (recordPage === 0 ? " disabled" : "")
      + '>上一页</button><label>第 <select id="go-page" aria-label="跳到指定页">'
      + optionMarkup(Array.from({ length: pages }, (_, index) => String(index + 1)), String(recordPage + 1))
      + '</select> / ' + pages + ' 页</label><button type="button" class="button" data-page="1"'
      + (recordPage === pages - 1 ? " disabled" : "") + '>下一页</button>' : "";
}

function transactionFields(terms) {
  const labels = {
    offer: "供给与商业模式", basis: "计费与结算单位", amount: terms.amountType || "金额与价格",
    payment: terms.paymentType || "付款安排", risk: "运维和风险承担", receipt: "实收披露",
    commercialNote: "披露范围"
  };
  const visible = Object.entries(labels).filter(([key]) => terms[key]);
  return visible.length ? '<dl class="deal-fields">'
    + visible.map(([key, label]) => field(label, terms[key])).join("") + '</dl>' : '<p class="muted">未找到本案例的公开交易条款。</p>';
}

function transactionSource(deal) {
  const sources = deal.sources?.length ? deal.sources : deal.source ? [deal.source] : [];
  return (sources.length ? '<p class="source-row">' + sources.map((source) => sourceLink(source.url, source.label)).join(" · ") + '</p>' : "")
    + (deal.sourceScope ? '<p class="muted">' + encode(deal.sourceScope) + '</p>' : "");
}

function renderTransactions(results = matchingRecords()) {
  selectionLine("deal-scope");
  const matchingIds = new Set(results.map((item) => item.id));
  const totals = commercial.summarize(allTransactions, matchingIds);
  byId("transaction-summary").textContent = totals.commercialCases + " / " + totals.cases + " 条案例有商业信息，"
    + totals.termsCases + " 条披露计费或付款安排，" + totals.monetaryCases + " 条有可识别金额，"
    + totals.receiptCases + " 条单列实收披露。";
  const groups = new Map();
  for (const deal of allTransactions) {
    const sites = deal.sites.filter((id) => matchingIds.has(id));
    for (const id of sites) {
      const item = recordById.get(id);
      const provider = deal.provider || item.vendor;
      const group = item.taskGroup;
      if (!groups.has(group)) groups.set(group, new Map());
      const groupDeals = groups.get(group);
      const key = JSON.stringify([provider, deal.offer, deal.basis, deal.payment, deal.amount, deal.risk,
        deal.asOf, deal.source?.url, deal.sourceScope, deal.commercialNote]);
      if (!groupDeals.has(key)) groupDeals.set(key, { ...deal, provider, sites: new Set() });
      groupDeals.get(key).sites.add(id);
    }
  }
  const renderDeal = (deal) =>
    '<article class="transaction"><h3>' + encode(deal.provider) + '</h3>' + transactionFields(deal)
    + (deal.asOf ? '<p class="muted">披露时间 · ' + encode(deal.asOf) + '</p>' : "")
    + transactionSource(deal)
    + '<div class="record-refs">' + [...deal.sites].map((id) => {
      const item = recordById.get(id);
      return '<button type="button" data-case="' + id + '" class="record-ref">' + encode(item.customer)
        + ' · ' + encode(item.site) + '</button>';
    }).join("") + '</div></article>';
  const ordered = [...groups].sort((a, b) => b[1].size - a[1].size || a[0].localeCompare(b[0], "zh-CN"));
  byId("transaction-results").innerHTML = ordered.map(([group, deals], index) =>
    '<details class="commercial-group"' + (index === 0 || map.task ? " open" : "") + '><summary>'
    + encode(group) + '<span>' + deals.size + ' 项披露</span></summary><div class="commercial-cards">'
    + [...deals.values()].map(renderDeal).join("") + '</div></details>'
  ).join("") || '<p class="empty">当前筛选暂无公开商业披露。案例详情可查阅现场与部署证据。</p>';
}

function refreshResults() {
  recordPage = 0;
  const results = matchingRecords();
  renderRecords(results);
  renderTransactions(results);
  saveFilters();
}

function refreshScenario() {
  renderMatrix();
  renderDrill();
  refreshResults();
}

function setRegion(region) {
  map.region = region;
  byId("case-region").value = region;
  for (const button of byId("region-control").querySelectorAll("[data-region]")) {
    button.setAttribute("aria-pressed", String(button.dataset.region === region));
  }
  const country = byId("case-country");
  const countries = sortNames(records.filter(inRegion).flatMap((item) => [
    item.country, ...item.relatedSites.map((location) => location.country).filter(Boolean)
  ]));
  const selected = countries.includes(country.value) ? country.value : "all";
  country.innerHTML = '<option value="all">全部国家或地区</option>' + optionMarkup(countries, selected);
  country.value = selected;
}

function restoreFilters() {
  const params = new URLSearchParams(location.search);
  const region = params.get("region");
  const group = params.get("industry");
  const family = params.get("process");
  Object.assign(map, {
    group: industries.some((item) => item.id === group) ? group : "",
    family: families.some((item) => item.id === family) ? family : "",
    segment: params.get("segment") || "", task: params.get("task") || ""
  });
  setRegion(Object.hasOwn(regionNames, region) ? region : "all");
  byId("search").value = params.get("q") || "";
  for (const id of filterIds) {
    const select = byId(id);
    const value = params.get(filterKeys[id]);
    select.value = [...select.options].some((option) => option.value === value) ? value : filterDefaults[id] || "all";
  }
  refreshScenario();
}

function saveFilters() {
  const url = new URL(location.href);
  const values = {
    region: map.region === "all" ? "" : map.region, industry: map.group, process: map.family,
    segment: map.segment, task: map.task, q: byId("search").value.trim()
  };
  for (const id of filterIds) {
    const value = byId(id).value;
    values[filterKeys[id]] = value === (filterDefaults[id] || "all") ? "" : value;
  }
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (location.href !== url.href) history.replaceState(history.state, "", url);
}

byId("matrix-table").addEventListener("click", (event) => {
  const button = event.target.closest("[data-group]");
  if (!button) return;
  Object.assign(map, { group: button.dataset.group, family: button.dataset.family, segment: "", task: "" });
  refreshScenario();
  byId("matrix-table").querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
});
byId("region-control").addEventListener("click", (event) => {
  const button = event.target.closest("[data-region]");
  if (button) {
    setRegion(button.dataset.region);
    refreshScenario();
  }
});
byId("drill").addEventListener("change", (event) => {
  const id = event.target.id;
  if (id === "drill-segment") {
    map.segment = event.target.value;
    map.task = "";
  } else if (id === "drill-task") {
    map.task = event.target.value;
  }
  renderDrill();
  byId(id)?.focus();
  refreshResults();
});
byId("search").addEventListener("input", refreshResults);
for (const id of filterIds) byId(id).addEventListener("change", refreshResults);
byId("case-region").addEventListener("change", (event) => {
  setRegion(event.target.value);
  refreshScenario();
});
byId("clear-filters").addEventListener("click", () => {
  byId("search").value = "";
  for (const id of filterIds) byId(id).value = filterDefaults[id] || "all";
  Object.assign(map, { group: "", family: "", segment: "", task: "" });
  setRegion("all");
  refreshScenario();
});
byId("featured").addEventListener("toggle", () => {
  if (byId("featured").open) renderRecords();
});
byId("record-pagination").addEventListener("click", (event) => {
  const button = event.target.closest("[data-page]");
  if (!button || button.disabled) return;
  recordPage += Number(button.dataset.page);
  renderRecords();
  const nav = byId("record-pagination");
  const next = nav.querySelector('[data-page="' + button.dataset.page + '"]:not(:disabled)');
  (next || nav.querySelector("button:not(:disabled)"))?.focus({ preventScroll: true });
});
byId("record-pagination").addEventListener("change", (event) => {
  if (event.target.id !== "go-page") return;
  recordPage = Number(event.target.value) - 1;
  renderRecords();
  byId("go-page")?.focus({ preventScroll: true });
});

async function copyLink(url, feedback) {
  try {
    await navigator.clipboard.writeText(url.href);
    feedback.textContent = "链接已复制";
  } catch {
    const input = document.createElement("input");
    input.value = url.href;
    input.readOnly = true;
    input.setAttribute("aria-label", "复制链接");
    feedback.replaceChildren(input);
    input.select();
  }
}

byId("share-filters").addEventListener("click", () => {
  const url = new URL(location.href);
  url.hash = "cases";
  copyLink(url, byId("share-status"));
});

function exportCases(format) {
  const rows = matchingRecords().map((item) => {
    const url = new URL(location.pathname, location.origin);
    url.hash = new URLSearchParams({ case: item.id }).toString();
    return {
      id: item.id, customer: item.customer, site: item.site, country: item.country,
      industry: industries.find((row) => row.id === item.industry)?.name,
      segment: item.segmentGroup, taskGroup: item.taskGroup, task: item.task, form: item.form,
      vendor: item.vendor, deliveryRoles: item.deliveryRoles.map((role) => taxonomy.deliveryRoleLabels[role]),
      stage: stageNames[item.stage], dates: item.dates, years: item.years, acceptance: item.acceptance || null,
      evidence: item.evidence, operation: item.operation, technology: item.technology, outcome: item.outcome,
      metrics: item.metrics, relatedSites: item.relatedSites, relatedCaseIds: item.relatedCaseIds, caseUrl: url.href
    };
  });
  if (!rows.length) {
    byId("share-status").textContent = "当前筛选暂无可导出的案例";
    return;
  }
  let data;
  if (format === "csv") {
    const cell = (value) => {
      const plain = typeof value === "object" && value !== null ? JSON.stringify(value) : String(value ?? "");
      const safe = /^[\s]*[=+@-]|^[\r\n\t]/.test(plain) ? "'" + plain : plain;
      return '"' + safe.replaceAll('"', '""') + '"';
    };
    data = "\uFEFF" + [Object.keys(rows[0]), ...rows.map((row) => Object.values(row))]
      .map((row) => row.map(cell).join(",")).join("\r\n");
  } else {
    data = JSON.stringify({ filter: Object.fromEntries(new URLSearchParams(location.search)), rows }, null, 2);
  }
  const blob = new Blob([data], { type: format === "csv" ? "text/csv;charset=utf-8" : "application/json;charset=utf-8" });
  const blobUrl = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement("a"), { href: blobUrl, download: "embodied-deployment-cases." + format });
  link.click();
  setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
  byId("share-status").textContent = "已导出 " + rows.length + " 条案例";
}

byId("export-csv").addEventListener("click", () => exportCases("csv"));
byId("export-json").addEventListener("click", () => exportCases("json"));

const dialog = byId("case-dialog");
let dialogOpener;
let returnHash = "";

function renderEvidenceSources(sources) {
  return sources.map((source) => {
    const scope = (source.claims || []).map((claim) => evidence.claimLabels[claim]).filter(Boolean);
    const badges = [source.publisher, evidence.sourceTypeLabels?.[source.type], evidence.partyLabels?.[source.party],
      source.independent === true ? "独立来源" : ""].filter(Boolean);
    const checked = source.checkedOn || source.lastChecked;
    const linkStatus = source.httpStatus === 200 ? " · 可访问" : source.httpStatus !== undefined ? " · 需在浏览器确认" : "";
    return '<li>' + sourceLink(source.url, source.label)
      + (badges.length ? '<small>' + badges.map(encode).join(" · ") + '</small>' : "")
      + (scope.length ? '<small>' + (source.reviewed ? "已核对" : "引用用途") + ' · ' + scope.map(encode).join("、") + '</small>' : "")
      + (checked ? '<small>链接核验 ' + encode(checked + linkStatus) + '</small>' : "") + '</li>';
  }).join("");
}

function openCase(item, opener) {
  dialogOpener = opener;
  const terms = allTransactions.filter((contract) => contract.sites.includes(item.id));
  const sources = renderEvidenceSources(item.evidence.sources);
  const locations = item.relatedSites.map(({ site, note, source }) => '<li><strong>' + encode(site) + '</strong>'
    + (note ? ' · ' + encode(note) : '') + ' ' + sourceLink(source.url, source.label) + '</li>').join("");
  const dateFields = item.dates.map(({ label, value }) => field(label, value)).join("");
  const metrics = item.metrics.map(({ label, value, scope, source }) => '<li><strong>' + encode(label) + ' · ' + encode(value)
    + '</strong>' + (scope ? '<small>' + encode(scope) + '</small>' : "")
    + (source ? '<small>' + sourceLink(source.url, source.label) + '</small>' : "") + '</li>').join("");
  const vendorLinks = item.vendorLinks.map(({ href, name }) => {
    if (!/^(?:\.\.\/){2}entities\//.test(href)) return "";
    return '<a href="' + encode(href) + '">' + encode(name) + '</a>';
  }).filter(Boolean);
  const acceptance = item.acceptance;
  const relatedCases = item.relatedCaseIds.map((id) => {
    const target = recordById.get(id);
    if (!target) return "";
    return '<button type="button" class="record-ref" data-case="' + encode(id) + '">'
      + encode(target.customer + " · " + target.site) + '</button>';
  }).join("");
  byId("dialog-content").innerHTML = '<div class="case-detail' + (item.image ? ' has-photo' : '') + '">'
    + (item.image ? photo(item) : "") + '<div class="detail-copy"><span class="eyebrow">'
    + encode(item.customer) + ' · ' + encode(item.country) + ' · ' + item.siteType + '</span>'
    + '<h2 id="dialog-title">' + encode(item.title || item.task) + '</h2><div class="case-badges">' + stage(item) + evidenceBadge(item) + '</div>'
    + '<div class="case-actions"><button type="button" id="copy-case" class="text-button">复制案例链接</button><span id="case-share-status" role="status"></span></div>'
    + '<dl class="deal-fields">' + field("具体地点", item.site) + field("标准工序", item.segmentGroup + " × " + item.taskGroup)
    + field("机器人形态", item.form) + field("厂商", item.vendor)
    + field("交付角色", item.deliveryRoles.map((role) => taxonomy.deliveryRoleLabels[role]).join("、"))
    + (item.role ? field("交付分工", item.role === "SI" ? "系统集成商" : item.role) : "")
    + field("现场任务", item.operation) + '</dl>'
    + '<h3>工况与差异</h3><p>' + encode(item.differentiation || item.operation) + '</p>'
    + '<h3>感知与动作</h3><p>' + encode(item.technology)
    + '</p><h3>部署与结果</h3><p>' + encode(item.outcome) + '</p><dl class="deal-fields">'
    + dateFields + field("技术路线", qualification.routes[item.route])
    + (acceptance ? field(acceptance.label, acceptance.value) : "") + '</dl>'
    + (acceptance?.source ? '<p>' + sourceLink(acceptance.source.url, acceptance.source.label) + '</p>' : "")
    + '<h3>量化结果</h3>' + (metrics ? '<ul class="source-list">' + metrics + '</ul>' : '<p>尚无可单列的公开量化结果。</p>')
    + '<p class="muted">实际班次、人工接管、成功率及测试范围按来源披露。</p>'
    + '<h3>商业与付款</h3>' + (terms.length ? terms.map((deal) => transactionFields(deal) + transactionSource(deal)).join("") : transactionFields({}))
    + (item.demo ? '<div class="case-actions detail-demo">' + sourceLink(item.demo, item.demoLabel || "查看演示", "button") + '</div>' : "")
    + (locations ? '<h3>其他已核实地点</h3><ul>' + locations + '</ul>' : '')
    + (relatedCases ? '<h3>可对照的部署案例</h3><div class="record-refs">' + relatedCases + '</div>' : '')
    + (vendorLinks.length ? '<h3>厂商 Wiki</h3><p class="source-row">' + vendorLinks.join(" · ") + '</p>' : '')
    + '<h3>可复核来源</h3>' + (item.grade ? '<p>' + encode(item.grade) + '</p>' : '')
    + (item.evidence.basis ? '<p>' + encode(item.evidence.basis) + '</p>' : '') + '<ul class="source-list">' + sources + '</ul></div></div>';
  if (!dialog.open) dialog.showModal();
  dialog.querySelector(".dialog-scroll").scrollTop = 0;
  byId("copy-case").addEventListener("click", () => {
    const url = new URL(location.href);
    url.search = "";
    url.hash = new URLSearchParams({ case: item.id }).toString();
    copyLink(url, byId("case-share-status"));
  });
}

function openCaseFromHash() {
  const id = new URLSearchParams(location.hash.slice(1)).get("case");
  if (recordById.has(id)) openCase(recordById.get(id));
  else if (dialog.open) dialog.close();
}

document.addEventListener("click", (event) => {
  const opener = event.target.closest("[data-case]");
  if (opener && recordById.has(opener.dataset.case)) {
    if (!dialog.open) returnHash = location.hash;
    const url = new URL(location.href);
    url.hash = new URLSearchParams({ case: opener.dataset.case }).toString();
    history.replaceState(history.state, "", url);
    openCase(recordById.get(opener.dataset.case), opener);
  }
  if (event.target.closest("[data-clear-scope]")) {
    Object.assign(map, { group: "", family: "", segment: "", task: "" });
    refreshScenario();
    byId("search").focus({ preventScroll: true });
  }
});
byId("dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => {
  if (new URLSearchParams(location.hash.slice(1)).has("case")) {
    const url = new URL(location.href);
    url.hash = returnHash || "cases";
    history.replaceState(history.state, "", url);
  }
  dialogOpener?.focus({ preventScroll: true });
  returnHash = "";
});

for (const [key, label] of Object.entries(stageNames)) byId("case-stage").add(new Option(label, key));
for (const [key, label] of Object.entries(taxonomy.formLabels)) byId("case-form").add(new Option(label, key));
for (const key of evidenceOrder) byId("case-evidence").add(new Option(evidence.levels[key], key));
for (const [key, label] of Object.entries(taxonomy.deliveryRoleLabels)) byId("case-role").add(new Option(label, key));
for (const [key, label] of Object.entries(qualification.routes)) byId("case-route").add(new Option(label, key));
for (const type of siteTypes) byId("case-type").add(new Option(type, type));

renderOverview();
renderQualification();
restoreFilters();
openCaseFromHash();
window.addEventListener("hashchange", openCaseFromHash);
