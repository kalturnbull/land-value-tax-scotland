# Land Value Tax for Scotland

An open, interactive estimate of how much a Georgist land value tax could raise in each of Scotland's 32 council areas, built entirely from official open data.

**Status: beta.** Council-area level only. Estimates, not tax bills. See [the methodology](docs/methodology.md) before quoting any number.

Built by Kal Turnbull with help from [Claude Code](https://claude.com/claude-code).

Contributions are welcome: open an issue or a pull request. To report a security problem, see [SECURITY.md](SECURITY.md).

## What it shows

- The estimated annual rental value of land in each council area (homes, non-domestic property, farmland, other rural land, and vacant and derelict land in towns), with cautious, central and generous estimates.
- How much a land value tax would raise at a chosen share of land rent, with optional exemptions.
- How that compares with the council tax and non-domestic rates it could replace.
- A Scotland-wide tax swap using GERS 2025-26: cut devolved taxes ("What Holyrood could do now") or every tax raised in Scotland ("Independent Scotland", which can also close part of the deficit) and see what share of land rent would replace them, with an optional, clearly flagged land rent uplift.

## How it works

```
pipeline/sources.json      official files used (URL, publisher, licence)
pipeline/fetch.py          downloads them into data/raw/ and records a SHA-256 manifest
pipeline/epc_summary.py    downloads the ~190 MB energy performance certificate archive (not committed: it
                           contains addresses) and writes council-level floor areas to data/processed/epc_floor_area.csv
data/raw/                  the downloaded files, committed so every build is reproducible
data/manual/               small tables transcribed by hand, each with its source (incl. GERS revenue)
pipeline/assumptions.json  every valuation assumption, with its evidence
pipeline/build.py          builds site/data/model.json and data/processed/councils.csv
pipeline/render_docs.py    turns docs/methodology.md into site/methodology.html
pipeline/prerender.mjs     writes the default figures, council table and sources into site/index.html,
                           so they can be read without JavaScript; also writes structured data and site/sitemap.xml
pipeline/share_image.mjs   draws site/share.png (link preview) and site/apple-touch-icon.png from the site's CSS and drawings
site/                      the static website (no framework, no tracking)
site/fonts/                Source Serif 4 and Public Sans (SIL Open Font License, licences alongside), served from the site itself
```

To rebuild locally:

```sh
pip install -r requirements.txt
python pipeline/fetch.py        # optional: refresh the official files
python pipeline/epc_summary.py  # optional: refresh EPC floor areas (needs py7zr; ~3 GB unpacked, temporary)
python pipeline/build.py
python pipeline/render_docs.py
node pipeline/prerender.mjs     # needs Playwright: npm i --no-save playwright && npx playwright install chromium
node pipeline/share_image.mjs   # optional: redraw the link preview image and home-screen icon
cd site && python -m http.server  # then open http://localhost:8000
```

Cloudflare (a Worker with static assets, configured in `wrangler.jsonc`) serves the committed `site/` folder as it is, with no build step, so run the steps above and commit the results whenever the data or code changes. The `Fetch source data` workflow can be run by hand to refresh `data/raw/`.

## Hosting and search

The site is set up for https://landvaluetax.scot. Each page names its canonical address there, `site/robots.txt` and `site/sitemap.xml` point search engines to it, and `site/_headers` keeps Cloudflare's `workers.dev` and `pages.dev` addresses out of search results and sets the security headers (a strict Content Security Policy: the site loads nothing from other websites, so keep any new script or style in the repo). After a week of HTTPS working on every address, raise `Strict-Transport-Security` to `max-age=31536000`. Settings made outside the repo:

- Redirect www.landvaluetax.scot to landvaluetax.scot (301, keeping the path), and always use HTTPS.
- Cloudflare Worker `landvaluetax-scot`, Settings > Build: production branch `main`, build command empty, deploy command `npx wrangler deploy`. Custom domains landvaluetax.scot and www.landvaluetax.scot under Settings > Domains & Routes.
- Add the domain to Google Search Console and Bing Webmaster Tools and submit the sitemap.

If you change the address, update `ORIGIN` in `pipeline/prerender.mjs`, the canonical and social tags at the top of `site/index.html` and `pipeline/render_docs.py`, and `site/robots.txt`.

## Principles

- Every number traces back to a published source or a stated assumption.
- Ranges, not false precision.
- No estimates below neighbourhood (data zone) level, and never for individual properties.
- Let the numbers speak. Outside the introduction, which is the author's own case for a land value tax, the site states what the model does and doesn't include rather than weighing in on debates it doesn't measure.

## Links and sources

- The list of sources at the end of `docs/methodology.md` is the only list of sources. Each entry has an anchor (`src-…`) and links to the original.
- In the methodology, a short citation such as "(Oates, 1969)" links to its entry, and a mention of another section links to that section.
- The home page links only into the methodology. Where a section needs a pointer to the method, it ends with a link whose text is the methodology heading, with class `mlink` (shown with a trailing arrow, and "(methodology)" for screen readers). Where a link inside a sentence already goes to that section, the trailing link is dropped. A named source such as GERS links to its entry in the sources list, and the footer links to the whole list. External links appear only in the methodology's sources list.
- `pipeline/sources.json` lists the files the pipeline downloads. It is not shown to readers.

## Licences

- **Code** (everything in `pipeline/`, and the HTML, CSS and JavaScript in `site/`): MIT, see [LICENSE](LICENSE).
- **Data** in `data/raw/`, `data/manual/` and `data/processed/`: Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Each file's publisher is listed in `pipeline/sources.json` or in the file's header.
- **Boundaries**: Source: Office for National Statistics licensed under the Open Government Licence v.3.0. Contains OS data © Crown copyright and database right 2024.
- **Fonts** in `site/fonts/`: SIL Open Font License 1.1, licences alongside.
- **Written content** (the introduction, explainers and methodology text): © Kal Turnbull.
- Farmland prices are cited from Strutt & Parker and the Scottish Land Commission, with links in the methodology's sources list.

## Security

See [SECURITY.md](SECURITY.md) to report a problem privately.
