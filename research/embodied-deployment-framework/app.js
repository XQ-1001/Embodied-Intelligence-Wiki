const { industries, families, methods, playbook, criteria } = window.deploymentMethodology;
const cases = window.deploymentCases;
const stageNames = {
  live: "已上线",
  running: "持续或跨站运营",
  pilot: "生产试点已结束"
};
const regionNames = { cn: "中国大陆", overseas: "海外对标" };
const byId = (id) => document.getElementById(id);
const encode = (text) => String(text).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const inRegion = (item, region) => region === "all" || item.region === region;
const map = { region: "all", group: "G7", family: "A", segment: "", task: "" };

function renderMatrix() {
  const counts = new Map();
  for (const item of cases.filter((record) => inRegion(record, map.region))) {
    const key = item.industry + item.family;
    counts.set(key, (counts.get(key) || 0) + 1);
  }

  const headers = families.map((family) => `<th scope="col">${encode(family.name)}<span>${family.tasks.length} 项</span></th>`).join("");
  const rows = industries.map((industry) => {
    const cells = families.map((family) => {
      const count = counts.get(industry.id + family.id) || 0;
      const selected = industry.id === map.group && family.id === map.family;
      const label = `${industry.name} × ${family.name}，${count} 个站点样例`;
      return `<td><button type="button" data-group="${industry.id}" data-family="${family.id}" aria-label="${encode(label)}" aria-pressed="${selected}" class="${count ? "has-data" : ""}">${count || "·"}</button></td>`;
    }).join("");
    return `<tr><th scope="row">${encode(industry.name)}</th>${cells}</tr>`;
  }).join("");
  byId("matrix-table").innerHTML = `<thead><tr><th scope="col">行业 / 工序族</th>${headers}</tr></thead><tbody>${rows}</tbody>`;
}

function renderDrill() {
  const industry = industries.find((item) => item.id === map.group);
  const family = families.find((item) => item.id === map.family);
  const cellCases = cases.filter((item) =>
    item.industry === map.group && item.family === map.family && inRegion(item, map.region)
  );
  const tasks = [...new Set([...family.tasks, ...cellCases.map((item) => item.task)])];
  const options = (values, selected) => values.map((value) =>
    `<option value="${encode(value)}"${value === selected ? " selected" : ""}>${encode(value)}</option>`
  ).join("");
  const filtered = cellCases.filter((item) =>
    (!map.segment || item.segment === map.segment) && (!map.task || item.task === map.task)
  );
  const siteLinks = filtered.map((item) =>
    `<button type="button" data-case="${item.id}"><span>${encode(item.customer)}</span><small>${encode(item.task)} ↗</small></button>`
  ).join("");
  byId("drill").innerHTML = `
    <p class="kicker">当前组合</p>
    <h3>${encode(industry.name)} × ${encode(family.name)}</h3>
    <div class="drill-controls">
      <label>二级行业<select id="drill-segment"><option value="">全部二级行业</option>${options(industry.segments, map.segment)}</select></label>
      <label>工序<select id="drill-task"><option value="">全部工序</option>${options(tasks, map.task)}</select></label>
    </div>
    <p class="map-label">站点样例 · ${filtered.length}</p>
    <div class="drill-cases">${siteLinks || '<p class="muted">当前组合待补样。可从终端客户、采购和集成商渠道找证据。</p>'}</div>
    <button class="text-button drill-entry" type="button" id="assess-selection">${map.segment && map.task ? "带入切入评估 ↗" : "选定二级行业和工序后评估"} </button>`;
}

byId("matrix-table").addEventListener("click", (event) => {
  const button = event.target.closest("[data-group]");
  if (!button) return;
  document.querySelector("#matrix-table [aria-pressed='true']").setAttribute("aria-pressed", "false");
  button.setAttribute("aria-pressed", "true");
  Object.assign(map, { group: button.dataset.group, family: button.dataset.family, segment: "", task: "" });
  renderDrill();
});

byId("region-control").addEventListener("click", (event) => {
  const button = event.target.closest("[data-region]");
  if (!button || button.dataset.region === map.region) return;
  map.region = button.dataset.region;
  map.task = "";
  setPressed(byId("region-control"), button);
  renderMatrix();
  renderDrill();
});

