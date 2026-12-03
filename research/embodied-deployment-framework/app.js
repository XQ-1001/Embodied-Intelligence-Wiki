const { industries, families } = window.deploymentMethodology;
const qualification = window.deploymentQualification;
const stageNames = {
  live: "已投运", running: "已披露持续作业", accepted: "已验收",
  pilot: "现场试运行或验证", demonstration: "现场示范", ended: "项目期结束"
};
const regionNames = { all: "全球", cn: "中国", overseas: "海外合计" };
const siteTypes = ["实体站点", "独立线路", "运营区"];
const pageSize = 15;
const byId = (id) => document.getElementById(id);
const encode = (text) => String(text ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const formGroups = [
  ["human", "人形", /人形|Figure 0[23]|Digit/i],
  ["leg", "四足与足式", /四足|机器狗|机器犬|六足/],
  ["mobile", "轮式与履带式", /轮式|移动|履带|AMR|Robotaxi|接驳车|无人车|矿卡|牵引式/i],
  ["arm", "机械臂与工作站", /机械臂|操作臂|协作机器人|机械手|机器人臂|工作站/],
  ["air", "飞行", /无人机|飞行/],
  ["water", "水面与水下", /水面|水下|无人船/],
  ["wearable", "可穿戴与康复", /外骨骼|康复/]
];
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
const reviews = Object.assign({}, ...studies.map((study) => study.reviews));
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
const records = sourceRecords.map((item) => ({
  ...item,
  industry: industryFor(item),
  segment: item.segment === "医药" && item.family === "E" ? "医疗机构" : item.segment,
  siteType: item.siteType || "实体站点",
  relatedSites: item.relatedSites || []
}));
const recordById = new Map(records.map((item) => [item.id, item]));
const globalCells = new Set(records.map((item) => item.industry + item.family));
const cellStates = {
  searched: ["待证", "已检索，公开证据不足"],
  notApplicable: ["不适用", "按工序口径不适用"],
  regional: ["区内无", "该区域暂无入库案例"],
  pending: ["待复核", "仍待复核"]
};
const cellState = (key) => globalCells.has(key) ? "regional" : reviews[key]?.status || "pending";
const allTransactions = [
  ...window.deploymentValidatedTransactions,
  ...window.verifiedDeployments.transactions,
  ...records.filter((item) => item.commercial).map((item) => ({
    ...item.commercial, sites: [item.id], provider: item.vendor
  }))
];
const map = { region: "all", group: "", family: "", segment: "", task: "" };
let recordPage = 0;
const filterIds = ["case-country", "case-type", "case-stage", "case-form", "case-route"];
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

function inRegion(item) {
  return map.region === "all" || item.region === map.region;
}

function inScenario(item) {
  return (!map.group || item.industry === map.group)
    && (!map.family || item.family === map.family)
    && (!map.segment || item.segment === map.segment)
    && (!map.task || item.task === map.task);
}

function optionMarkup(values, selected) {
  return values.map((value) => '<option value="' + encode(value) + '"' + (value === selected ? " selected" : "") + '>' + encode(value) + '</option>').join("");
}

function renderOverview() {
  const local = records.filter((item) => item.region === "cn").length;
  const types = count(records, "siteType");
  const scenarios = new Set(records.map((item) => JSON.stringify([item.industry, item.segment, item.task])));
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
    ["行业 × 工序覆盖", globalCells.size + " / " + (industries.length * families.length) + " 个组合有案例", scenarios.size + " 个细分场景 · " + count(records, "task").size + " 种工序"]
  ];
  byId("study-stats").innerHTML = columns.map(([label, value, detail]) =>
    '<div><span class="kicker">' + label + '</span><strong>' + value + '</strong><small>' + detail + '</small></div>'
  ).join("");
  byId("overview-stages").textContent = [...count(records, "stage")]
    .map(([key, total]) => stageNames[key] + " " + total).join(" · ");
}

