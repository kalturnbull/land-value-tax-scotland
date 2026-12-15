"use strict";
(async function () {
  const model = await (await fetch("data/model.json")).json();
  const C = model.councils;
  const A = model.assumptions;
  const $ = (id) => document.getElementById(id);
  const SCEN = ["low", "central", "high"];
  const SCEN_LABEL = { low: "Cautious", central: "Central", high: "Generous" };

  // ---------- formatting
  const money = (x, opts = {}) => {
    const s = x < 0 ? "−" : opts.sign && x > 0 ? "+" : "";
    const a = Math.abs(x);
    if (a >= 1e9) return `${s}£${(a / 1e9).toFixed(a >= 1e10 ? 1 : 2)}bn`;
    if (a >= 1e6) return `${s}£${(a / 1e6).toFixed(a >= 1e8 ? 0 : 1)}m`;
    return `${s}£${Math.round(a).toLocaleString("en-GB")}`;
  };
  const pct = (x) => `${Math.round(x * 100)}%`;
  const sharePct = (x) => (x > 1 ? "over 100%" : pct(x));
  // the site's standard link to a methodology section: the section's heading, styled with a trailing arrow (.mlink),
  // and "(methodology)" for screen readers
  const mlink = (anchor, text) => el("a", { class: "mlink", href: `methodology.html#${anchor}` }, text, el("span", { class: "vh" }, " (methodology)"));
  const more = (anchor, heading) => [" ", mlink(anchor, heading)];
  function el(tag, attrs = {}, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") e.className = v; else if (k === "style") e.style.cssText = v; else e.setAttribute(k, v);
    }
    for (const k of kids) e.append(k instanceof Node ? k : document.createTextNode(String(k)));
    return e;
  }

  // ---------- state
  const state = { share: 0.5, scenario: "central", allowance: 0, exemptRural: false, replaceCT: true, replaceNDR: true, metric: "net_pp", selected: null, sort: { key: "name", dir: 1 } };

  // ---------- the model
  const K = A.knock_on;
  // council tax and business rates use the councils' own figures, as the headline and map do, so the
  // tax swap's amounts match them; GERS's total is kept by booking the small difference as an accounting entry
  {
    const L = model.gers.lines, own = { council_tax: (c) => c.council_tax, ndr: (c) => c.ndr_income };
    let diff = 0;
    for (const [id, f] of Object.entries(own)) {
      const l = L.find((x) => x.id === id), v = model.councils.reduce((s, c) => s + f(c), 0);
      diff += l.amount - v; l.amount = v;
    }
    L.push({ id: "basis_difference", label: "Difference between GERS and council figures for council tax and business rates", amount: diff, group: "accounting", kind: "other" });
  }
  const GL = Object.fromEntries(model.gers.lines.map((l) => [l.id, l.amount]));
  // Scotland-wide land share of house prices and each council's share of land value, by scenario,
  // used to share out the taxes charged on land prices (LBTT, capital gains tax, inheritance tax)
  const LAND = Object.fromEntries(SCEN.map((sc) => {
    const lv = (c) => c.scenarios[sc].residential[0] + c.scenarios[sc].non_domestic[0];
    const total = C.reduce((a, c) => a + lv(c), 0);
    const share = C.reduce((a, c) => a + c.scenarios[sc].land_per_home * c.dwellings, 0) / C.reduce((a, c) => a + c.avg_price * c.dwellings, 0);
    return [sc, { weight: Object.fromEntries(C.map((c) => [c.code, lv(c) / total])), share }];
  }));
  // o: rct, rnd = share of council tax / business rates replaced (0 to 1); x = share of land rent collected;
  //    cut = share of other taxes already cut in the tax swap (by GERS line id), which then can't shrink further
  // where extra land rent from cuts to taxes on earnings lands: homes let at market rents or owner-occupied, by their land rent
  const EARN_W = Object.fromEntries(["low", "central", "high"].map((sc) => {
    const w = (c) => c.scenarios[sc].residential[1] * Math.max(1 - c.la_share - c.ha_share, 0);
    const total = C.reduce((a, c) => a + w(c), 0);
    return [sc, Object.fromEntries(C.map((c) => [c.code, w(c) / total]))];
  }));
  // o.earnCut: pounds of taxes on earnings (income tax, National Insurance) cut across Scotland in the tax swap
  function calc(c, scenario = state.scenario, o = {}) {
    const s = c.scenarios[scenario];
    const y = A.residential.rent_yield[scenario];
    const rct = o.rct ?? (state.replaceCT ? 1 : 0), rnd = o.rnd ?? (state.replaceNDR ? 1 : 0);
    const x = o.x ?? state.share, cut = o.cut || {};
    // council-owned homes are left out of the base (the public sector would be paying itself);
    // social rents are set by policy, so neither council nor housing association homes get the council tax uplift
    const priv = 1 - c.la_share, market = 1 - c.la_share - c.ha_share;
    // knock-on part 1: council tax and business rates are largely priced into today's land values and rents,
    // but only where rents are set in a market (business rates: not public services, regulated utilities)
    const upCT = K.capitalisation.council_tax[scenario] * c.council_tax * market * rct;
    const upND = K.capitalisation.non_domestic_rates[scenario] * c.ndr_market * rnd;
    // knock-on part 1b: with more take-home pay, tenants and buyers bid part of a cut in taxes on earnings into rents,
    // where homes are slow to be built; again only homes let at market rents or owner-occupied
    const upIT = K.capitalisation.earnings_taxes[scenario] * (o.earnCut || 0) * EARN_W[scenario][c.code];
    const exemptPerHome = Math.min(s.land_per_home, state.allowance);
    const resLand = Math.max(s.residential[1] * priv - exemptPerHome * y * c.dwellings * priv, 0);
    const resRent = resLand + upCT + upIT;
    const ndRent = s.non_domestic[1] + upND;
    const ruralRent = state.exemptRural ? 0 : s.agricultural[1] + s.other_rural[1];
    const vdRent = s.vacant_derelict[1];
    const base = resRent + ndRent + ruralRent + vdRent;
    const uplift = upCT + upND + upIT;
    const revenue = base * x;
    // rates on national utility networks are paid to one council per assessor area but have no land in that council's base,
    // so they are left out of each council's comparison and added back in the Scotland totals
    const replaced = c.council_tax * rct + (c.ndr_income - (c.ndr_utilities || 0)) * rnd;
    // knock-on part 2: other taxes on land rent and land prices shrink (positive = revenue lost)
    // private landlords deduct the land value tax on their homes, and are taxed on the higher rents once council tax goes
    const prs = c.prs_share;
    const prsGain = (upCT + upIT) * (market > 0 ? prs / market : 0);
    const prsRent = resLand * (prs / priv) + prsGain;
    const landlord = K.landlord_tax_rate[scenario] * (prsRent * x - prsGain) * (1 - (cut.scottish_income_tax || 0));
    const business = K.business_taxable_share[scenario] * K.business_tax_rate[scenario] * ((ndRent + ruralRent + vdRent) * x - c.ndr_income * rnd) * (1 - (cut.corporation_tax || 0));
    const base0 = base - uplift;
    const priceChange = (1 - x) * (1 + (base0 > 0 ? uplift / base0 : 0)) - 1; // change in land prices
    const P = K.price_taxes, L = LAND[scenario], w = L.weight[c.code];
    const lbtt = -priceChange * w * GL.lbtt * L.share * (1 - (cut.lbtt || 0));
    const capTaxes = -priceChange * w * (GL.cgt * P.cgt_land_share[scenario] * (1 - (cut.cgt || 0)) + GL.iht * P.iht_property_share[scenario] * L.share * (1 - (cut.iht || 0)));
    // devolved: Scottish income tax on landlords, LBTT. UK: corporation tax, capital gains tax, inheritance tax
    const knockDev = landlord + lbtt, knockUK = business + capTaxes;
    const knock = knockDev + knockUK;
    const landValue = s.residential[0] + s.non_domestic[0] + s.agricultural[0] + s.other_rural[0] + s.vacant_derelict[0];
    return {
      base, revenue, replaced, uplift, upIT, knock, knockDev, knockUK, net: revenue - replaced - knock, base0,
      parts: { Homes: resRent * x, "Business and other non-domestic": ndRent * x, "Farmland and rural": ruralRent * x, "Vacant and derelict land": vdRent * x },
      landValue, lph: s.land_per_home,
    };
  }
  // Share of land rent whose net yield (after knock-on losses in other taxes) equals `target`.
  // Knock-on losses are linear in the share, so two evaluations pin them down.
  // o.devolvedOnly: count only knock-on changes to devolved taxes (the tax swap's Holyrood view).
  function shareNeeded(target, scenario, o = {}, extraRent = 0) {
    const kk = (r) => (o.devolvedOnly ? r.knockDev : r.knock);
    let base = 0, base0 = 0, earnUp = 0, k0 = 0, k1 = 0, uk0 = 0, uk1 = 0;
    for (const c of C) {
      const a = calc(c, scenario, { ...o, x: 0 }), b = calc(c, scenario, { ...o, x: 1 });
      base += a.base; base0 += a.base0; earnUp += a.upIT; k0 += kk(a); k1 += kk(b); uk0 += a.knockUK; uk1 += b.knockUK;
    }
    const net1 = base + extraRent - k1; // net yield at 100%
    const x = target > 0 ? (target + k0) / (base + extraRent - (k1 - k0)) : 0;
    const knockAt = (xx) => k0 + (k1 - k0) * xx;
    // pounds the land value tax must raise, and that as a share of today's land rent (before the knock-on uplift)
    return { x, base: base + extraRent, base0, earnUp, net1, knockAt, ukAt: (xx) => uk0 + (uk1 - uk0) * xx, needed: x * (base + extraRent) };
  }
  const metricDefs = {
    net_pp: { label: "Net change per person, a year", diverging: true, get: (c, r) => r.net / c.population, fmt: (v) => money(v, { sign: true }) },
    rev_pp: { label: "Land value tax per person, a year", get: (c, r) => r.revenue / c.population, fmt: money },
    rev: { label: "Land value tax a year", get: (c, r) => r.revenue, fmt: money },
    lv_ha: { label: "Land value per hectare (sale price)", get: (c, r) => r.landValue / c.area_ha, fmt: money },
    lph: { label: "Land value per home (sale price)", get: (c, r) => r.lph, fmt: money },
  };

  // ---------- colour: sand-to-peat sequential for land values; terracotta (shortfall) to teal (surplus) diverging, sand midpoint
  const theme = document.documentElement.dataset.theme;
  const dark = theme ? theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  const SEQ = ["#f1e6c6", "#e2cc93", "#cca862", "#ab823f", "#86602b", "#5e411c", "#3a2810"];
  const NEG = ["#9c3d17", "#d0773f", "#efc3a2"]; // strongest first
  const POS = ["#b9dcd7", "#4f9f97", "#155e58"];
  const MID = dark ? "#4a5254" : "#e6dfcf";
  function scale(values, diverging) {
    if (diverging) {
      const m = Math.max(...values.map(Math.abs)) || 1;
      const e = [m * 0.6, m * 0.3, m * 0.08];
      const edges = [-e[0], -e[1], -e[2], e[2], e[1], e[0]];
      const colors = [...NEG, MID, ...POS];
      const f = (v) => colors[edges.filter((x) => v >= x).length];
      return { f, colors, edges };
    }
    const sorted = [...values].sort((a, b) => a - b);
    const edges = [1, 2, 3, 4, 5, 6].map((i) => sorted[Math.floor((i * sorted.length) / 7)]);
    const f = (v) => SEQ[edges.filter((x) => v >= x).length];
    return { f, colors: SEQ, edges };
  }

  // ---------- map
  const svg = $("map");
  const NS = "http://www.w3.org/2000/svg";
  const paths = new Map();
  if (model.inset) {
    const r = document.createElementNS(NS, "rect");
    for (const [k, v] of Object.entries(model.inset)) r.setAttribute(k === "w" ? "width" : k === "h" ? "height" : k, v);
    r.setAttribute("class", "inset");
    svg.append(r);
  }
  for (const c of C) {
    const p = document.createElementNS(NS, "path");
    p.setAttribute("d", c.path);
    p.setAttribute("tabindex", "0");
    p.setAttribute("role", "button");
    p.addEventListener("click", (e) => { if (e.pointerType !== "mouse") hideTip(); select(c.code); revealDetail(); });
    p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(c.code); } });
    p.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") showTip(c, e); });
    p.addEventListener("pointerenter", () => ring(hotRing, c.code));
    p.addEventListener("focus", () => { showTip(c, null); ring(hotRing, c.code); });
    p.addEventListener("pointerleave", () => { hideTip(); ring(hotRing, document.activeElement === p ? c.code : null); });
    p.addEventListener("blur", () => { hideTip(); ring(hotRing, null); });
    svg.append(p);
    paths.set(c.code, p);
  }
  // outlines for the selected and hovered or focused council are drawn last, above every council,
  // so neighbours drawn later can't cover part of the outline (moving the path itself would change the tab order)
  const mkRing = (cls) => { const r = document.createElementNS(NS, "path"); r.setAttribute("class", `ring ${cls}`); r.setAttribute("aria-hidden", "true"); svg.append(r); return r; };
  const selRing = mkRing("selring"), hotRing = mkRing("hotring");
  function ring(r, code) {
    if (code) r.setAttribute("d", paths.get(code).getAttribute("d")); else r.removeAttribute("d");
    r.style.display = code ? "" : "none";
  }
  ring(selRing, null); ring(hotRing, null);
  // fit viewBox to the drawn shapes
  requestAnimationFrame(() => {
    const b = svg.getBBox();
    svg.setAttribute("viewBox", `${b.x - 4} ${b.y - 4} ${b.width + 8} ${b.height + 8}`);
  });

  const tip = $("tooltip");
  function showTip(c, e) {
    const m = metricDefs[state.metric];
    const r = calc(c);
    tip.replaceChildren(el("div", { class: "tv" }, m.fmt(m.get(c, r))), el("div", { class: "tn" }, `${c.name} · ${m.label.toLowerCase()}`));
    tip.hidden = false;
    const box = svg.parentElement.getBoundingClientRect();
    let x, y;
    if (e) { x = e.clientX - box.left + 14; y = e.clientY - box.top + 14; }
    else { const pb = paths.get(c.code).getBoundingClientRect(); x = pb.right - box.left; y = pb.top - box.top; }
    x = Math.min(x, box.width - 190);
    tip.style.left = `${Math.max(x, 0)}px`; tip.style.top = `${y}px`;
  }
  function hideTip() { tip.hidden = true; }

  // ---------- render
  function render() {
    $("shareOut").textContent = `${Math.round(state.share * 100)}%`;
    $("allowanceOut").textContent = state.allowance ? money(state.allowance) : "None";

    const res = new Map(C.map((c) => [c.code, calc(c)]));
    const m = metricDefs[state.metric];
    const vals = C.map((c) => m.get(c, res.get(c.code)));
    const sc = scale(vals, m.diverging);
    C.forEach((c, i) => {
      const p = paths.get(c.code);
      p.setAttribute("fill", sc.f(vals[i]));
      p.setAttribute("aria-label", `${c.name}: ${m.label} ${m.fmt(vals[i])}`);
      p.classList.toggle("sel", state.selected === c.code);
    });
    ring(selRing, state.selected);
    renderLegend(sc, m);
    $("mapnote").hidden = !m.diverging;
    renderStats(res);
    renderDetail(res);
    renderTable(res);
    if (typeof renderSwap === "function" && $("swapresult")) renderSwap();
  }

  function renderLegend(sc, m) {
    const lg = $("legend");
    const sw = sc.colors.map((col) => el("span", { class: "sw", style: `background:${col}` }));
    const labels = el("div", { class: "lab" }, el("span", {}, m.diverging ? "Shortfall" : "Lower"), el("span", {}, m.diverging ? "Surplus" : "Higher"));
    // thousands shortened (e.g. -£1.3k) so the tick labels fit under the swatches on a phone
    const tick = (e) => Math.abs(e) >= 1e3 && Math.abs(e) < 1e6 ? m.fmt(e).replace(/£([\d,]+)/, (_, n) => `£${(+n.replace(/,/g, "") / 1e3).toFixed(Math.abs(e) >= 1e4 ? 0 : 1)}k`) : m.fmt(e);
    const ticks = el("div", { class: "ticks" }, ...sc.edges.map((e) => el("span", {}, tick(e))));
    lg.replaceChildren(el("div", { class: "lt" }, m.label), el("div", { class: "sws" }, ...sw), ticks, labels);
  }

  const UTILITIES = C.reduce((a, c) => a + (c.ndr_utilities || 0), 0);
  function totals(scenario) {
    let base = 0, revenue = 0, replaced = state.replaceNDR ? UTILITIES : 0, knock = 0, uplift = 0;
    for (const c of C) { const r = calc(c, scenario); base += r.base; revenue += r.revenue; replaced += r.replaced; knock += r.knock; uplift += r.uplift; }
    return { base, revenue, replaced, knock, uplift, net: revenue - replaced - knock };
  }

  function renderStats() {
    const t = Object.fromEntries(SCEN.map((s) => [s, totals(s)]));
    const cur = t[state.scenario];
    const pop = C.reduce((a, c) => a + c.population, 0);
    const stat = (k, v, s) => el("div", { class: "stat" }, el("div", { class: "k" }, k), el("div", { class: "v" }, v), el("div", { class: "s" }, s));
    const N = Object.fromEntries(SCEN.map((sc) => [sc, shareNeeded(t[sc].replaced, sc)]));
    const n = N[state.scenario];
    const range = `${sharePct(N.low.x)} cautious, ${sharePct(N.high.x)} generous`;
    const needLine = !cur.replaced ? "Extra revenue"
      : n.x <= 1
        ? `Breaks even at about ${pct(n.x)} of land rent (${range}).`
        : `Even taking all land rent would fall ${money(cur.replaced - n.net1)} short (${range}).`;
    $("stats").replaceChildren(
      stat("Land rent a year", money(cur.base), `Range ${money(t.low.base)} to ${money(t.high.base)}` + (cur.uplift ? `. Includes ${money(cur.uplift)} of extra rent once the replaced taxes are scrapped` : "")),
      stat(`Land value tax at ${Math.round(state.share * 100)}% of land rent`, money(cur.revenue), `${money(cur.revenue / pop)} per person a year`),
      stat("Taxes replaced", money(cur.replaced), cur.replaced ? [state.replaceCT && "Council tax", state.replaceNDR && "business rates"].filter(Boolean).join(" and ").replace(/^b/, "B") + `, ${model.council_tax_year}` : "None selected"),
      stat("Net change", money(cur.net, { sign: true }), (cur.knock >= 0 ? `After taking off the taxes replaced and ${money(cur.knock)} less from other taxes on land. ` : `After taking off the taxes replaced, and adding ${money(-cur.knock)} more from other taxes on land. `) + needLine),
    );
  }

  const COLORS3 = dark ? ["#c9c4b8", "#b9a27a", "#7aa35f", "#a98bb5"] : ["#3d4a4f", "#b9a27a", "#4f7a3a", "#7a5a86"]; // homes, non-domestic, farmland, vacant
  function renderDetail(res) {
    const d = $("detail");
    const c = C.find((x) => x.code === state.selected);
    d.classList.toggle("empty", !c);
    $("council").value = c ? c.code : "";
    if (!c) {
      d.replaceChildren(el("h2", {}, "Pick a council"), el("p", { class: "sub" }, "Click or tap an area on the map, or a row in the table, to see how its estimate is built up."));
      return;
    }
    const r = res.get(c.code);
    const lo = calc(c, "low"), hi = calc(c, "high");
    const parts = Object.entries(r.parts);
    const sum = parts.reduce((a, [, v]) => a + v, 0) || 1;
    const dl = (rows, cls) => el("dl", cls ? { class: cls } : {}, ...rows.flatMap(([k, v]) => [el("dt", {}, k), el("dd", {}, v)]));
    d.replaceChildren(
      el("h2", {}, c.name),
      el("p", { class: "sub" }, `${c.population.toLocaleString("en-GB")} people · ${c.dwellings.toLocaleString("en-GB")} homes · ${Math.round(c.area_ha / 100).toLocaleString("en-GB")} km²`),
      dl([
        ["Land value tax", money(r.revenue)],
        ["Range, cautious to generous", `${money(lo.revenue)} – ${money(hi.revenue)}`],
        ["Taxes replaced", money(r.replaced)],
        ["Change in other taxes on land", money(-r.knock, { sign: true })],
        ["Net change", money(r.net, { sign: true })],
        ["Net change per person", money(r.net / c.population, { sign: true })],
      ]),
      el("h3", {}, "Where the land value tax comes from"),
      el("div", { class: "bar", role: "img", "aria-label": parts.map(([k, v]) => `${k} ${money(v)}`).join(", ") }, ...parts.map(([, v], i) => [v, COLORS3[i]]).filter(([v]) => v > 0).map(([v, col]) => el("span", { style: `width:${(100 * v) / sum}%;background:${col}` }))),
      el("div", { class: "keyrow" }, ...parts.map(([k, v], i) => el("span", {}, el("i", { style: `background:${COLORS3[i]}` }), `${k} ${money(v)}`))),
      el("h3", {}, "Inputs"),
      dl([
        ["Average house price", money(c.avg_price)],
        ["Land value per home (est.)", money(r.lph)],
        ["Land share of price", pct(r.lph / c.avg_price)],
        ["Average floor area per home", `${Math.round(c.floor_m2)} m² (${pct(c.flat_share)} flats)`],
        ["Council tax billed (est.)", money(c.council_tax)],
        ["Council tax on a Band D home", money(c.band_d)],
        ["Business rates billed", money(c.ndr_income)],
        ["Business rents used for rates, 2026", money(c.rateable_value)],
        ["Farmland (est.)", `${Math.round((c.ag_ha.arable + c.ag_ha.pasture + c.ag_ha.rough) / 100).toLocaleString("en-GB")} km²`],
        ["Vacant and derelict land in towns", `${c.vacant_derelict_ha.toLocaleString("en-GB")} ha`],
        ["Council-owned homes (not taxed)", pct(c.la_share)],
        ["Housing association homes", pct(c.ha_share)],
      ]),
      el("p", { class: "note" }, mlink("step-1-homes-residual-valuation", "How each part is estimated")),
    );
  }

  function renderTable(res) {
    const cols = [
      ["name", "Council", (c) => c.name, (v) => v],
      ["base", "Land rent a year", (c) => res.get(c.code).base, money],
      ["rev", "Land value tax", (c) => res.get(c.code).revenue, money],
      ["range", "Range, cautious to generous", (c) => calc(c, "low").revenue, (v, c) => `${money(calc(c, "low").revenue)} – ${money(calc(c, "high").revenue)}`],
      ["rep", "Taxes replaced", (c) => res.get(c.code).replaced, money],
      ["net", "Net change", (c) => res.get(c.code).net, (v) => money(v, { sign: true })],
      ["netpp", "Net change per person", (c) => res.get(c.code).net / c.population, (v) => money(v, { sign: true })],
      ["lph", "Land value per home", (c) => res.get(c.code).lph, money],
    ];
    const { key, dir } = state.sort;
    const col = cols.find((x) => x[0] === key) || cols[0];
    const rows = [...C].sort((a, b) => { const va = col[2](a), vb = col[2](b); return (va > vb ? 1 : va < vb ? -1 : 0) * dir; });
    const thead = el("thead", {}, el("tr", {}, ...cols.map(([k, label]) => {
      const th = el("th", { scope: "col", tabindex: "0" }, label);
      th.setAttribute("aria-sort", k === key ? (dir > 0 ? "ascending" : "descending") : "none");
      const go = () => { state.sort = { key: k, dir: k === key ? -dir : k === "name" ? 1 : -1 }; render(); };
      th.addEventListener("click", go); th.addEventListener("keydown", (e) => e.key === "Enter" && go());
      return th;
    })));
    const tbody = el("tbody", {}, ...rows.map((c) => {
      const tr = el("tr", {}, ...cols.map(([k, , get, fmt]) => {
        const v = get(c); const td = el("td", {}, fmt(v, c));
        if ((k === "net" || k === "netpp") && v < 0) td.className = "neg";
        return td;
      }));
      tr.style.cursor = "pointer";
      tr.addEventListener("click", () => {
        select(c.code);
        if (narrow.matches) $("map").closest(".mapcard").scrollIntoView({ behavior: "smooth", block: "start" });
        else $("map").scrollIntoView({ behavior: "smooth", block: "center" });
      });
      return tr;
    }));
    const T = totals(state.scenario), lo = totals("low"), hi = totals("high");
    const pop = C.reduce((a, c) => a + c.population, 0);
    const tfoot = el("tfoot", {}, el("tr", { class: "total" },
      el("td", {}, "Scotland"), el("td", {}, money(T.base)), el("td", {}, money(T.revenue)), el("td", {}, `${money(lo.revenue)} – ${money(hi.revenue)}`),
      el("td", {}, money(T.replaced)), el("td", {}, money(T.net, { sign: true })), el("td", {}, money(T.net / pop, { sign: true })), el("td", {}, "")));
    $("tbl").replaceChildren(thead, tbody, tfoot);
    const nShort = C.filter((c) => res.get(c.code).net < 0).length, nSur = C.length - nShort;
    $("tablesummary").textContent = !nShort ? `At these settings, all ${C.length} councils have a surplus.`
      : !nSur ? `At these settings, all ${C.length} councils have a shortfall.`
      : `At these settings, ${nSur} ${nSur === 1 ? "council has" : "councils have"} a surplus and ${nShort} a shortfall.`;
    $("utilnote").hidden = !state.replaceNDR;
    $("utilnote").textContent = `Council figures leave out ${money(UTILITIES)} of business rates on national networks such as electricity, gas and rail. These are charged nationally, so they are counted only in the Scotland total.`;
    $("utilnote").append(...more("step-6-existing-taxes-it-could-replace", "Step 6: Existing taxes it could replace"));
    updateSwipeHint();
  }
  function updateSwipeHint() {
    const sc = $("tablescroll");
    $("swipehint").hidden = !(sc.scrollWidth > sc.clientWidth + 4);
  }
  addEventListener("resize", updateSwipeHint);
  // the council table starts collapsed; links to it (the menu, a #table address) open it
  function setTableOpen(open) {
    $("tablebody").hidden = !open;
    $("tabletoggle").setAttribute("aria-expanded", String(open));
    $("tabletoggle").textContent = open ? "Hide the table" : `Show all ${C.length} councils`;
    if (open) updateSwipeHint();
  }
  $("tabletoggle").addEventListener("click", () => setTableOpen($("tablebody").hidden));
  document.querySelectorAll('a[href="#table"]').forEach((a) => a.addEventListener("click", () => setTableOpen(true)));
  addEventListener("hashchange", () => { if (location.hash === "#table") setTableOpen(true); });
  if (location.hash === "#table") setTableOpen(true);

  function select(code) { state.selected = state.selected === code ? null : code; render(); }
  // phones and tablets: map, details and settings are stacked, so bring the details into view after a pick
  const narrow = matchMedia("(max-width:1080px)");
  function revealDetail() {
    if (!state.selected || !narrow.matches) return;
    const r = $("detail").getBoundingClientRect();
    if (r.top > innerHeight * 0.55 || r.bottom < 0) $("detail").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ---------- controls
  const read = () => {
    state.share = +$("share").value / 100;
    state.allowance = +$("allowance").value;
    state.scenario = document.querySelector("input[name=scenario]:checked").value;
    state.exemptRural = $("exemptRural").checked;
    state.replaceCT = $("replaceCT").checked;
    state.replaceNDR = $("replaceNDR").checked;
    state.metric = $("metric").value;
    render();
  };
  $("controls").addEventListener("submit", (e) => e.preventDefault());
  $("controls").addEventListener("input", read);
  $("council").append(...[...C].sort((a, b) => a.name.localeCompare(b.name)).map((c) => el("option", { value: c.code }, c.name)));
  $("council").addEventListener("change", () => { state.selected = null; if ($("council").value) select($("council").value); else render(); revealDetail(); });
  $("metric").addEventListener("change", read);


  // ---------- tax swap (Scotland-wide, GERS 2025-26)
  const G = model.gers.lines;
  // starts with council tax and business rates replaced, as in the headline figures and the map
  const START_CUTS = { council_tax: 1, ndr: 1 };
  const swap = { view: "holyrood", cuts: Object.fromEntries(G.map((l) => [l.id, START_CUTS[l.id] || 0])), upliftOn: false, uplift: 0.5, deficit: 0 };
  // GERS deficit and GDP, for the Independent Scotland view's deficit slider
  const GERS_SPEND = model.gers.spending.reduce((s, x) => s + x.devolved + x.reserved, 0);
  const GERS_DEFICIT = GERS_SPEND - G.reduce((s, l) => s + l.amount, 0);
  const GERS_GDP = GERS_DEFICIT / (-model.gers.net_fiscal_balance_pct_gdp / 100);
  const GERS_INTEREST = model.gers.spending.filter((x) => x.function === "Public sector debt interest").reduce((s, x) => s + x.devolved + x.reserved, 0);
  const pctGdp = (v) => `${((100 * v) / GERS_GDP).toFixed(1)}% of GDP`;
  const SWAP_COL = dark ? { holyrood: "#7fa7cc", uk: "#d6a25e", lvt: "#7aa35f", other: "#4a5356" } : { holyrood: "#2b4f73", uk: "#c08a3e", lvt: "#4f7a3a", other: "#d6d0c3" };
  const adjustable = (l) => l.group === "holyrood" || (swap.view === "full" && l.group === "uk");
  const VIEWNOTE = {
    holyrood: "Taxes the Scottish Parliament controls. Holyrood could already replace council tax and business rates with a local land value tax collected by councils. Using one to cut income tax is harder: it would need Westminster's agreement, or councils raising more so the Scottish Government could give them less.",
    full: "Every tax raised in Scotland, as if Scotland set them all: the full Georgist idea of taxing land instead of work, trade and buildings. It's a what-if using today's taxes, not a forecast of an independent Scotland's budget, which would depend on choices such as defence, pensions and its share of UK debt.",
  };
  // plainer names for some GERS revenue lines
  const TAXNAME = {
    scottish_income_tax: "Scottish income tax (on earnings and pensions)",
    ndr: "Business rates",
    uk_income_tax: "Income tax on savings and dividends",
    corporation_tax: "Corporation tax (excluding North Sea)",
    env_levies: "Environmental levies (charges on energy)",
  };
  const cutLabel = (v) => (v ? `−${v}%` : "0%");
  function renderTaxList() {
    const list = $("taxlist");
    const rows = [];
    const groups = swap.view === "full" ? [["holyrood", "Devolved taxes"], ["uk", "Taxes now set at Westminster"]] : [["holyrood", "Devolved taxes"]];
    for (const [g, title] of groups) {
      rows.push(el("div", { class: "taxgroup" }, title));
      for (const l of G.filter((x) => x.group === g)) {
        const id = `cut-${l.id}`;
        const inp = el("input", { type: "range", id, min: "0", max: "100", step: "5", value: String(Math.round(swap.cuts[l.id] * 100)), "aria-label": `Cut ${TAXNAME[l.id] || l.label}` });
        inp.addEventListener("input", () => { swap.cuts[l.id] = +inp.value / 100; out.textContent = cutLabel(+inp.value); renderSwap(); });
        const out = el("output", { for: id }, cutLabel(Math.round(swap.cuts[l.id] * 100)));
        rows.push(el("div", { class: "taxrow" }, el("label", { for: id, class: "tl" }, TAXNAME[l.id] || l.label, el("span", { class: "ta" }, money(l.amount))), inp, out));
      }
    }
    const fixed = G.filter((l) => !adjustable(l));
    const sumBy = (f) => fixed.filter(f).reduce((s, l) => s + l.amount, 0);
    rows.push(el("div", { class: "taxgroup" }, "Kept as they are"));
    if (swap.view === "holyrood") rows.push(el("div", { class: "fixedrow" }, el("span", {}, "UK taxes such as VAT and National Insurance (you can cut these in the Independent Scotland view)"), el("span", {}, money(sumBy((l) => l.group === "uk")))));
    rows.push(el("div", { class: "fixedrow" }, el("span", {}, "North Sea revenue"), el("span", {}, money(sumBy((l) => l.group === "northsea")))));
    rows.push(el("div", { class: "fixedrow" }, el("span", {}, "Non-tax revenue (such as Scottish Water's operating surplus, interest and dividends)"), el("span", {}, money(sumBy((l) => l.group === "nontax")))));
    rows.push(el("div", { class: "fixedrow" }, el("span", {}, "Accounting entries (VAT refunds to public bodies, and GERS counting council tax and business rates slightly differently)"), el("span", {}, money(sumBy((l) => l.group === "accounting")))));
    list.replaceChildren(...rows);
  }
  function renderSwap() {
    const cut = G.filter(adjustable).reduce((s, l) => s + l.amount * swap.cuts[l.id], 0);
    const cutFrac = Object.fromEntries(G.map((l) => [l.id, adjustable(l) ? swap.cuts[l.id] : 0]));
    // council tax, business rates and taxes on earnings feed knock-on part 1; the optional switch covers the other taxes cut
    const cutProperty = GL.council_tax * cutFrac.council_tax + GL.ndr * cutFrac.ndr;
    const earnCut = G.filter((l) => l.kind === "labour").reduce((s, l) => s + l.amount * cutFrac[l.id], 0);
    const cutOther = cut - cutProperty - earnCut;
    const k = swap.upliftOn ? swap.uplift : 0;
    // Independent Scotland view only: part of the deficit to close, on top of replacing the taxes cut
    const dcut = swap.view === "full" ? swap.deficit * GERS_DEFICIT : 0;
    const tgt = cut + dcut;
    const need = (sc) => {
      // Holyrood view: only devolved taxes count against Holyrood's budget; UK tax changes are shown separately
      const n = shareNeeded(tgt, sc, { rct: cutFrac.council_tax, rnd: cutFrac.ndr, earnCut, cut: cutFrac, devolvedOnly: swap.view === "holyrood" }, k * cutOther);
      const share = tgt ? n.x : 0, used = Math.min(share, 1);
      return { avail: n.net1, gross: n.base, added: n.base - n.base0 - n.earnUp - k * cutOther, earnUp: n.earnUp, share, needed: used * n.base, knock: tgt ? n.knockAt(used) : 0, uk: tgt && swap.view === "holyrood" ? n.ukAt(used) : 0 };
    };
    const r = need(state.scenario), lo = need("low"), hi = need("high");
    const total = G.reduce((s, l) => s + l.amount, 0);
    const pop = C.reduce((s, c) => s + c.population, 0);
    const dl = (rows) => el("dl", {}, ...rows.flatMap(([a, b, cls]) => [el("dt", cls ? { class: cls } : {}, a), el("dd", cls ? { class: cls } : {}, b)]));
    const short = Math.max(tgt - r.avail, 0);
    const what = cut && dcut ? `replace these cuts in full and close ${money(dcut)} of the deficit` : dcut ? `close ${money(dcut)} of the deficit` : "replace these cuts in full";
    let verdict;
    if (!tgt) verdict = swap.view === "full" ? "Move a slider to cut a tax or close part of the deficit." : "Move a slider to cut a tax.";
    else if (r.share <= 1) verdict = `A land value tax raising ${money(r.needed)} a year, ${pct(r.share)} of Scotland's land rent, would ${what}` + (swap.view === "holyrood" ? `, keeping Holyrood's revenue the same.` : dcut ? `.` : `, keeping total revenue the same.`);
    else verdict = `Not enough land rent. Even taking all of it (${money(r.gross)} a year` + (r.gross - r.avail >= 50e6 ? `, or ${money(r.avail)} after other taxes on land shrink` : "") + `) leaves a gap of ${money(short)} a year` + (swap.view === "full" ? `, which would add to the deficit.` : ` that Holyrood would have to fill some other way.`);
    const deficitAfter = GERS_DEFICIT - dcut + short;
    $("swapresult").replaceChildren(el("div", { class: "swapres" },
      el("div", { class: "k note" }, "Land value tax needed a year"),
      el("div", { class: "bignum" }, !tgt ? "£0" : r.share <= 1 ? money(r.needed) : "Not enough"),
      el("div", { class: "note" }, !tgt ? "" : lo.share > 1 && hi.share > 1 ? "More than all land rent, on every valuation" : `${r.share <= 1 ? pct(r.share) : "Over 100%"} of land rent (${sharePct(lo.share)} cautious, ${sharePct(hi.share)} generous)`),
      el("p", { class: "verdict" }, verdict),
      ...(tgt ? [
        el("h4", { class: "swaphead" }, "What the land value tax must raise"),
        dl([
          [el("span", {}, "Taxes cut", el("span", { class: "sub" }, `${money(cut / pop)} per person`)), money(cut)],
          ...(dcut ? [["Deficit to close", money(dcut)]] : []),
          ...(Math.abs(r.knock) >= 1e6 ? [[`${r.knock > 0 ? "Plus" : "Less"} other ${swap.view === "holyrood" ? "devolved " : ""}taxes on land that ${r.knock > 0 ? "shrink" : "grow"}`, money(Math.abs(r.knock))]] : []),
          ["Needed", money(r.share <= 1 ? r.needed : tgt + r.knock), "total"],
        ]),
        el("h4", { class: "swaphead" }, "What it can draw on"),
        dl([
          [el("span", {}, cutFrac.council_tax < 1 || cutFrac.ndr < 1 ? "Land rent a year (rises as you cut council tax and business rates)" : "Land rent a year",
            ...[r.added > 1e6 ? `including ${money(r.added)} extra once council tax and business rates go` : "", r.earnUp > 1e6 ? `including ${money(r.earnUp)} extra over time as ${swap.view === "full" ? "taxes on earnings fall" : "income tax falls"}` : "", k && cutOther > 0 ? `including ${money(k * cutOther)} extra from other tax cuts` : ""].filter(Boolean).map((t) => el("span", { class: "sub" }, t))), money(r.gross)],
          ...(r.share <= 1 ? [["Share needed", pct(r.share), "key"]] : [["Share needed", "Over 100%", "key"], [el("span", { class: "neg" }, "Gap"), el("span", { class: "neg" }, money(short))]]),
        ]),
      ] : []),
      el("h4", { class: "swaphead" }, "After the swap"),
      dl([
        ...(cut && swap.view === "holyrood" && Math.abs(r.uk) >= 50e6 ? [[el("span", {}, "Change in UK taxes (corporation, capital gains, inheritance)", el("span", { class: "sub" }, "Westminster's budget, not Holyrood's")), money(-r.uk, { sign: true })]] : []),
        [!dcut && r.share <= 1 ? "Total revenue (unchanged)" : "Total revenue after the swap", money(total + dcut - short)],
        ...(swap.view === "full" ? [[short ? "Deficit after the swap (grows by the gap)" : "Deficit after the swap", `${money(deficitAfter)} (${pctGdp(deficitAfter)})`]] : []),
      ]),
      el("p", { class: "note snapshot" }, "These figures are mostly a snapshot. They count land rents rising as council tax, business rates and income tax are cut, but not other changes: cutting taxes on business and bringing idle land into use would likely raise land rents further, so the share needed could fall.")));
    // compact summary pinned under the sliders on phones and tablets
    $("swapsticky").replaceChildren(...(tgt
      ? [(r.share <= 1 ? el("span", {}, "Land value tax needed ", el("b", {}, money(r.needed)), ` (${pct(r.share)} of land rent)`) : el("span", {}, "Land value tax needed ", el("b", {}, "over 100%"), " of land rent")), el("span", {}, dcut ? `Taxes cut ${money(cut)}, deficit cut ${money(dcut)}` : `Taxes cut ${money(cut)}`), el("span", { class: r.share <= 1 ? "" : "neg" }, r.share <= 1 ? "Fully replaced" : `Gap ${money(short)}`)]
      : [el("span", {}, "Move a slider to cut a tax.")]));
    // before / after bars
    const sumG = (g, after) => G.filter((l) => l.group === g).reduce((s, l) => s + l.amount * (after && adjustable(l) ? 1 - swap.cuts[l.id] : 1), 0);
    const other = G.filter((l) => ["northsea", "nontax", "accounting"].includes(l.group)).reduce((s, l) => s + l.amount, 0);
    const bars = [
      ["Now", [["Devolved taxes", sumG("holyrood"), SWAP_COL.holyrood], ["UK taxes", sumG("uk"), SWAP_COL.uk], ["Other revenue", other, SWAP_COL.other]]],
      ["After the swap", [["Devolved taxes", sumG("holyrood", true), SWAP_COL.holyrood], ["UK taxes", sumG("uk", true), SWAP_COL.uk], ["Land value tax", Math.min(tgt, r.avail), SWAP_COL.lvt], ["Other revenue", other, SWAP_COL.other], ["Gap", short, "gap"]]],
    ];
    const barMax = Math.max(...bars.map(([, segs]) => segs.reduce((s, x) => s + x[1], 0)));
    $("swapbars").replaceChildren(
      ...bars.map(([name, segs]) => el("div", { class: "row" },
        el("div", { class: "rl" }, el("span", {}, name), el("span", {}, money(segs.filter((x) => x[2] !== "gap").reduce((s, x) => s + x[1], 0)))),
        el("div", { class: "bar", role: "img", "aria-label": `${name}: ` + segs.filter((x) => x[1] > 0).map((x) => `${x[0]} ${money(x[1])}`).join(", ") },
          ...segs.filter((x) => x[1] > 0).map(([lab, v, col]) => { const s = el("span", { class: col === "gap" ? "gap" : "", style: `width:${(100 * v) / barMax}%` + (col === "gap" ? "" : `;background:${col}`) }); s.title = `${lab} ${money(v)}`; return s; })))),
      el("div", { class: "keyrow" }, ...[["Devolved taxes", SWAP_COL.holyrood], ["UK taxes", SWAP_COL.uk], ["Land value tax", SWAP_COL.lvt], ["Other revenue", SWAP_COL.other], ["Shortfall", "gap"]].map(([k2, c2]) => el("span", {}, el("i", c2 === "gap" ? { class: "gap" } : { style: `background:${c2}` }), k2))),
      el("p", { class: "note" }, "Figures from ", el("a", { href: "methodology.html#src-gers" }, `GERS ${model.gers.year}`), `, except council tax and business rates, which use the councils' own figures so they match the headline and the map.`),
    );
  }
  document.querySelectorAll(".tabs button").forEach((b) => b.addEventListener("click", () => {
    swap.view = b.dataset.view;
    document.querySelectorAll(".tabs button").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
    showViewNote();
    $("deficitbox").hidden = swap.view !== "full";
    renderTaxList(); renderSwap();
  }));
  function showViewNote() {
    // the Independent Scotland view is covered by the swap intro's link, so only the Holyrood view adds one
    $("viewnote").replaceChildren(VIEWNOTE[swap.view], ...(swap.view === "holyrood" ? more("who-could-bring-in-a-land-value-tax-today", "Who could bring in a land value tax today") : []));
  }
  showViewNote();
  $("deficithint").replaceChildren(`Today's deficit is ${money(GERS_DEFICIT)}, ${pctGdp(GERS_DEFICIT)}, the size of Scotland's economy (`, el("a", { href: "methodology.html#src-gers" }, "GERS"), `), of which ${money(GERS_INTEREST)} is interest on debt. The UK as a whole runs ${-model.gers.uk_net_fiscal_balance_pct_gdp}% of GDP, and the EU asks its members to stay below 3%. Most countries run some deficit, so closing all of it is not the only sensible aim.`);
  $("deficithint").append(...more("the-deficit-in-the-independent-scotland-view", "The deficit in the Independent Scotland view"));
  $("deficit").addEventListener("input", () => { swap.deficit = +$("deficit").value / 100; $("deficitOut").textContent = `${$("deficit").value}%`; renderSwap(); });
  $("upliftOn").addEventListener("change", () => { swap.upliftOn = $("upliftOn").checked; $("uplift").disabled = !swap.upliftOn; renderSwap(); });
  $("uplift").addEventListener("input", () => { swap.uplift = +$("uplift").value / 100; $("upliftOut").textContent = `${$("uplift").value}%`; renderSwap(); });
  const setAll = (v) => { for (const l of G) if (adjustable(l)) swap.cuts[l.id] = v === "start" ? START_CUTS[l.id] || 0 : v; renderTaxList(); renderSwap(); };
  $("cutAll").addEventListener("click", () => setAll(1));
  $("cutNone").addEventListener("click", () => { swap.deficit = 0; $("deficit").value = "0"; $("deficitOut").textContent = "0%"; setAll("start"); });
  renderTaxList();


  // ---------- spending context (GERS)
  {
    const S = model.gers.spending;
    const spend = S.reduce((s, x) => s + x.devolved + x.reserved, 0);
    const revenue = G.reduce((s, l) => s + l.amount, 0);
    const stat = (k, v, s) => el("div", { class: "stat" }, el("div", { class: "k" }, k), el("div", { class: "v" }, v), el("div", { class: "s" }, s));
    $("spendstats").replaceChildren(
      stat("Public spending for Scotland", money(spend), `${money(spend / C.reduce((s, c) => s + c.population, 0))} per person`),
      stat("Revenue raised in Scotland", money(revenue), "Including a geographical share of North Sea revenue"),
      stat("Deficit (spending minus revenue)", money(spend - revenue), `${-model.gers.net_fiscal_balance_pct_gdp}% of GDP, the size of Scotland's economy (UK as a whole: ${-model.gers.uk_net_fiscal_balance_pct_gdp}%)`),
    );
    const main = ["Social protection", "Health", "Education and training", "Public sector debt interest", "Accounting adjustments", "Defence", "Public order and safety", "Transport"];
    const rows = S.filter((x) => main.includes(x.function)).sort((p, q) => q.devolved + q.reserved - p.devolved - p.reserved);
    const rest = S.filter((x) => !main.includes(x.function));
    rows.push({ function: "Everything else", devolved: rest.reduce((s, x) => s + x.devolved, 0), reserved: rest.reduce((s, x) => s + x.reserved, 0) });
    const max = Math.max(...rows.map((x) => x.devolved + x.reserved));
    const DEV = SWAP_COL.holyrood, RES = SWAP_COL.uk;
    // plain names for two of GERS's technical spending categories (the methodology lists the official names)
    const PLAIN = { "Social protection": "Pensions, benefits and social care", "Public order and safety": "Police, courts, prisons and fire services", "Accounting adjustments": "Accounting adjustments (mostly wear and tear on public assets)", "Public sector debt interest": "Interest on debt" };
    $("spendbars").replaceChildren(
      ...rows.map((x) => el("div", { class: "srow" },
        el("span", {}, PLAIN[x.function] || x.function),
        el("div", { class: "bar", role: "img", "aria-label": `${PLAIN[x.function] || x.function}: devolved ${money(x.devolved)}, reserved ${money(x.reserved)}` },
          ...[[x.devolved, DEV, "Devolved"], [x.reserved, RES, "Reserved"]].filter(([v]) => v > 0).map(([v, col, lab]) => { const s = el("span", { style: `width:${(100 * v) / max}%;background:${col}` }); s.title = `${lab} ${money(v)}`; return s; })),
        el("span", { class: "sv" }, money(x.devolved + x.reserved)))),
      el("div", { class: "keyrow" }, el("span", {}, el("i", { style: `background:${DEV}` }), "Devolved (Scottish Government and councils)"), el("span", {}, el("i", { style: `background:${RES}` }), "Reserved (UK Government)")),
    );
  }

  // ---------- sources footer
  const f = $("sources");
  f.replaceChildren(
    el("h2", {}, "Sources and licences"),
    el("p", {}, `Built ${new Date(model.generated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} from official open data. Every source is listed, with a link to the original, in `, el("a", { href: "methodology.html#sources" }, "the methodology's list of sources"), "."),
    el("p", {}, "Contains public sector information licensed under the Open Government Licence v3.0. Boundaries: Source: Office for National Statistics licensed under the Open Government Licence v3.0. Contains OS data © Crown copyright and database right 2024. Farmland prices: Strutt & Parker Scottish Farmland Market Review (February 2026) and Scottish Land Commission Rural Land Market Data Report 2025."),
    el("p", {}, "This is an independent site for public information, currently in beta. It is not affiliated with the Scottish Government or any public body."),
    el("p", {}, "The code and data pipeline are open source ", el("a", { href: "https://github.com/kalturnbull/land-value-tax-scotland" }, "on GitHub"), ". Corrections and suggestions are welcome."),
  );

  read();
  // "Back to where you were" on the methodology page: remember where the reader was when they followed a link there
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href^="methodology.html"]');
    if (!a) return;
    sessionStorage.setItem("lvt-from-home", String(Date.now()));
    sessionStorage.setItem("lvt-return", JSON.stringify({ y: scrollY, selected: state.selected }));
  });
  // coming back without the browser's page cache (or from a new tab via the button): put the reader back
  const nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  const back = sessionStorage.getItem("lvt-return");
  if (back && ((nav && nav.type === "back_forward") || sessionStorage.getItem("lvt-restore"))) {
    sessionStorage.removeItem("lvt-restore");
    try {
      const b = JSON.parse(back);
      if (b.selected && C.some((c) => c.code === b.selected)) { state.selected = b.selected; render(); }
      requestAnimationFrame(() => scrollTo(0, b.y || 0));
    } catch { /* ignore a damaged entry */ }
    sessionStorage.removeItem("lvt-return");
  }
  // restored from the browser's page cache: the page is already where the reader left it
  addEventListener("pageshow", (e) => { if (e.persisted) sessionStorage.removeItem("lvt-return"); });
  // sections filled in by script (such as the sources footer) didn't exist when the browser first jumped to a #link
  if (/^#[\w-]+$/.test(location.hash)) document.querySelector(location.hash)?.scrollIntoView();
})();
