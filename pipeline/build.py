"""Build council-area land value estimates for the website.

Reads the official files in data/raw/ (see pipeline/sources.json), the hand-transcribed
tables in data/manual/, the council-level EPC summary in data/processed/epc_floor_area.csv
(made by pipeline/epc_summary.py), and the assumptions in pipeline/assumptions.json. Writes:
  data/processed/councils.csv     one row per council, central estimates, for inspection
  site/data/model.json            everything the website needs (all three scenarios)

Usage: python pipeline/build.py
"""
import csv, datetime, json, math, pathlib, re

import openpyxl
from shapely.geometry import shape, mapping

from ods import read_ods

ROOT = pathlib.Path(__file__).resolve().parent.parent
RAW, MANUAL = ROOT / "data" / "raw", ROOT / "data" / "manual"
SCEN = ("low", "central", "high")


def norm(name):
    n = str(name).lower().replace("&", "and")
    n = re.sub(r"\(.*?\)|\*|\[.*?\]", "", n)
    n = re.sub(r"\s+", " ", n).strip()
    return {"edinburgh, city of": "city of edinburgh", "edinburgh city": "city of edinburgh", "eilean siar": "na h-eileanan siar"}.get(n, n)


def rows(path, sheet):
    wb = openpyxl.load_workbook(path, read_only=True, data_only=True)
    return [list(r) for r in wb[sheet].iter_rows(values_only=True)]


def read_manual(name, col, folder=MANUAL):
    out = {}
    with open(folder / name) as f:
        for r in csv.DictReader(line for line in f if not line.startswith("#")):
            out[norm(r["council"])] = float(r[col])
    return out


def header_index(table, first_cell):
    for i, r in enumerate(table):
        if r and r[0] is not None and str(r[0]).strip().startswith(first_cell):
            return i
    raise ValueError(f"header {first_cell!r} not found")


