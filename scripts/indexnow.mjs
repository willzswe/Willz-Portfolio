import { readFileSync } from "node:fs";
import { siteUrl } from "../src/seo.mjs";

// Only notify search engines after changes have reached production.
const args = process.argv.slice(2);
const paths = args.filter(arg => arg !== "--submit");
if (!paths.length) {
  throw new Error("Specify changed paths, e.g. npm run indexnow -- / /blog/ [--submit]");
}
const sitemap = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]));
const site = new URL(siteUrl);
if (!pages.length || pages.some(page => page.origin !== site.origin)) {
  throw new Error("Expected the production portfolio sitemap.");
}
const all = paths.length === 1 && paths[0] === "--all";
const changed = all ? pages : pages.filter(page => paths.includes(page.pathname));
if (!all && changed.length !== new Set(paths).size) {
  throw new Error("Use exact paths from the sitemap, including trailing slashes.");
}
const urlList = changed.map(page => page.href);
console.log(`Selected ${urlList.length} portfolio URLs for IndexNow.`);
if (!args.includes("--submit")) {
  console.log(urlList.join("\n"), "\nPreview only. Pass --submit to notify IndexNow.");
} else {
  const key = readFileSync(new URL("../.indexnow-key", import.meta.url), "utf8").trim();
  if (!/^[a-f0-9]{32}$/.test(key)) throw new Error("Invalid local IndexNow key.");
  const keyLocation = new URL(key + ".txt", site).href;
  const get = url => fetch(url, { redirect: "error", signal: AbortSignal.timeout(15000) });
  const live = await get(new URL("sitemap.xml", site));
  if (!live.ok || (await live.text()).replaceAll("\r", "") !== sitemap.replaceAll("\r", "")) {
    throw new Error("The live sitemap does not match the local build. Check deployment first.");
  }
  const proof = await get(keyLocation);
  if (proof.status !== 200 || await proof.text() !== key) {
    throw new Error("The live IndexNow verification file is missing or incorrect.");
  }
  const result = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST", redirect: "error", signal: AbortSignal.timeout(20000),
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: site.host, key, keyLocation, urlList })
  });
  if (result.status === 202) console.log("IndexNow received the URLs. Key validation pending (202).");
  else if (result.status === 200) console.log("IndexNow received the URLs (200).");
  else throw new Error(`IndexNow returned HTTP ${result.status}. Check the submission before retrying.`);
}
