import { spawn } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";

const catalog = new URL("../research/embodied-deployment-framework/catalog.js", import.meta.url);
const context = vm.createContext({ window: {} });
vm.runInContext(readFileSync(catalog, "utf8"), context);

const args = process.argv.slice(2);
const write = args.includes("--record");
const selected = new Set(args.filter((arg) => arg !== "--record"));
if (write && selected.size) throw new Error("--record requires a complete check.");
const urls = new Map();
function collect(value, inheritedId = "") {
  if (!value || typeof value !== "object") return;
  const id = typeof value.id === "string" ? value.id : inheritedId;
  for (const [key, entry] of Object.entries(value)) {
    if (["url", "demo"].includes(key) && typeof entry === "string" && /^https?:\/\//i.test(entry)) {
      if (selected.size && !selected.has(id)) continue;
      if (!urls.has(entry)) urls.set(entry, new Set());
      if (id) urls.get(entry).add(id);
    } else {
      collect(entry, id);
    }
  }
}
collect(context.window);

function request(url, timeout) {
  return new Promise((resolve) => {
    const child = spawn("curl", [
      "--silent", "--location", "--max-redirs", "6", "--proto", "=https,http",
      "--proto-redir", "=https,http", "--connect-timeout", "6", "--max-time", String(timeout),
      "--output", "/dev/null", "--user-agent", "Mozilla/5.0", "--write-out", "%{http_code}",
      "--url", new URL(url).href
    ], { stdio: ["ignore", "pipe", "ignore"] });
    let output = "";
    child.stdout.on("data", (chunk) => { output += chunk; });
    child.on("error", () => resolve(0));
    child.on("close", () => resolve(Number(output) || 0));
  });
}

const pending = [...urls].entries();
const results = [];
const retryable = new Set([0, 408, 429, 500, 502, 503, 504]);
async function worker() {
  for (const [index, [url, ids]] of pending) {
    let status = await request(url, 12);
    if (retryable.has(status)) status = await request(url, 18);
    const reachability = status >= 200 && status < 300 ? "reachable"
      : [404, 410].includes(status) ? "not-found" : "manual-review";
    results.push({ index, url, ids: [...ids], status, reachability });
  }
}
await Promise.all(Array.from({ length: 10 }, worker));
const checkedAt = new Date().toISOString();
const links = results.sort((a, b) => a.index - b.index).map(({ index, ...result }) => result);
if (write) {
  const date = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Shanghai" }).format(new Date(checkedAt));
  const output = new URL("../research/embodied-deployment-framework/source-status.js", import.meta.url);
  const statuses = Object.fromEntries(links.map(({ url, status }) => [url, status]));
  writeFileSync(output, "window.deploymentSourceStatus = " + JSON.stringify({ date, statuses }) + ";\n");
}
console.log(JSON.stringify({ checkedAt, links }, null, 2));
