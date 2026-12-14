"""Download the official source files listed in pipeline/sources.json into data/raw/.

Usage: python pipeline/fetch.py [--only ID ...]
Writes data/raw/manifest.json with the retrieval date and SHA-256 of each file,
so every published figure can be traced to an exact download.
"""
import argparse, datetime, hashlib, json, pathlib, sys, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
RAW = ROOT / "data" / "raw"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", nargs="*")
    args = ap.parse_args()
    sources = json.loads((ROOT / "pipeline" / "sources.json").read_text())["sources"]
    RAW.mkdir(parents=True, exist_ok=True)
    manifest_path = RAW / "manifest.json"
    manifest = json.loads(manifest_path.read_text()) if manifest_path.exists() else {}
    failed = []
    for s in sources:
        if args.only and s["id"] not in args.only:
            continue
        dest = RAW / s["file"]
        try:
            req = urllib.request.Request(s["url"], headers={"User-Agent": "lvt-scotland-pipeline/0.1"})
            with urllib.request.urlopen(req, timeout=120) as r:
                body = r.read()
            if len(body) < 500:
                raise ValueError(f"suspiciously small response ({len(body)} bytes)")
            dest.write_bytes(body)
            manifest[s["id"]] = {
                "file": s["file"],
                "url": s["url"],
                "retrieved": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
                "sha256": hashlib.sha256(body).hexdigest(),
                "bytes": len(body),
            }
            print(f"ok   {s['id']:35s} {len(body):>10,d} bytes")
        except Exception as e:  # noqa: BLE001
            failed.append(s["id"])
            print(f"FAIL {s['id']:35s} {e}", file=sys.stderr)
    manifest_path.write_text(json.dumps(manifest, indent=2, sort_keys=True) + "\n")
    if failed:
        print(f"{len(failed)} source(s) failed: {', '.join(failed)}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