function renderQualification() {
  const types = qualification.rules.map(([name, description]) =>
    '<article><h3>' + encode(name) + '</h3><p>' + encode(description) + '</p></article>'
  ).join("");
  const rules = qualification.gates.map((rule) => '<li>' + encode(rule) + '</li>').join("");
  const sources = qualification.references.map(({ url, label }) => sourceLink(url, label)).join(" · ");
  byId("qualification-content").innerHTML = '<div class="findings-grid">' + types + '</div>'
    + '<div class="definition"><h3>取证与统计</h3><ul>' + rules + '</ul>'
    + '<p>按实际部署地点归属地区，海外为多个国家和地区的合计。数字反映本研究核实的公开案例。案例按实际任务和工况差异计数，实体地点数包含同类案例下的其他已核实地点。项目规模与设备台数在案例详情中披露。待证工序可从地图点开查看具体的证据缺口。</p>'
    + '<p>' + sources + '</p></div>';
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
  const segments = sortNames(cell.map((item) => item.segment));
  if (!segments.includes(map.segment)) map.segment = "";
  const segment = cell.filter((item) => !map.segment || item.segment === map.segment);
  const tasks = sortNames(segment.map((item) => item.task));
  if (!tasks.includes(map.task)) map.task = "";
  const hits = segment.filter((item) => !map.task || item.task === map.task);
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
    + optionMarkup(segments, map.segment) + '</select></label><label>实际工序<select id="drill-task"><option value="">全部</option>'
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
  const pattern = formGroups.find(([key]) => key === form)?.[2];
  const words = byId("search").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return records.filter((item) => {
    const searchable = [
      item.id, item.country, item.customer, item.site, item.segment, item.task, item.operation, item.form, item.vendor, item.role,
      ...vendorAliases.filter(([pattern]) => pattern.test(item.vendor)).map(([, names]) => names),
      ...(item.aliases || []), ...item.relatedSites.map((location) => location.site)
    ].join(" ").toLowerCase();
    const inCountry = country === "all" || country === item.country
      || item.relatedSites.some((location) => country === location.country);
    return inRegion(item) && inScenario(item) && inCountry
      && (type === "all" || type === item.siteType) && (state === "all" || state === item.stage)
      && (route === "all" || route === item.route) && (!pattern || pattern.test(item.form))
      && words.every((word) => searchable.includes(word));
  });
}

function photo(item) {
  return '<figure><img src="' + encode(item.image) + '" alt="' + encode(item.imageAlt || item.title || item.task)
    + '" loading="lazy"><figcaption>' + encode(item.credit) + '</figcaption></figure>';
}

function renderRecords() {
  selectionLine("case-scope");
  const results = matchingRecords();
  const illustrated = results.filter((item) => item.image);
  byId("case-count").textContent = results.length + " 条案例" + (illustrated.length ? " · " + illustrated.length + " 个图文" : "");
  byId("featured").hidden = !illustrated.length;
  byId("case-grid").innerHTML = illustrated.map((item) =>
    '<article class="case-card">' + photo(item) + '<div class="case-copy"><span class="eyebrow">'
    + encode(item.customer) + ' · ' + encode(item.task) + '</span><h3>' + encode(item.title || item.task)
    + '</h3>' + stage(item) + '<p>' + encode(item.technology) + '</p><div class="case-actions">'
    + '<button type="button" class="button" data-case="' + item.id + '">查看案例</button>'
    + sourceLink(item.demo, item.demoLabel || "查看演示") + '</div></div></article>'
  ).join("");
  const pages = Math.max(1, Math.ceil(results.length / pageSize));
  recordPage = Math.min(recordPage, pages - 1);
  const rows = results.slice(recordPage * pageSize, (recordPage + 1) * pageSize).map((item) =>
    '<tr><td><button type="button" data-case="' + item.id + '">' + encode(item.customer)
    + '</button><small>' + encode(item.site) + '</small><small>' + encode(item.country) + ' · ' + item.siteType + '</small>'
    + (item.relatedSites.length ? '<small>另有 ' + item.relatedSites.length + ' 个具名地点</small>' : '') + '</td>'
    + '<td>' + encode(item.task) + '<small>' + encode(item.segment) + '</small></td><td>' + encode(item.form)
    + '</td><td>' + encode(item.vendor) + '</td><td>' + stage(item) + '<small>' + qualification.routes[item.route] + '</small></td></tr>'
  ).join("");
  byId("records").innerHTML = '<thead><tr><th scope="col">客户与站点</th><th scope="col">工序</th><th scope="col">机器人形态</th>'
    + '<th scope="col">厂商</th><th scope="col">部署阶段</th></tr></thead><tbody>'
    + (rows || '<tr><td colspan="5">当前筛选暂无案例。</td></tr>') + '</tbody>';
  byId("record-pagination").innerHTML = pages > 1
    ? '<button type="button" class="button" data-page="-1"' + (recordPage === 0 ? " disabled" : "")
      + '>上一页</button><span>第 ' + (recordPage + 1) + ' / ' + pages + ' 页</span><button type="button" class="button" data-page="1"'
      + (recordPage === pages - 1 ? " disabled" : "") + '>下一页</button>' : "";
}

function transactionFields(terms) {
  const labels = {
    offer: "供给与商业模式", basis: "计费与结算单位", amount: "披露金额",
    payment: "付款条件", risk: "运维和风险承担", receipt: "实收披露"
  };
  const visible = Object.entries(labels).filter(([key]) => terms[key]);
  if (terms.offer && !terms.payment && !terms.amount) visible.push(["payment", "付款条件"]);
  return visible.length ? '<dl class="deal-fields">'
    + visible.map(([key, label]) => field(label, terms[key])).join("") + '</dl>' : '<p class="muted">未找到本案例的公开交易条款。</p>';
}

