"""Summarise Scotland's domestic Energy Performance Certificates (EPCs) by council area.

The Scottish Government publishes every current domestic EPC as a ~190 MB 7-Zip archive on
data.gov.scot. It includes addresses, which carry Royal Mail / OSG licence conditions, so the
archive is NOT committed. This script downloads it to a cache folder, reads only the non-address
fields under the Open Government Licence v3.0, and writes one row per council to
data/processed/epc_floor_area.csv. Nothing below council level is written.

Usage: python pipeline/epc_summary.py [--archive PATH]   (needs: pip install py7zr)
"""
import argparse, collections, csv, datetime, hashlib, pathlib, statistics, sys, tempfile, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
CACHE = ROOT / "data" / "cache"
OUT = ROOT / "data" / "processed" / "epc_floor_area.csv"
PAGE = "https://data.gov.scot/dataset/domestic_energy_performance_certificates___dataset_to_q1_2026"
URL = PAGE + "/resource/5ebad3f5-c40e-4f80-b508-2c69712f0d25/download"
KIND = {"House": "house", "Bungalow": "house", "Flat": "flat", "Maisonette": "flat"}  # park homes left out
FIELDS = ["BUILDING_REFERENCE_NUMBER", "LODGEMENT_DATE", "TOTAL_FLOOR_AREA", "LOCAL_AUTHORITY_LABEL", "PROPERTY_TYPE", "CONSTRUCTION_AGE_BAND"]
MIN_M2, MAX_M2 = 15, 1000  # the publisher warns of uncleaned extreme values


def download(dest):
    req = urllib.request.Request(URL, headers={"User-Agent": "lvt-scotland-pipeline/0.1"})
    with urllib.request.urlopen(req, timeout=600) as r, open(dest, "wb") as f:
        while chunk := r.read(1 << 20):
            f.write(chunk)


def main():
    import py7zr

    ap = argparse.ArgumentParser()
    ap.add_argument("--archive", type=pathlib.Path, help="use an already downloaded archive")
    args = ap.parse_args()
    archive = args.archive or CACHE / "domestic_epc.7z"
    if not archive.exists():
        CACHE.mkdir(parents=True, exist_ok=True)
        print(f"downloading {URL}")
        download(archive)
    sha = hashlib.sha256(archive.read_bytes()).hexdigest()

    latest, stats = {}, collections.Counter()
    with tempfile.TemporaryDirectory() as tmp, py7zr.SevenZipFile(archive) as z:
        names = sorted(n for n in z.getnames() if n.lower().endswith(".csv"))
        z.extract(path=tmp, targets=names)
        for name in names:
            with open(pathlib.Path(tmp) / name, encoding="latin-1", newline="") as f:
                r = csv.reader(f)
                h = [x.replace("﻿", "").replace("ï»¿", "").strip() for x in next(r)]
                next(r)  # second header row holds long descriptions
                ix = [h.index(k) for k in FIELDS]
                for row in r:
                    stats["certificates"] += 1
                    if len(row) < len(h) or not row[ix[0]].strip():
                        stats["unusable"] += 1
                        continue
                    key, date, *rest = (row[i].strip() for i in ix)
                    if key not in latest or date >= latest[key][0]:
                        latest[key] = (date, *rest)

    areas = collections.defaultdict(lambda: {"house": [], "flat": []})
    for date, fa, la, pt, age in latest.values():
        if not la:
            stats["no_council"] += 1
            continue
        try:
            fa = float(fa)
        except ValueError:
            stats["no_floor_area"] += 1
            continue
        if not MIN_M2 <= fa <= MAX_M2:
            stats["out_of_range"] += 1
            continue
        if pt not in KIND:
            stats["other_type"] += 1
            continue
        areas[la][KIND[pt]].append(fa)

    rows = []
    for la, a in sorted(areas.items()):
        n = len(a["house"]) + len(a["flat"])
        if n < 1000:  # stray codes, not council names
            stats["stray_label"] += n
            continue
        med = lambda v: statistics.median(v) if v else ""
        rows.append([la, n, len(a["house"]), len(a["flat"]),
                     round(statistics.fmean(a["house"]), 1), round(statistics.fmean(a["flat"]), 1),
                     med(a["house"]), med(a["flat"]), round(len(a["flat"]) / n, 3)])
    assert len(rows) == 32, len(rows)
    stats["used"] = sum(r[1] for r in rows)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    with open(OUT, "w", newline="") as f:
        f.write(f"# Domestic Energy Performance Certificates, Scottish Government (data.gov.scot), current certificates Q4 2016 to Q3 2026.\n")
        f.write(f"# Source: {PAGE} . Non-address fields used under the Open Government Licence v3.0. Council-level summary only.\n")
        f.write(f"# Retrieved {datetime.date.today().isoformat()}, archive sha256 {sha}. Built by pipeline/epc_summary.py.\n")
        f.write("# Latest certificate per building; floor areas outside 15-1000 m2 dropped; houses include bungalows, flats include maisonettes.\n")
        f.write("# " + ", ".join(f"{k} {v:,}" for k, v in sorted(stats.items())) + "\n")
        w = csv.writer(f)
        w.writerow(["council", "certificates", "houses", "flats", "house_mean_m2", "flat_mean_m2", "house_median_m2", "flat_median_m2", "flat_share_in_epc"])
        w.writerows(rows)
    print(f"wrote {OUT.relative_to(ROOT)}: " + ", ".join(f"{k} {v:,}" for k, v in sorted(stats.items())))


if __name__ == "__main__":
    sys.exit(main())
