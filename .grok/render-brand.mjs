import { chromium } from "playwright";
import { pathToFileURL } from "node:url";

const browser = await chromium.launch({ args: ["--no-sandbox", "--disable-gpu"] });
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 2,
});
await page.goto(pathToFileURL("/workspace/.grok/og-card.html").href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const metrics = await page.evaluate(() => {
  const title = document.getElementById("title").getBoundingClientRect();
  const tag = document.getElementById("tag").getBoundingClientRect();
  const seal = document.querySelector(".seal").getBoundingClientRect();
  return {
    title: { x: title.x, y: title.y, w: title.width, h: title.height, text: document.getElementById("title").textContent },
    tag: { x: tag.x, y: tag.y, w: tag.width, h: tag.height, text: document.getElementById("tag").textContent },
    seal: { x: seal.x, y: seal.y, w: seal.width, h: seal.height },
    fonts: [...document.fonts].map((f) => `${f.family} ${f.status} ${f.weight}`),
  };
});
console.log(JSON.stringify(metrics, null, 2));
await page.screenshot({
  path: "/workspace/.grok/og-raw.png",
  type: "png",
  clip: { x: 0, y: 0, width: 1200, height: 630 },
});

const icon = await browser.newPage({
  viewport: { width: 256, height: 64 },
  deviceScaleFactor: 2,
});
await icon.setContent(`<!DOCTYPE html>
<html><head><style>
  html,body{margin:0;background:#888}
  .row{display:flex;gap:8px;align-items:center;padding:8px;background:#c8c4bc}
  img{display:block;background:#fff}
</style></head>
<body><div class="row">
  <img width="16" height="16" src="${pathToFileURL("/workspace/.grok/favicon.svg").href}">
  <img width="32" height="32" src="${pathToFileURL("/workspace/.grok/favicon.svg").href}">
  <img width="64" height="64" src="${pathToFileURL("/workspace/.grok/favicon.svg").href}">
</div></body></html>`, { waitUntil: "networkidle" });
await icon.screenshot({ path: "/workspace/.grok/favicon-preview.png" });
await browser.close();
