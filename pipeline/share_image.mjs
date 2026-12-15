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
// the intro's two drawings, joined into one landscape: location on the left, natural resources on the right
const svgs = [...html.slice(html.indexOf('<div class="panels">'), html.indexOf('<div class="splitrows">')).matchAll(/<svg[^>]*>([\s\S]*?)<\/svg>/g)].map((m) => m[1]);
// the right drawing's ground sits 10 units higher, so it is moved down to line up; rock runs under both
const land = `<svg viewBox="0 10 340 92" aria-hidden="true">
<rect class="rock" x="0" y="84" width="340" height="18"/><rect class="ground" x="0" y="76" width="340" height="8"/>
<g class="drawn">${svgs[0]}</g><g class="drawn" transform="translate(170 10)">${svgs[1]}</g></svg>`;

const share = `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><base href="file://${SITE}/">
<link rel="stylesheet" href="style.css"><style>
html,body{margin:0;width:1200px;height:630px;overflow:hidden;background:var(--bg)}
.card{box-sizing:border-box;width:1200px;height:630px;padding:52px 72px 0;display:flex;flex-direction:column}
.kick{font:700 22px/1 var(--font);letter-spacing:.1em;text-transform:uppercase;color:var(--accent);margin:0 0 18px}
.card h1{font-size:60px;line-height:1.04;margin:0 0 18px;max-width:none;letter-spacing:-.02em}
.sub{font:400 26px/1.3 var(--font);color:var(--ink2);margin:0}
.sub b{color:var(--ink);font-weight:650}
.land{flex:1;display:flex;align-items:flex-end;margin:0 -72px}
.land .drawn .ground,.land .drawn .rock{display:none}
.land svg{display:block;width:100%;height:auto;overflow:visible}
</style></head><body><div class="card">
<p class="kick">Land Value Tax for Scotland</p><h1>What could a land value tax raise for Scotland?</h1>
<p class="sub">Open estimates for all 32 councils &middot; <b>landvaluetax.scot</b></p>
<div class="land splitfig">${land}</div>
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
