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
  function calc(c, scenario = state.scenario) {
    const s = c.scenarios[scenario];
    const y = A.residential.rent_yield[scenario];
    const exemptPerHome = Math.min(s.land_per_home, state.allowance);
    const resRent = Math.max(s.residential[1] - exemptPerHome * y * c.dwellings, 0);
    const ndRent = s.non_domestic[1];
    const ruralRent = state.exemptRural ? 0 : s.agricultural[1] + s.other_rural[1];
    const base = resRent + ndRent + ruralRent;
    const revenue = base * state.share;
    const replaced = (state.replaceCT ? c.council_tax : 0) + (state.replaceNDR ? c.ndr_income : 0);
    const landValue = s.residential[0] + s.non_domestic[0] + s.agricultural[0] + s.other_rural[0];
    return {
      base, revenue, replaced, net: revenue - replaced,
      parts: { Homes: resRent * state.share, "Business and other non-domestic": ndRent * state.share, "Farmland and rural": ruralRent * state.share },
      landValue, lph: s.land_per_home,
    };
  }
  const metricDefs = {
    net_pp: { label: "Change vs taxes replaced, per person", diverging: true, get: (c, r) => r.net / c.population, fmt: (v) => money(v, { sign: true }) },
    rev_pp: { label: "Land value tax per person", get: (c, r) => r.revenue / c.population, fmt: money },
    rev: { label: "Land value tax revenue", get: (c, r) => r.revenue, fmt: money },
    lv_ha: { label: "Land value per hectare", get: (c, r) => r.landValue / c.area_ha, fmt: money },
    lph: { label: "Average land value per home", get: (c, r) => r.lph, fmt: money },
  };

  // ---------- colour (validated reference ramps: blue sequential; blue/red diverging, grey midpoint)
  const theme = document.documentElement.dataset.theme;
  const dark = theme ? theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  const SEQ = ["#cce3fd", "#9dc8f7", "#6aabf1", "#338ced", "#2370cd", "#1757ac", "#0e3d7e"];
  const NEG = ["#b52a2b", "#ec4647", "#f3a0a0"]; // strongest first
  const POS = ["#9dc8f7", "#338ced", "#0f4a96"];
  const MID = dark ? "#383838" : "#efefef";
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
    p.addEventListener("click", () => select(c.code));
    p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(c.code); } });
    p.addEventListener("pointermove", (e) => showTip(c, e));
    p.addEventListener("focus", () => showTip(c, null));
    p.addEventListener("pointerleave", hideTip);
    p.addEventListener("blur", hideTip);
    svg.append(p);
    paths.set(c.code, p);
  }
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
    renderLegend(sc, m);
    renderStats(res);
    renderDetail(res);
    renderTable(res);
  }

  function renderLegend(sc, m) {
    const lg = $("legend");
    const sw = sc.colors.map((col) => el("span", { class: "sw", style: `background:${col}` }));
    const labels = el("div", { class: "lab" }, el("span", {}, m.diverging ? "Raises less than the taxes replaced" : "Lower"), el("span", {}, m.diverging ? "Raises more" : "Higher"));
    const ticks = el("div", { class: "ticks" }, ...sc.edges.map((e) => el("span", {}, m.fmt(e))));
    lg.replaceChildren(el("div", { class: "sws" }, ...sw), ticks, labels);
  }

  function totals(scenario) {
    let base = 0, revenue = 0, replaced = 0;
    for (const c of C) { const r = calc(c, scenario); base += r.base; revenue += r.revenue; replaced += r.replaced; }
    return { base, revenue, replaced };
  }

  function renderStats() {
    const t = Object.fromEntries(SCEN.map((s) => [s, totals(s)]));
    const cur = t[state.scenario];
    const pop = C.reduce((a, c) => a + c.population, 0);
    const stat = (k, v, s) => el("div", { class: "stat" }, el("div", { class: "k" }, k), el("div", { class: "v" }, v), el("div", { class: "s" }, s));
    const needed = cur.base ? cur.replaced / cur.base : 0;
    $("stats").replaceChildren(
      stat("Annual rental value of taxable land", money(cur.base), `Range ${money(t.low.base)} to ${money(t.high.base)} a year`),
      stat(`Land value tax at ${Math.round(state.share * 100)}% of land rent`, money(cur.revenue), `${money(cur.revenue / pop)} per person a year`),
      stat("Taxes it replaces", money(cur.replaced), cur.replaced ? [state.replaceCT && `council tax ${model.council_tax_year}`, state.replaceNDR && `business rates ${model.ndr_year}`].filter(Boolean).join(" + ") : "None selected"),
      stat("Net change", money(cur.revenue - cur.replaced, { sign: true }), cur.replaced ? `Replacing them needs ${pct(needed)} of land rent (range ${pct(t.high.base ? t.high.replaced / t.high.base : 0)} to ${pct(t.low.base ? t.low.replaced / t.low.base : 0)})` : "Extra revenue"),
    );
  }

  const COLORS3 = ["#2370cd", "#ec8a3a", "#3c9a5f"];
  function renderDetail(res) {
    const d = $("detail");
    const c = C.find((x) => x.code === state.selected);
    if (!c) {
      d.replaceChildren(el("h2", {}, "Pick a council"), el("p", { class: "sub" }, "Click or tap an area on the map, or a row in the table, to see how its estimate is built up."));
      return;
    }
    const r = res.get(c.code);
    const lo = calc(c, "low"), hi = calc(c, "high");
    const parts = Object.entries(r.parts);
    const sum = parts.reduce((a, [, v]) => a + v, 0) || 1;
    const dl = (rows) => el("dl", {}, ...rows.flatMap(([k, v]) => [el("dt", {}, k), el("dd", {}, v)]));
    d.replaceChildren(
      el("h2", {}, c.name),
      el("p", { class: "sub" }, `${c.population.toLocaleString("en-GB")} people · ${c.dwellings.toLocaleString("en-GB")} homes · ${Math.round(c.area_ha / 100).toLocaleString("en-GB")} km²`),
      dl([
        ["Land value tax", money(r.revenue)],
        ["Range", `${money(lo.revenue)} – ${money(hi.revenue)}`],
        ["Taxes replaced", money(r.replaced)],
        ["Net change", money(r.net, { sign: true })],
        ["Per person", money(r.net / c.population, { sign: true })],
      ]),
      el("h3", {}, "Where the land value tax comes from"),
      el("div", { class: "bar", role: "img", "aria-label": parts.map(([k, v]) => `${k} ${money(v)}`).join(", ") }, ...parts.filter(([, v]) => v > 0).map(([, v], i) => el("span", { style: `width:${(100 * v) / sum}%;background:${COLORS3[i]}` }))),
      el("div", { class: "keyrow" }, ...parts.map(([k, v], i) => el("span", {}, el("i", { style: `background:${COLORS3[i]}` }), `${k} ${money(v)}`))),
      el("h3", {}, "Inputs"),
      dl([
        ["Average house price", money(c.avg_price)],
        ["Est. land value per home", money(r.lph)],
        ["Land share of price", pct(r.lph / c.avg_price)],
        ["Council tax (est. billed)", money(c.council_tax)],
        ["Band D charge", money(c.band_d)],
        ["Business rates income", money(c.ndr_income)],
        ["Rateable value 2026", money(c.rateable_value)],
        ["Farmland (est.)", `${Math.round((c.ag_ha.arable + c.ag_ha.pasture + c.ag_ha.rough) / 100).toLocaleString("en-GB")} km²`],
      ]),
    );
  }

  function renderTable(res) {
    const cols = [
      ["name", "Council", (c) => c.name, (v) => v],
      ["base", "Land rent a year", (c) => res.get(c.code).base, money],
      ["rev", "Land value tax", (c) => res.get(c.code).revenue, money],
      ["range", "Range", (c) => calc(c, "low").revenue, (v, c) => `${money(calc(c, "low").revenue)} – ${money(calc(c, "high").revenue)}`],
      ["rep", "Taxes replaced", (c) => res.get(c.code).replaced, money],
      ["net", "Net change", (c) => res.get(c.code).net, (v) => money(v, { sign: true })],
      ["netpp", "Per person", (c) => res.get(c.code).net / c.population, (v) => money(v, { sign: true })],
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
      tr.addEventListener("click", () => { select(c.code); $("map").scrollIntoView({ behavior: "smooth", block: "center" }); });
      return tr;
    }));
    const T = totals(state.scenario), lo = totals("low"), hi = totals("high");
    const pop = C.reduce((a, c) => a + c.population, 0);
    const tfoot = el("tfoot", {}, el("tr", { class: "total" },
      el("td", {}, "Scotland"), el("td", {}, money(T.base)), el("td", {}, money(T.revenue)), el("td", {}, `${money(lo.revenue)} – ${money(hi.revenue)}`),
      el("td", {}, money(T.replaced)), el("td", {}, money(T.revenue - T.replaced, { sign: true })), el("td", {}, money((T.revenue - T.replaced) / pop, { sign: true })), el("td", {}, "")));
    $("tbl").replaceChildren(thead, tbody, tfoot);
  }

  function select(code) { state.selected = state.selected === code ? null : code; render(); }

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
  $("controls").addEventListener("input", read);
  $("metric").addEventListener("change", read);
  $("neutral").addEventListener("click", () => {
    state.share = 1;
    const t = totals(state.scenario);
    const s = t.base ? Math.min(100, Math.ceil((100 * t.replaced) / t.base)) : 0;
    $("share").value = s; read();
  });

  // ---------- sources footer
  const f = $("sources");
  f.replaceChildren(
    el("h2", {}, "Sources and licences"),
    el("p", {}, `Built ${model.generated} from official open data. Contains public sector information licensed under the Open Government Licence v3.0. Boundaries: Source: Office for National Statistics licensed under the Open Government Licence v3.0. Contains OS data © Crown copyright and database right 2024. Farmland prices: Strutt & Parker Scottish Farmland Market Review (February 2026) and Scottish Land Commission Rural Land Market Data Report 2025.`),
    el("ul", {}, ...model.sources.map((s) => el("li", {}, el("a", { href: s.page }, s.title), ` (${s.publisher})`))),
    el("p", {}, "This is an independent prototype for public information. It is not affiliated with the Scottish Government or any public body."),
  );

  read();
})();
