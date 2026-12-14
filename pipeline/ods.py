"""Minimal reader for .ods spreadsheets (no extra dependencies)."""
import zipfile, xml.etree.ElementTree as ET
NS = {"table": "urn:oasis:names:tc:opendocument:xmlns:table:1.0", "office": "urn:oasis:names:tc:opendocument:xmlns:office:1.0", "text": "urn:oasis:names:tc:opendocument:xmlns:text:1.0"}
T, O = "{%s}" % NS["table"], "{%s}" % NS["office"]

def _cell(c):
    vt = c.get(O + "value-type")
    if vt in ("float", "percentage", "currency"):
        return float(c.get(O + "value"))
    txt = "\n".join("".join(p.itertext()) for p in c.findall("text:p", NS))
    return txt if txt != "" else None

def read_ods(path):
    """Return {sheet name: list of rows (lists)}; trailing empty cells/rows trimmed."""
    root = ET.fromstring(zipfile.ZipFile(path).read("content.xml"))
    out = {}
    for t in root.iter(T + "table"):
        rows = []
        for r in t.iter(T + "table-row"):
            row = []
            for c in r:
                if c.tag not in (T + "table-cell", T + "covered-table-cell"):
                    continue
                n = min(int(c.get(T + "number-columns-repeated", "1")), 200)
                row.extend([_cell(c)] * n)
            while row and row[-1] is None:
                row.pop()
            rr = min(int(r.get(T + "number-rows-repeated", "1")), 1 if not row else 1000)
            rows.extend([row] * rr)
        while rows and not rows[-1]:
            rows.pop()
        out[t.get(T + "name")] = rows
    return out
