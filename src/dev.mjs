import { createServer } from "node:http";
import { watch } from "node:fs";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { execFileSync } from "node:child_process";
import github from "../api/github.mjs";

function build() {
  execFileSync(process.execPath, [process.env.npm_execpath, "run", "build"], { stdio: "inherit" });
}

build();
let timer;
for (const path of ["src", "script.js", "github.js", "design.js", "playground.js", "style.css"]) {
  watch(path, () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      try { build(); } catch { console.error("Build failed. Waiting for edits."); }
    }, 120);
  });
}

const types = {
  ".txt": "text/plain; charset=utf-8", ".xml": "application/xml; charset=utf-8",
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".woff2": "font/woff2", ".webp": "image/webp", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".pdf": "application/pdf"
};
const port = Number(process.env.PORT || 5173);
const page = /^\/((projects|design|blog)\/([a-z0-9-]+\/)?)?index\.html$/;

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    let path = decodeURIComponent(url.pathname);
    if (path === "/api/github") return await github(req, res);
    if (page.test(path) || page.test(path + "/index.html")) {
      const canonical = page.test(path) ? path.replace(/index\.html$/, "") : path + "/";
      res.writeHead(308, { Location: canonical + url.search }).end();
      return;
    }
    if (path.endsWith("/")) path += "index.html";
    const crawlFile = /^\/(robots\.txt|sitemap\.xml)$/;
    const runtime = /^\/((script|github|design|playground)\.js|dist\/output\.css)$/;
    const asset = /^\/assets\/(images\/|fonts\/)?[\w -]+\.(webp|jpg|svg|woff2|pdf)$/;
    const artwork = /^\/assets\/images\/design\/[a-z-]+\/\d{2}(-sm)?\.webp$/;
    if (![page, crawlFile, runtime, asset, artwork].some(pattern => pattern.test(path))) {
      res.writeHead(404).end();
      return;
    }
    const content = await readFile("." + path);
    res.writeHead(200, { "Content-Type": types[extname(path)], "Cache-Control": "no-store" });
    res.end(content);
  } catch {
    res.writeHead(404).end();
  }
}).listen(port, "127.0.0.1", () => console.log(`Portfolio ready at http://127.0.0.1:${port}/`));
