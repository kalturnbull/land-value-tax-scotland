"""Render docs/methodology.md to site/methodology.html. Usage: python pipeline/render_docs.py"""
import pathlib
import markdown

ROOT = pathlib.Path(__file__).resolve().parent.parent
body = markdown.markdown((ROOT / "docs" / "methodology.md").read_text(), extensions=["tables", "toc"])
page = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>How we calculated this · Land Value Tax in Scotland</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="site-header"><div class="wrap"><p class="eyebrow"><a href="index.html">← Back to the map</a></p></div></header>
<main class="wrap"><article class="doc">
{body}
</article></main>
</body>
</html>
"""
(ROOT / "site" / "methodology.html").write_text(page)
print("wrote site/methodology.html")
