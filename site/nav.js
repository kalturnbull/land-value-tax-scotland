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
  if (sections.length && "IntersectionObserver" in window) {
    const visible = new Set();
    let pinned = null;
    links.forEach((a) => a.addEventListener("click", () => { pinned = document.getElementById(a.getAttribute("href").slice(1)); }));
    const mark = () => {
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      // at the very bottom the last sections can't reach the middle of the screen: prefer the one just jumped to
      const pinnedOk = pinned && pinned.getBoundingClientRect().top < innerHeight;
      const cur = atEnd ? (pinnedOk ? pinned : sections[sections.length - 1]) : sections.find((s) => visible.has(s));
      links.forEach((a) => a.classList.toggle("here", !!cur && a.getAttribute("href") === `#${cur.id}`));
    };
    const io = new IntersectionObserver((entries) => {
      for (const en of entries) en.isIntersecting ? visible.add(en.target) : visible.delete(en.target);
      mark();
    }, { rootMargin: "-45% 0px -54% 0px" });
    sections.forEach((s) => io.observe(s));
    addEventListener("scroll", mark, { passive: true });
  }
}
