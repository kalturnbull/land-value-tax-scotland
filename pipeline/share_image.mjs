// Draws site/share.png (1200x630 link preview) and site/apple-touch-icon.png from the site's own CSS,
// fonts and intro drawings, so they match the page. Run: node pipeline/share_image.mjs
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright"); // needs Playwright, as for prerender.mjs
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const SITE = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
const html = readFileSync(join(SITE, "index.html"), "utf8");
// the intro's two drawings with their titles, drawn large across the width
const panels = html.slice(html.indexOf('<div class="panels">'), html.indexOf('<div class="splitrows">'));

const share = `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><base href="file://${SITE}/">
<link rel="stylesheet" href="style.css"><style>
html,body{margin:0;width:1200px;height:630px;overflow:hidden;background:var(--bg)}
.card{box-sizing:border-box;width:1200px;height:630px;padding:56px 72px 44px;display:flex;flex-direction:column}
.card h1{font-size:62px;line-height:1.04;margin:0 0 16px;max-width:none;letter-spacing:-.02em}
.sub{font:400 26px/1.3 var(--font);color:var(--ink2);margin:0}
.sub b{color:var(--ink);font-weight:650}
.pics{flex:1;display:flex;align-items:flex-end}
.splitfig{width:100%}
.splitfig .panels{gap:56px}
.splitfig .ptitle{font-size:24px;margin:0 0 10px}
.splitfig .pnote{display:none}
.splitfig svg{display:block;width:100%;height:auto}
</style></head><body><div class="card">
<h1>What could a land value tax raise for Scotland?</h1>
<p class="sub">Open estimates for all 32 councils &middot; <b>landvaluetax.scot</b></p>
<div class="pics"><div class="splitfig">${panels}</div></div>
</div></body></html>`;

// home-screen icon: the favicon's house on its land, square and full-bleed (phones round the corners themselves)
const fav = readFileSync(join(SITE, "favicon.svg"), "utf8").replace('rx="4" ', "").replace('viewBox="0 0 32 32"', 'viewBox="1 2 30 30"');
const icon = `<!DOCTYPE html><html><head><style>html,body{margin:0;width:180px;height:180px;overflow:hidden}svg{display:block;width:180px;height:180px}</style></head><body>${fav}</body></html>`;

// pages load from file:// so the site's stylesheet, fonts and favicon can be read
const tmp = mkdtempSync(join(tmpdir(), "share-"));
const open = async (page, name, content) => { const f = join(tmp, name); writeFileSync(f, content); await page.goto(`file://${f}`, { waitUntil: "load" }); };
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await open(page, "share.html", share);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: join(SITE, "share.png") });
await page.setViewportSize({ width: 180, height: 180 });
await open(page, "icon.html", icon);
await page.screenshot({ path: join(SITE, "apple-touch-icon.png") });
await browser.close();
console.log("wrote site/share.png and site/apple-touch-icon.png");
