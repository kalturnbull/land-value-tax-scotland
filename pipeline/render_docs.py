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