byId("drill").addEventListener("change", (event) => {
  const field = event.target.id === "drill-task" ? "task" : "segment";
  map[field] = event.target.value;
  renderDrill();
  byId(event.target.id).focus();
});

byId("drill").addEventListener("click", (event) => {
  if (!event.target.closest("#assess-selection")) return;
  if (!map.segment || !map.task) {
    byId(map.segment ? "drill-task" : "drill-segment").focus();
    return;
  }
  assess(map.segment, map.task);
});

function setPressed(group, button) {
  group.querySelector("[aria-pressed='true']")?.setAttribute("aria-pressed", "false");
  button.setAttribute("aria-pressed", "true");
}

function caseFigure(item, lazy = false) {
  return `<figure><img src="${encode(item.image)}" alt="${encode(item.imageAlt)}" ${lazy ? 'loading="lazy"' : ""}><figcaption>${encode(item.credit)}</figcaption></figure>`;
}

function externalLink(url, label, className = "") {
  return `<a class="${className}" href="${encode(url)}" target="_blank" rel="noopener noreferrer">${encode(label)} <span aria-hidden="true">↗</span></a>`;
}

function renderCases() {
  const query = byId("search").value.toLowerCase().trim();
  const region = byId("case-region").value;
  const stage = byId("case-stage").value;
  const results = cases.filter((item) => {
    const searchable = [item.title, item.customer, item.site, item.segment, item.task, item.vendor, item.form].join(" ").toLowerCase();
    return inRegion(item, region) && (stage === "all" || item.stage === stage) && searchable.includes(query);
  });

  byId("case-count").textContent = `${results.length} / ${cases.length} 个公开样例`;
  byId("case-grid").innerHTML = results.map((item) => `
    <article class="case-card">
      ${caseFigure(item, true)}
      <div class="case-copy">
        <span class="eyebrow">${encode(item.customer)} · ${regionNames[item.region]}</span>
        <h3>${encode(item.title)}</h3>
        <span class="stage stage-${item.stage}">${stageNames[item.stage]}</span>
        <p>${encode(item.summary)}</p>
        <div class="case-actions"><button type="button" class="button" data-case="${item.id}">查看案例</button>${externalLink(item.demo, item.demoLabel)}</div>
      </div>
    </article>`).join("") || '<p class="empty">没有符合当前筛选的案例。</p>';
}

for (const [key, name] of Object.entries(stageNames)) {
  byId("case-stage").add(new Option(name, key));
}
byId("search").addEventListener("input", renderCases);
byId("case-stage").addEventListener("change", renderCases);
byId("case-region").addEventListener("change", renderCases);
byId("clear-filters").addEventListener("click", () => {
  byId("search").value = "";
  byId("case-stage").value = "all";
  byId("case-region").value = "all";
  renderCases();
});

const dialog = byId("case-dialog");
let dialogCase;
let dialogOpener;

function field(label, value) {
  return `<div><dt>${label}</dt><dd>${encode(value)}</dd></div>`;
}

function openCase(id, opener) {
  const item = cases.find((record) => record.id === id);
  if (!item) return;
  dialogCase = item;
  dialogOpener = opener;
  const sources = item.sources.map((source) => `<li>${externalLink(source.url, source.label)}</li>`).join("");
  byId("dialog-content").innerHTML = `
    <div class="case-detail">
      ${caseFigure(item)}
      <div class="detail-copy">
        <span class="eyebrow">${encode(item.customer)} · ${regionNames[item.region]}</span>
        <h2 id="dialog-title">${encode(item.title)}</h2>
        <span class="stage stage-${item.stage}">${stageNames[item.stage]}</span>
        <dl class="deal-fields">
          ${field("客户现场", item.site)}
          ${field("二级行业与工序", `${item.segment} × ${item.task}`)}
          ${field("机器人形态", item.form)}
          ${field("厂商与交付角色", item.vendor)}
          ${field("现场动作", item.operation)}
        </dl>
        <h3>部署证据</h3><p>${encode(item.timing)}</p>
        <h3>商业模式与付款</h3>
        <dl class="deal-fields">
          ${field("客户购买的供给", item.offer)}
          ${field("计费单位", item.basis)}
          ${field("合同付款与实际到账", item.payment)}
          ${field("风险承担", item.risk)}
          ${field("下一项现场或合同证据", item.ask)}
        </dl>
        <div class="case-actions detail-demo">${externalLink(item.demo, item.demoLabel, "button")}<button type="button" class="text-button" id="assess-case">带入切入评估 ↗</button></div>
        <h3>来源</h3><ul>${sources}</ul>
      </div>
    </div>`;
  dialog.showModal();
  dialog.scrollTop = 0;
}

