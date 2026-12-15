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
// the two drawings from the intro figure, as on the page
const panels = html.slice(html.indexOf('<div class="panels">'), html.indexOf('<div class="splitrows">'));

const share = `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><base href="file://${SITE}/">
<link rel="stylesheet" href="style.css"><style>
html,body{margin:0;width:1200px;height:630px;overflow:hidden;background:var(--bg)}
.card{box-sizing:border-box;width:1200px;height:630px;padding:56px 72px 48px;display:grid;grid-template-columns:520px 1fr;gap:56px;align-items:center}
.kick{font:700 17px/1 var(--font);letter-spacing:.1em;text-transform:uppercase;color:var(--accent);margin:0 0 22px}
.card h1{font-size:62px;line-height:1.04;margin:0 0 24px;max-width:none}
.sub{font:400 23px/1.4 var(--font);color:var(--ink2);margin:0 0 30px}
.url{font:600 20px/1 var(--font);color:var(--ink);border-top:2px solid var(--ink);padding-top:16px;margin:0;display:inline-block}
.splitfig .panels{gap:28px}
.splitfig .ptitle{font-size:19px;margin:0 0 14px}
.splitfig .pnote{display:none}
.legend{display:flex;flex-direction:column;gap:12px;margin-top:30px;font:400 19px/1.3 var(--font);color:var(--ink2)}
.legend span{display:flex;gap:12px;align-items:center}.legend .chip{width:20px;height:20px;margin:0}
</style></head><body><div class="card">
<div><p class="kick">Land Value Tax for Scotland</p><h1>What could a land value tax raise for Scotland?</h1>
<p class="sub">Open estimates for all 32 councils, built from official data.</p><p class="url">landvaluetax.scot</p></div>
<div class="lvtfig splitfig">${panels}<div class="legend"><span><i class="chip landchip"></i>The land: taxed</span><span><i class="chip homechip"></i>What's built on it: not taxed</span></div></div>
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
