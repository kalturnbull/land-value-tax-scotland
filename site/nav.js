"use strict";
// Persistent header: Menu button on narrow screens, and the current section highlighted as you scroll.
{
  const nav = document.querySelector(".topnav");
  const btn = nav.querySelector(".menubtn");
  const setOpen = (open) => { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); };
  btn.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
  nav.querySelectorAll(".navlinks a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  document.addEventListener("click", (e) => { if (!nav.contains(e.target)) setOpen(false); });

  // highlight: only on the main page, where the sections live
  const links = [...nav.querySelectorAll('.navlinks a[href^="#"]')];
  const sections = links.map((a) => document.getElementById(a.getAttribute("href").slice(1))).filter(Boolean);
  if (sections.length) {
    let pinned = null; // the section just jumped to from the menu, until the reader scrolls by hand
    const mark = () => {
      const line = nav.getBoundingClientRect().bottom + 24;
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      let cur = null;
      if (pinned && pinned.getBoundingClientRect().top < innerHeight) cur = pinned;
      else {
        // the last section whose top has passed just under the header
        for (const s of sections) if (s.getBoundingClientRect().top <= line) cur = s;
        // at the very bottom, short sections can't reach that line: use the middle of the screen instead
        if (atEnd) for (const s of sections) if (s.getBoundingClientRect().top <= innerHeight * 0.5) cur = s;
      }
      links.forEach((a) => a.classList.toggle("here", !!cur && a.getAttribute("href") === `#${cur.id}`));
    };
    links.forEach((a) => a.addEventListener("click", () => { pinned = document.getElementById(a.getAttribute("href").slice(1)); mark(); }));
    const unpin = () => { pinned = null; };
    ["wheel", "touchstart", "keydown"].forEach((t) => addEventListener(t, unpin, { passive: true }));
    let raf = 0;
    addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; mark(); }); }, { passive: true });
    addEventListener("resize", mark);
    if (location.hash) pinned = sections.find((s) => `#${s.id}` === location.hash) || null;
    mark();
  }
}

// beta explanation: also opens on tap or click, closes on Escape or a tap elsewhere
{
  const tip = document.querySelector(".tip");
  if (tip) {
    const btn = tip.querySelector(".tipbtn");
    const set = (open) => { tip.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); };
    btn.addEventListener("click", (e) => { e.stopPropagation(); set(!tip.classList.contains("open")); });
    document.addEventListener("click", (e) => { if (!tip.contains(e.target)) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  }
}