def main():
    A = json.loads((ROOT / "pipeline" / "assumptions.json").read_text())
    REG = {norm(k): v for k, v in json.loads((ROOT / "pipeline" / "regions.json").read_text()).items() if not k.startswith("_")}

    # --- boundaries define the 32 councils and their codes
    gj = json.loads((RAW / "council_boundaries.geojson").read_text())
    councils = {norm(f["properties"]["LAD24NM"]): {"code": f["properties"]["LAD24CD"], "name": f["properties"]["LAD24NM"], "geom": f["geometry"]} for f in gj["features"]}
    assert len(councils) == 32

    def put(key, values, label):
        missing = [c for c in councils if c not in values]
        if missing:
            raise ValueError(f"{label}: no value for {missing}")
        for c in councils:
            councils[c][key] = values[c]

    # --- dwellings (NRS household estimates 2025, Table 2)
    t = rows(RAW / "nrs_household_estimates_2025.xlsx", "Table2")
    h = header_index(t, "Area Name"); col = [str(x) for x in t[h]].index("2025")
    put("dwellings", {norm(r[0]): r[col] for r in t[h + 1:] if r[0] and r[2] == "Council area"}, "dwellings")

    # --- council tax: chargeable dwellings by band x band charges, scaled to net amount billed
    t = rows(RAW / "ctax_chargeable_dwellings_2025.xlsx", "Chargeable Dwellings 2025")
    charge_d = {norm(r[0]): r[1:9] for r in t if r[0] and isinstance(r[1], (int, float)) and norm(r[0]) in councils}
    t = rows(RAW / "ctax_by_band_2025_26.xlsx", "CT by Band, 2025-26")
    rates = {norm(r[0]): r[1:9] for r in t if r[0] and isinstance(r[1], (int, float)) and norm(r[0]) in councils}
    gross = {c: sum(n * p for n, p in zip(charge_d[c], rates[c])) for c in councils}
    t = rows(RAW / "ctax_collection_2025_26.xlsx", "Figure 1")
    billed_total = next(r[2] for r in t if r[1] == "2025-26") * 1000
    k = billed_total / sum(gross.values())
    put("council_tax", {c: g * k for c, g in gross.items()}, "council tax")
    put("band_d", {c: rates[c][3] for c in councils}, "band D")

    # --- non-domestic rates: contributable amount, latest outturn year (NDRI Table 2)
    t = rows(RAW / "ndr_income.xlsx", "Table 2")
    h = header_index(t, "Council area code")
    years = sorted({str(r[2]) for r in t[h + 1:] if r[2]})
    latest = years[-1]
    hdr = [str(x).replace("\n", " ") for x in t[h]]
    ci = next(i for i, x in enumerate(hdr) if x.startswith("Contributable amount"))
    put("ndr_income", {norm(r[1]): float(r[ci]) for r in t[h + 1:] if r[2] == latest and str(r[0]).startswith("S12")}, "NDR income")
    ndr_year = latest.split(" ")[0]

    # --- rateable value after the 2026 revaluation (Table 2.1)
    t = rows(RAW / "ndr_revaluation_2026.xlsx", "2.1")
    h = header_index(t, "Assessor area")
    hdr = [str(x).replace("\n", " ") for x in t[h]]
    ri = next(i for i, x in enumerate(hdr) if x.startswith("Total rateable value") and "after" in x)
    put("rateable_value", {norm(r[1]): r[ri] for r in t[h + 1:] if r[1] and r[1] != "All"}, "rateable value")
    put("nd_properties", {norm(r[1]): r[2] for r in t[h + 1:] if r[1] and r[1] != "All"}, "nd properties")

    # --- business rates with no market rent behind them (knock-on part 1 leaves these out)
    NM = A["knock_on"]["no_market_rent"]
    t = rows(RAW / "ndr_revaluation_2026_additional.xlsx", "B.1")
    h = header_index(t, "Council area")
    hdr = [str(x).replace("\n", " ").strip() for x in t[h]]
    bi = hdr.index("Total gross bill without transitional relief (before revaluation)")
    bill_all, bill_nm = {}, {}
    for r in t[h + 1:]:
        if not r[0] or norm(r[0]) not in councils:
            continue
        c = norm(r[0])
        if r[1] == "All" and r[2] == "All":
            bill_all[c] = float(r[bi])
        elif (r[1] in NM["property_classes"] and r[2] == "All") or (r[1] not in NM["property_classes"] and r[1] != "All" and r[2] in NM["core_descriptions"]):
            bill_nm[c] = bill_nm.get(c, 0.0) + float(r[bi] or 0)
    put("ndr_no_market_share", {c: bill_nm.get(c, 0.0) / bill_all[c] for c in bill_all}, "no-market-rent share of rates")
    t = rows(RAW / "ndr_revaluation_2026.xlsx", "3.5")
    h = header_index(t, "Assessor")
    hdr = [str(x).replace("\n", " ").strip() for x in t[h]]
    bi = hdr.index("Total gross bill without transitional relief (before revaluation)")
    util = {c: 0.0 for c in councils}
    for r in t[h + 1:]:
        if r[0] and r[0] != "Scotland" and r[1] == "All designated utilities":
            util[norm(NM["designated_utilities_collected_by"][r[0]])] += float(r[bi])
    put("ndr_utilities", util, "designated utilities' rates by collecting council")
    for d in councils.values():
        d["ndr_market"] = max(d["ndr_income"] - d["ndr_utilities"], 0.0) * (1 - d["ndr_no_market_share"])

    # --- housing tenure (Stock by tenure 2025): council-owned, housing association and private rented shares
    t = rows(RAW / "stock_by_tenure_2025.xlsx", "Tbl Stock by tenure by LA 2025")
    h = header_index(t, "Area")
    hdr = [str(x) for x in t[h]]
    ti = hdr.index("Total number of dwellings")
    li = next(i for i, x in enumerate(hdr) if x.startswith("Total Number of Dwellings which are from local authorities"))
    hi = next(i for i, x in enumerate(hdr) if x.startswith("Total Number of Dwellings which are from housing associations"))
    pi = next(i for i, x in enumerate(hdr) if x.startswith("Total number of dwellings which are Rented privately"))
    ten = {norm(r[0]): r for r in t[h + 1:] if r[0] and norm(r[0]) in councils}
    put("la_share", {c: float(r[li] or 0) / float(r[ti]) for c, r in ten.items()}, "council housing share")
    put("ha_share", {c: float(r[hi] or 0) / float(r[ti]) for c, r in ten.items()}, "housing association share")
    put("prs_share", {c: float(r[pi] or 0) / float(r[ti]) for c, r in ten.items()}, "private rented share")

    # --- manual tables
    put("avg_price", read_manual("house_prices.csv", "average_price"), "house prices")
    put("population", read_manual("population.csv", "population"), "population")
    put("area_ha", {c: v * 100 for c, v in read_manual("land_area.csv", "area_km2").items()}, "area")

    # --- floor area per home: EPC means by type, weighted by the whole-stock flat share (SHCS 2022-2024 Table 4)
    PROC = ROOT / "data" / "processed"
    put("epc_house_m2", read_manual("epc_floor_area.csv", "house_mean_m2", PROC), "EPC house floor area")
    put("epc_flat_m2", read_manual("epc_floor_area.csv", "flat_mean_m2", PROC), "EPC flat floor area")
    put("epc_certificates", read_manual("epc_floor_area.csv", "certificates", PROC), "EPC certificates")
    put("epc_flat_share", read_manual("epc_floor_area.csv", "flat_share_in_epc", PROC), "EPC flat share")
    t = read_ods(RAW / "shcs_la_tables_2022_2024.ods")["Table_4"]
    h = header_index(t, "Local Authority")
    put("flat_share", {norm(r[0]): float(str(r[1]).rstrip("%")) / 100 for r in t[h + 1:] if r and r[0] and norm(r[0]) in councils}, "SHCS flat share")
    for d in councils.values():
        d["floor_m2"] = d["flat_share"] * d["epc_flat_m2"] + (1 - d["flat_share"]) * d["epc_house_m2"]

    # --- vacant and derelict land in settlements (SVDLS 2025): urban vacant (Table 2) + derelict in settlements (Table 7)
    VD = A["vacant_derelict"]
    pa = {norm(k): norm(v) for k, v in VD["planning_authority_to_council"].items()}
    sv = read_ods(RAW / "svdls_2025_tables.ods")
    def by_council(table, col):
        t = sv[table]; h = header_index(t, "Planning Authority"); out = {c: 0.0 for c in councils}
        for r in t[h + 1:]:
            if r and r[0] and norm(r[0]) != "scotland":
                out[pa.get(norm(r[0]), norm(r[0]))] += float(r[col] or 0)
        assert len(out) == 32, sorted(set(out) - set(councils))
        return out
    t2 = sv["Table_2"][header_index(sv["Table_2"], "Planning Authority")]
    t7 = sv["Table_7"][header_index(sv["Table_7"], "Planning Authority")]
    assert t2[4].startswith("Urban Vacant Land") and "Area" in t2[4] and t7[1].startswith("In Settlements") and "Area" in t7[1], (t2, t7)
    put("urban_vacant_ha", by_council("Table_2", 4), "urban vacant land")
    put("derelict_settlement_ha", by_council("Table_7", 1), "derelict land in settlements")

    # --- agricultural land by census sub-region (JAC 2025 Table 16), shared out by rural area
    t = rows(RAW / "agri_census_2025.xlsx", "Table_16")
    h = header_index(t, "Land use by category")
    subregions = [re.sub(r"^(North West|North East|South East|South West)\s+|\s*\(Hectares\)$", "", str(x)) for x in t[h][1:15]]
    lookup = {str(r[0]).strip(): r[1:15] for r in t[h + 1:] if r[0]}
    def line(prefix):
        key = next(k for k in lookup if k.startswith(prefix))
        return dict(zip(subregions, [float(v) for v in lookup[key]]))
    ag = {
        "arable": {s: line("Total Crops, Fallow")[s] + line("Rotational Grass")[s] for s in subregions},
        "pasture": line("Permanent Grassland"),
        "rough": {s: line("Sole Right Grazing")[s] + line("Common Grazings")[s] for s in subregions},
        "other": line("Other Land (including Woodland)"),
    }
    settled = A["settled_land_ha_per_dwelling"]
    for c, d in councils.items():
        d["subregion"], d["price_region"] = REG[c]
        d["rural_ha"] = max(d["area_ha"] - d["dwellings"] * settled, 0.0)
    for s in subregions:
        members = [c for c in councils if councils[c]["subregion"] == s]
        assert members, s
        rural = sum(councils[c]["rural_ha"] for c in members)
        for c in members:
            share = councils[c]["rural_ha"] / rural
            for kind in ag:
                councils[c][f"ag_{kind}_ha"] = ag[kind][s] * share
    for c, d in councils.items():
        used = d["ag_arable_ha"] + d["ag_pasture_ha"] + d["ag_rough_ha"]
        d["other_rural_ha"] = max(d["rural_ha"] - used, d["ag_other_ha"])

    # --- valuation, three scenarios
    R, N, G, O = A["residential"], A["non_domestic"], A["agricultural"], A["other_rural"]
    cost = R["rebuild_cost_per_m2"]
    acre = G["acres_per_hectare"]
    for c, d in councils.items():
        d["scenarios"] = {}
        for i, s in enumerate(SCEN):
            fs = d["flat_share"]
            building = (R["floor_area"]["factor"][s] * (1 - R["depreciation"][s])
                        * (fs * d["epc_flat_m2"] * cost["flat"][s] + (1 - fs) * d["epc_house_m2"] * cost["house"][s]))
            land_per_home = max(d["avg_price"] - building, d["avg_price"] * R["min_land_share"][s])
            res_cap = land_per_home * d["dwellings"]
            res_rent = res_cap * R["rent_yield"][s]
            nd_rent = d["rateable_value"] * N["land_share_of_rent"][s]
            nd_cap = nd_rent / N["capital_yield"][s]
            reg = G["regions"][d["price_region"]]
            # quartiles show spread between farms, not uncertainty in the average: go part way towards them
            px = lambda q: q[1] + G["range_weight"] * (q[i] - q[1])
            ag_cap = (d["ag_arable_ha"] * px(reg["arable"]) * acre
                      + d["ag_pasture_ha"] * px(reg["pasture"]) * acre
                      + d["ag_rough_ha"] * G["rough_grazing_per_ha"][s])
            ag_rent = ag_cap * G["rent_yield"][s]
            or_cap = d["other_rural_ha"] * O["value_per_ha"][s]
            or_rent = or_cap * O["rent_yield"][s]
            vd_cap = (d["urban_vacant_ha"] + d["derelict_settlement_ha"]) * land_per_home * VD["homes_per_ha"] * VD["value_share"][s]
            vd_rent = vd_cap * R["rent_yield"][s]
            d["scenarios"][s] = {
                "land_per_home": round(land_per_home),
                "residential": [round(res_cap), round(res_rent)],
                "non_domestic": [round(nd_cap), round(nd_rent)],
                "agricultural": [round(ag_cap), round(ag_rent)],
                "other_rural": [round(or_cap), round(or_rent)],
                "vacant_derelict": [round(vd_cap), round(vd_rent)],
            }

    # --- geometry: simplify and project to SVG coordinates (simple equirectangular at 57N)
    kx = math.cos(math.radians(57.0))
    SHETLAND_SHIFT = (0.2, -1.95)  # lon, lat degrees: Shetland is drawn in an inset box
    def xy(x, y):
        return (x + 8.7) * kx * 100, (60.9 - y) * 100
    def proj(geom, shift=(0, 0)):
        from shapely.affinity import translate
        g = translate(shape(geom), *shift).simplify(0.004, preserve_topology=True)
        polys = [g] if g.geom_type == "Polygon" else list(g.geoms)
        out = []
        for p in polys:
            if p.area < 2e-5:
                continue
            ring = p.exterior.coords
            out.append("M" + "L".join("%.1f,%.1f" % xy(x, y) for x, y in ring) + "Z")
        return "".join(out)

    out = []
    for c in sorted(councils, key=lambda c: councils[c]["name"]):
        d = councils[c]
        out.append({
            "code": d["code"], "name": d["name"], "path": proj(d["geom"], SHETLAND_SHIFT if d["name"] == "Shetland Islands" else (0, 0)),
            "population": int(d["population"]), "dwellings": int(d["dwellings"]),
            "area_ha": round(d["area_ha"]), "avg_price": int(d["avg_price"]),
            "band_d": round(d["band_d"], 2),
            "council_tax": round(d["council_tax"]), "ndr_income": round(d["ndr_income"]), "ndr_market": round(d["ndr_market"]),
            "ndr_utilities": round(d["ndr_utilities"]), "ndr_no_market_share": round(d["ndr_no_market_share"], 4),
            "la_share": round(d["la_share"], 4), "ha_share": round(d["ha_share"], 4), "prs_share": round(d["prs_share"], 4),
            "rateable_value": round(d["rateable_value"]), "nd_properties": int(d["nd_properties"]),
            "ag_ha": {k: round(d[f"ag_{k}_ha"]) for k in ("arable", "pasture", "rough")},
            "other_rural_ha": round(d["other_rural_ha"]),
            "floor_m2": round(d["floor_m2"], 1), "flat_share": d["flat_share"], "epc_certificates": int(d["epc_certificates"]),
            "vacant_derelict_ha": round(d["urban_vacant_ha"] + d["derelict_settlement_ha"]),
            "price_region": d["price_region"],
            "scenarios": d["scenarios"],
        })
    # inset frame around the shifted Shetland shape (SVG units)
    minx, miny, maxx, maxy = shape(councils[norm("Shetland Islands")]["geom"]).bounds
    (x0, y0), (x1, y1) = xy(minx + SHETLAND_SHIFT[0], maxy + SHETLAND_SHIFT[1]), xy(maxx + SHETLAND_SHIFT[0], miny + SHETLAND_SHIFT[1])
    inset_box = {"x": round(x0 - 8, 1), "y": round(y0 - 8, 1), "w": round(x1 - x0 + 16, 1), "h": round(y1 - y0 + 16, 1)}
    with open(MANUAL / "gers_2025_26.csv") as f:
        gers = [{"id": r["id"], "label": r["label"], "amount": float(r["amount_m"]) * 1e6, "group": r["group"], "kind": r["kind"]}
                for r in csv.DictReader(line for line in f if not line.startswith("#"))]
    with open(MANUAL / "gers_spending_2025_26.csv") as f:
        spending = [{"function": r["function"], "devolved": float(r["devolved_m"]) * 1e6, "reserved": float(r["reserved_m"]) * 1e6}
                    for r in csv.DictReader(line for line in f if not line.startswith("#"))]
    manifest = json.loads((RAW / "manifest.json").read_text())
    model = {
        "generated": datetime.date.today().isoformat(),
        "council_tax_year": "2025-26", "council_tax_billed_total": round(billed_total),
        "ndr_year": ndr_year,
        "sources": json.loads((ROOT / "pipeline" / "sources.json").read_text())["sources"],
        "retrieved": {k: v["retrieved"] for k, v in manifest.items()},
        "epc": {"page": "https://data.gov.scot/dataset/domestic_energy_performance_certificates___dataset_to_q1_2026", "period": "Q4 2016 to Q3 2026",
                "certificates_used": int(sum(d["epc_certificates"] for d in councils.values()))},
        "assumptions": A,
        "councils": out,
        "inset": inset_box,
        "gers": {"year": "2025-26", "source": "https://www.gov.scot/publications/government-expenditure-revenue-scotland-2025-26/", "lines": gers, "spending": spending,
                 # GERS 2025-26 Table 5.1
                 "net_fiscal_balance_pct_gdp": -10.9, "uk_net_fiscal_balance_pct_gdp": -4.2},
    }
    (ROOT / "site" / "data").mkdir(parents=True, exist_ok=True)
    (ROOT / "site" / "data" / "model.json").write_text(json.dumps(model, separators=(",", ":")))

    (ROOT / "data" / "processed").mkdir(parents=True, exist_ok=True)
    with open(ROOT / "data" / "processed" / "councils.csv", "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["code", "council", "population", "dwellings", "area_ha", "avg_price", "council_tax_est", "ndr_income", "rateable_value_2026",
                    "floor_m2", "flat_share", "vacant_derelict_ha",
                    "land_per_home_central", "residential_land_value_central", "non_domestic_land_value_central", "agricultural_land_value_central", "other_rural_land_value_central", "vacant_derelict_land_value_central",
                    "annual_land_rent_low", "annual_land_rent_central", "annual_land_rent_high"])
        for o in out:
            sc = o["scenarios"]
            rent = {s: sum(v[1] for k, v in sc[s].items() if k != "land_per_home") for s in SCEN}
            cen = sc["central"]
            w.writerow([o["code"], o["name"], o["population"], o["dwellings"], o["area_ha"], o["avg_price"], o["council_tax"], o["ndr_income"], o["rateable_value"],
                        o["floor_m2"], o["flat_share"], o["vacant_derelict_ha"],
                        cen["land_per_home"], cen["residential"][0], cen["non_domestic"][0], cen["agricultural"][0], cen["other_rural"][0], cen["vacant_derelict"][0],
                        rent["low"], rent["central"], rent["high"]])

    # --- console summary
    dw = sum(o["dwellings"] for o in out)
    print(f"Floor area per home (dwelling-weighted) {sum(o['floor_m2'] * o['dwellings'] for o in out) / dw:.1f} m2; vacant and derelict land in settlements {sum(o['vacant_derelict_ha'] for o in out):,} ha")
    print(f"Council tax billed {billed_total/1e9:.2f}bn (scale factor {k:.3f}); NDR income {ndr_year}: {sum(o['ndr_income'] for o in out)/1e9:.2f}bn")
    print(f"Business rates with a market rent behind them {sum(o['ndr_market'] for o in out)/1e9:.2f}bn (utilities {sum(o['ndr_utilities'] for o in out)/1e9:.2f}bn left out); council homes {sum(o['la_share'] * o['dwellings'] for o in out) / dw:.1%}, housing association {sum(o['ha_share'] * o['dwellings'] for o in out) / dw:.1%}")
    for s in SCEN:
        tot = {k: sum(o["scenarios"][s][k][0] for o in out) for k in ("residential", "non_domestic", "agricultural", "other_rural", "vacant_derelict")}
        rent = {k: sum(o["scenarios"][s][k][1] for o in out) for k in tot}
        print(f"{s:8s} capital " + "  ".join(f"{k} £{v/1e9:,.0f}bn" for k, v in tot.items()) + f"  | annual rent £{sum(rent.values())/1e9:.1f}bn (" + ", ".join(f"{k} {v/1e9:.2f}" for k, v in rent.items()) + ")")


if __name__ == "__main__":
    main()