document.addEventListener("click", (event) => {
  const opener = event.target.closest("[data-case]");
  if (opener) openCase(opener.dataset.case, opener);
});

byId("dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
  if (event.target.closest("#assess-case")) {
    dialog.close();
    assess(dialogCase.segment, dialogCase.task);
  }
});
dialog.addEventListener("close", () => {
  if (document.activeElement !== byId("entry-title")) dialogOpener?.focus({ preventScroll: true });
});

function renderDeal(method) {
  byId("deal-content").innerHTML = `<h3>${encode(method.name)}</h3>
    <dl class="deal-fields">
      ${field("交易内容", method.offer)}
      ${field("计费单位", method.basis)}
      ${field("付款触发和账期", method.trigger)}
      ${field("风险承担", method.risk)}
      ${field("取证材料", method.verify)}
    </dl>`;
}

const dealMenu = byId("deal-menu");
dealMenu.innerHTML = methods.map((method, index) =>
  `<button type="button" data-method="${method.id}" aria-pressed="${index === 0}">${encode(method.name)}</button>`
).join("");
dealMenu.addEventListener("click", (event) => {
  const button = event.target.closest("[data-method]");
  if (!button) return;
  setPressed(dealMenu, button);
  renderDeal(methods.find((item) => item.id === button.dataset.method));
});

const paths = {
  tools: "验证跨站可复用的部署环节，如标定、接口、异常处理和远程运维。用部署工时、上线周期或停机时长证明价值，再确认预算由客户还是集成商承担。",
  raas: "优先核对可独立计量的合格任务、利用率和人工接管成本。以客户愿意购买的服务水平及结算周期测算单站贡献与垫资。"
};
const reviews = new Map();
let entryPath = "tools";
let focusScenario = "";

function reviewKey() {
  return JSON.stringify([focusScenario, entryPath]);
}
function currentReview() {
  const key = reviewKey();
  if (!reviews.has(key)) reviews.set(key, { checked: new Set(), note: "" });
  return reviews.get(key);
}

function assess(segment, task) {
  focusScenario = `${segment} × ${task}`;
  renderEntry();
  byId("entry-title").tabIndex = -1;
  byId("entry-title").focus({ preventScroll: true });
  byId("entry").scrollIntoView({ block: "start" });
}

function updateProgress() {
  byId("entry-progress").textContent = `${currentReview().checked.size} / ${criteria.length} 项已有证据`;
}

function renderEntry() {
  const review = currentReview();
  byId("entry-banner").innerHTML = `<strong>${encode(focusScenario || "切入假设")}</strong><p>${encode(paths[entryPath])}</p>`;
  byId("checklist").innerHTML = criteria.map((item, index) => `
    <label class="check-row">
      <input type="checkbox" value="${index}" ${review.checked.has(String(index)) ? "checked" : ""}>
      <span><strong>${encode(item.name)} · ${encode(item.question)}</strong><span>${encode(item.require)}</span></span>
    </label>`).join("");
  byId("next-evidence").value = review.note;
  updateProgress();
}

byId("entry-toggle").addEventListener("click", (event) => {
  const button = event.target.closest("[data-entry]");
  if (!button) return;
  entryPath = button.dataset.entry;
  setPressed(byId("entry-toggle"), button);
  renderEntry();
});

byId("checklist").addEventListener("change", ({ target }) => {
  const checked = currentReview().checked;
  if (target.checked) checked.add(target.value);
  else checked.delete(target.value);
  updateProgress();
});
byId("next-evidence").addEventListener("input", ({ target }) => { currentReview().note = target.value; });
byId("clear-entry").addEventListener("click", () => {
  reviews.delete(reviewKey());
  renderEntry();
});

byId("playbook").innerHTML = playbook.map((step, index) =>
  `<details ${index === 0 ? "open" : ""}><summary>${encode(step.name)}</summary><p>${encode(step.description)}</p></details>`
).join("");

renderMatrix();
renderDrill();
renderCases();
renderDeal(methods[0]);
renderEntry();
