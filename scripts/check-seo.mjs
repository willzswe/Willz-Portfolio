import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { siteUrl } from "../src/seo.mjs";

const read = file => readFileSync("public/" + file, "utf8");
const sitemap = read("sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const pages = readdirSync("public", { recursive: true })
  .filter(file => file.endsWith("index.html"))
  .map(file => new URL(file.replaceAll("\\", "/").replace(/index\.html$/, ""), siteUrl).href);
assert.ok(read("robots.txt").includes(`Sitemap: ${siteUrl}sitemap.xml`), "Missing sitemap directive");
assert.deepEqual([...urls].sort(), pages.sort(), "Sitemap must list each public page exactly once");

const titles = new Set();
const descriptions = new Set();
const images = new Set([...sitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map(m => m[1]));
const reachable = new Set([siteUrl]);
// Follow real HTML links, including pages reached through a gallery or post listing.
for (const url of reachable) {
  const html = read(new URL(url).pathname.slice(1) + "index.html");
  const head = html.split("</head>")[0];
  const one = pattern => {
    const matches = [...head.matchAll(pattern)];
    assert.equal(matches.length, 1, `${url} expected exactly one ${pattern}`);
    return matches[0][1];
  };
  const meta = name => one(new RegExp(`<meta (?:property|name)="${name}" content="([^"]+)"`, "g"));
  const title = one(/<title>([^<]+)<\/title>/g);
  const description = meta("description");
  assert(!titles.has(title) && !descriptions.has(description), `Duplicate title or description on ${url}`);
  titles.add(title);
  descriptions.add(description);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, url);
  assert.equal(one(/<link rel="canonical" href="([^"]+)"/g), url);
  assert.doesNotMatch(meta("robots"), /noindex|nofollow/i);
  assert.equal(meta("og:url"), url);
  for (const prefix of ["og", "twitter"]) {
    assert.equal(meta(prefix + ":title"), title);
    assert.equal(meta(prefix + ":description"), description);
    assert(images.has(meta(prefix + ":image")), `Unlisted share image on ${url}`);
    assert(meta(prefix + ":image:alt").trim(), url);
  }
  const data = JSON.parse(one(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/g));
  const page = data["@graph"].find(node => node["@id"] === url + "#webpage");
  assert.equal(page.url, url);
  assert.equal(page.image, meta("og:image"));
  if (url !== siteUrl) {
    const crumbs = page.breadcrumb.itemListElement;
    assert.equal(crumbs.at(-1).item, url);
    assert(crumbs.every(crumb => pages.includes(crumb.item)), `Broken breadcrumb on ${url}`);
  }
  if (meta("og:type") === "article") {
    assert.equal(page.mainEntity["@type"], "BlogPosting");
    assert(html.includes(`<time datetime="${page.mainEntity.datePublished}">`), url);
  }
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const link = new URL(href, url);
    if (link.origin !== new URL(siteUrl).origin || !link.pathname.endsWith("/")) continue;
    reachable.add(link.origin + link.pathname);
  }
}
assert.deepEqual([...reachable].sort(), pages, "Some pages cannot be reached from the homepage");
for (const image of images) {
  assert(image.startsWith(siteUrl) && existsSync("public/" + image.slice(siteUrl.length)), image);
}
console.log(`SEO checks passed for ${pages.length} pages and ${images.size} images.`);
