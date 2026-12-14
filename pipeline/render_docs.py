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
page = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>How it's calculated · Land Value Tax for Scotland</title>
<link rel="stylesheet" href="style.css">
</head>
<body id="top">
<nav class="topnav" aria-label="Site">
  <div class="wrap topnav-in">
    <a class="brand" href="index.html#top">Land value tax for Scotland</a>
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
</body>
</html>
"""
(ROOT / "site" / "methodology.html").write_text(page)
print("wrote site/methodology.html")
