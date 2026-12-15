"""Render docs/methodology.md to site/methodology.html. Usage: python pipeline/render_docs.py"""
import pathlib
import markdown

ROOT = pathlib.Path(__file__).resolve().parent.parent
md = markdown.Markdown(extensions=["tables", "toc"])
body = md.convert((ROOT / "docs" / "methodology.md").read_text())
# wide tables scroll sideways on small screens instead of squashing or overflowing
body = body.replace("<table>", '<div class="tablescroll"><table>').replace("</table>", "</table></div>")
# contents list of the main sections, inserted after the page title
items = "".join(f'<li><a href="#{c["id"]}">{c["name"]}</a></li>' for t in md.toc_tokens for c in t["children"])
contents = f'<details class="contents"><summary>Contents</summary><ol>{items}</ol></details>'
# fold the version history behind a toggle; it is a record, not something most readers need
vh_start = body.index("</h2>", body.index('<h2 id="version-history">')) + len("</h2>")
vh_end = body.index('<h2 id="sources">')
body = body[:vh_start] + '\n<details class="history"><summary>Show what changed in each version</summary>' + body[vh_start:vh_end] + "</details>\n" + body[vh_end:]
h1_end = body.index("</h1>") + len("</h1>")
body = body[:h1_end] + "\n" + contents + body[h1_end:]
DESCRIPTION = "How this site estimates the land value of Scotland's 32 council areas from official open data, what a land value tax could raise, and how far to trust it."
IMAGE_ALT = "What could a land value tax raise for Scotland? Drawings of a home near a station and a school, and a wind turbine on a windy hill, with the land marked as taxed and what's built on it as not taxed."
page = f"""<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>How the estimates are made · Land Value Tax for Scotland</title>
<meta name="description" content="{DESCRIPTION}">
<link rel="canonical" href="https://landvaluetax.scot/methodology">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Land Value Tax for Scotland">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="https://landvaluetax.scot/methodology">
<meta property="og:title" content="How the estimates are made · Land Value Tax for Scotland">
<meta property="og:description" content="{DESCRIPTION}">
<meta property="og:image" content="https://landvaluetax.scot/share.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{IMAGE_ALT}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="theme-color" content="#f4f1e9" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#141a1c" media="(prefers-color-scheme: dark)">
<link rel="preload" href="fonts/source-serif-4.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/public-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css">
</head>
<body id="top">
<nav class="topnav" aria-label="Site">
  <div class="wrap topnav-in">
    <a class="brand" href="index.html#top">Land Value Tax for Scotland</a>
    <button type="button" class="menubtn" aria-expanded="false" aria-controls="navlinks">Menu</button>
    <ul class="navlinks" id="navlinks">
      <li><a href="index.html#explore">Map</a></li>
      <li><a href="index.html#table">Councils</a></li>
      <li><a href="index.html#benefits">Benefits</a></li>
      <li><a href="index.html#swap">Tax swap</a></li>
      <li><a href="index.html#spending">Spending</a></li>
      <li><a href="index.html#passon">Who pays</a></li>
      <li><a href="index.html#caveats">Limitations</a></li>
      <li><a href="methodology.html" aria-current="page">Methodology</a></li>
    </ul>
    <a class="ghlink" href="https://github.com/kalturnbull/land-value-tax-scotland" target="_blank" rel="noopener" aria-label="Source code on GitHub (opens in a new tab)" title="Source code on GitHub"><svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/></svg></a>
  </div>
</nav>
<main class="wrap"><article class="doc">
{body}
</article></main>
<script src="nav.js"></script>
<script src="back.js"></script>
</body>
</html>
"""
(ROOT / "site" / "methodology.html").write_text(page)
print("wrote site/methodology.html")