function renderTransactions() {
  selectionLine("deal-scope");
  const matchingIds = new Set(matchingRecords().map((item) => item.id));
  const groups = new Map();
  for (const deal of allTransactions) {
    const sites = deal.sites.filter((id) => matchingIds.has(id));
    if (!sites.length) continue;
    const provider = deal.provider || recordById.get(sites[0]).vendor;
    const key = JSON.stringify([provider, deal.offer, deal.basis, deal.payment, deal.amount, deal.asOf]);
    if (!groups.has(key)) groups.set(key, { ...deal, provider, sites: [] });
    groups.get(key).sites.push(...sites);
  }
  byId("transaction-results").innerHTML = [...groups.values()].map((deal) =>
    '<article class="transaction"><h3>' + encode(deal.provider) + '</h3>' + transactionFields(deal)
    + (deal.asOf ? '<p class="muted">披露时间 · ' + encode(deal.asOf) + '</p>' : "")
    + (deal.source ? '<p>' + sourceLink(deal.source.url, deal.source.label) + '</p>' : "")
    + '<details><summary>关联部署案例（' + deal.sites.length + '）</summary><div class="record-refs">'
    + deal.sites.map((id) => {
      const item = recordById.get(id);
      return '<button type="button" data-case="' + id + '" class="record-ref">' + encode(item.customer)
        + ' · ' + encode(item.site) + '</button>';
    }).join("") + '</div></details></article>'
  ).join("") || '<p class="empty">当前筛选暂无公开交易条款。案例详情仍可查阅现场与部署证据。</p>';
}

function refreshResults() {
  recordPage = 0;
  renderRecords();
  renderTransactions();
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
  refreshScenario();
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
  if (button) setRegion(button.dataset.region);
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
byId("case-region").addEventListener("change", (event) => setRegion(event.target.value));
byId("clear-filters").addEventListener("click", () => {
  byId("search").value = "";
  for (const id of filterIds) byId(id).value = "all";
  Object.assign(map, { group: "", family: "", segment: "", task: "" });
  setRegion("all");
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

const dialog = byId("case-dialog");
let dialogOpener;

function openCase(item, opener) {
  dialogOpener = opener;
  const terms = allTransactions.find((contract) => contract.sites.includes(item.id)) || {};
  const sources = item.sources.map((source) => '<li>' + sourceLink(source.url, source.label) + '</li>').join("");
  const locations = item.relatedSites.map(({ site, note, source }) => '<li><strong>' + encode(site) + '</strong>'
    + (note ? ' · ' + encode(note) : '') + ' ' + sourceLink(source.url, source.label) + '</li>').join("");
  byId("dialog-content").innerHTML = '<div class="case-detail' + (item.image ? ' has-photo' : '') + '">'
    + (item.image ? photo(item) : "") + '<div class="detail-copy"><span class="eyebrow">'
    + encode(item.customer) + ' · ' + encode(item.country) + ' · ' + item.siteType + '</span>'
    + '<h2 id="dialog-title">' + encode(item.title || item.task) + '</h2>' + stage(item)
    + '<dl class="deal-fields">' + field("具体地点", item.site) + field("细分行业与工序", item.segment + " × " + item.task)
    + field("机器人形态", item.form) + field("厂商与交付角色", [item.vendor, item.role].filter(Boolean).join(" · "))
    + field("现场任务", item.operation) + '</dl>'
    + '<h3>工况与差异</h3><p>' + encode(item.differentiation || item.operation) + '</p>'
    + '<h3>感知与动作</h3><p>' + encode(item.technology)
    + '</p><h3>部署与结果</h3><p>' + encode(item.outcome) + '</p><dl class="deal-fields">'
    + field("证据年份或期间", item.year) + field("技术路线", qualification.routes[item.route])
    + (item.grade ? field("证据说明", item.grade) : "") + '</dl><h3>商业与付款</h3>' + transactionFields(terms)
    + (terms.source ? '<p>' + sourceLink(terms.source.url, terms.source.label) + '</p>' : "")
    + (item.demo ? '<div class="case-actions detail-demo">' + sourceLink(item.demo, item.demoLabel || "查看演示", "button") + '</div>' : "")
    + (locations ? '<h3>其他已核实地点</h3><ul>' + locations + '</ul>' : '')
    + '<h3>可复核来源</h3><ul>' + sources + '</ul></div></div>';
  dialog.showModal();
  dialog.querySelector(".dialog-scroll").scrollTop = 0;
}

document.addEventListener("click", (event) => {
  const opener = event.target.closest("[data-case]");
  if (opener && recordById.has(opener.dataset.case)) openCase(recordById.get(opener.dataset.case), opener);
  if (event.target.closest("[data-clear-scope]")) {
    Object.assign(map, { group: "", family: "", segment: "", task: "" });
    refreshScenario();
    byId("search").focus({ preventScroll: true });
  }
});
byId("dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => dialogOpener?.focus({ preventScroll: true }));

for (const [key, label] of Object.entries(stageNames)) byId("case-stage").add(new Option(label, key));
for (const [key, label] of formGroups) byId("case-form").add(new Option(label, key));
for (const [key, label] of Object.entries(qualification.routes)) byId("case-route").add(new Option(label, key));
for (const type of siteTypes) byId("case-type").add(new Option(type, type));

renderOverview();
renderQualification();
setRegion("all");
