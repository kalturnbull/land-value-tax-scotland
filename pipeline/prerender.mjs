// Writes the home page's default figures into site/index.html, so that search engines, link previews
// and readers without JavaScript see the numbers, table and sources. The script still redraws them as normal.
// Also writes the structured data and sitemap dates. Run after build.py: node pipeline/prerender.mjs
// Needs Playwright with Chromium (npm i --no-save playwright && npx playwright install chromium).
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const SITE = fileURLToPath(new URL("../site/", import.meta.url));
const ORIGIN = "https://landvaluetax.scot";
// parts of the page that app.js fills in, in the order they appear
const IDS = ["stats", "detail", "tablesummary", "tbl", "viewnote", "swapresult", "swapbars", "spendstats", "spendbars", "sources"];
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };

const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
  try {
    const body = await readFile(join(SITE, path.endsWith("/") ? path + "index.html" : path));
    res.writeHead(200, { "content-type": TYPES[extname(path)] || "application/octet-stream" }).end(body);
  } catch { res.writeHead(404).end(); }
}).listen(0);
const port = server.address().port;

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, locale: "en-GB" });
await page.goto(`http://localhost:${port}/index.html`);
await page.waitForFunction(() => document.querySelector("#tbl tbody tr") && document.querySelector("#sources h2"));
const parts = await page.evaluate((ids) => Object.fromEntries(ids.map((id) => [id, document.getElementById(id).innerHTML])), IDS);
await browser.close();
server.close();

const model = JSON.parse(await readFile(join(SITE, "data/model.json"), "utf8"));
const built = model.generated.slice(0, 10);

let html = await readFile(join(SITE, "index.html"), "utf8");
for (const id of IDS) {
  const re = new RegExp(`(<!-- prerender:${id} -->)[\\s\\S]*?(<!-- /prerender:${id} -->)`);
  if (!re.test(html)) throw new Error(`marker for #${id} missing from index.html`);
  html = html.replace(re, (_, a, b) => a + parts[id] + b);
}

const description = "Estimated yearly land rent and land value for each of Scotland's 32 council areas, split into homes, non-domestic property, farmland, other rural land, and vacant and derelict land, with cautious, central and generous estimates, and the council tax and business rates collected in each. Built from official open data.";
const jsonld = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: "Land Value Tax for Scotland", inLanguage: "en-GB" },
    {
      "@type": "Dataset",
      name: "Land value tax estimates for Scotland's council areas",
      description,
      url: `${ORIGIN}/`,
      creator: { "@type": "Person", name: "Kal Turnbull", url: "https://linktr.ee/kalturnbull" },
      license: "https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/",
      isAccessibleForFree: true,
      inLanguage: "en-GB",
      spatialCoverage: { "@type": "Place", name: "Scotland" },
      dateModified: built,
      keywords: ["land value tax", "LVT", "Georgism", "Scotland", "council tax", "business rates", "land value"],
      isBasedOn: [...new Set([...model.sources.map((s) => s.page), model.gers.source])],
      measurementTechnique: `${ORIGIN}/methodology`,
      distribution: [{ "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `${ORIGIN}/data/model.json` }],
      isPartOf: { "@id": `${ORIGIN}/#website` },
    },
  ],
};
// "<" is escaped so no text in the data can close the script tag
html = html.replace(/(<script type="application\/ld\+json" id="jsonld">)[\s\S]*?(<\/script>)/, (_, a, b) => a + JSON.stringify(jsonld).replace(/</g, "\\u003c") + b);
await writeFile(join(SITE, "index.html"), html);

const urls = [`${ORIGIN}/`, `${ORIGIN}/methodology`];
await writeFile(join(SITE, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${built}</lastmod></url>`).join("\n")}
</urlset>
`);
console.log(`wrote site/index.html (${IDS.length} parts) and site/sitemap.xml`);
