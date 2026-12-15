"use strict";
// "Back to where you were" on the methodology page, shown when the reader came from a link on the home page.
// app.js marks the click in sessionStorage; this page records it in history.state so it survives reloads.
// Jumps within this page (contents, citations, cross-references) add history entries, so they are counted
// and the button steps back over all of them to the home page, which the browser restores where the reader left it.
{
  const KEY = "lvt-from-home";
  const marked = +sessionStorage.getItem(KEY);
  sessionStorage.removeItem(KEY);
  if (marked && Date.now() - marked < 10000) history.replaceState({ lvtBack: true, lvtDepth: 0 }, "");
  if (history.state && history.state.lvtBack) {
    let depth = history.state.lvtDepth || 0;
    const sync = () => {
      if (history.state && history.state.lvtBack) depth = history.state.lvtDepth || 0;
      else { depth += 1; history.replaceState({ lvtBack: true, lvtDepth: depth }, ""); }
    };
    addEventListener("hashchange", sync);
    addEventListener("popstate", () => { if (history.state && history.state.lvtBack) depth = history.state.lvtDepth || 0; });
    const a = document.createElement("a");
    a.className = "backbtn";
    a.href = "index.html";
    a.textContent = "← Back to where you were";
    a.addEventListener("click", (e) => {
      // in a tab with no history to go back through (opened in a new tab), follow the link and let the home page restore the spot
      if (history.length > depth + 1) { e.preventDefault(); history.go(-(depth + 1)); }
      else sessionStorage.setItem("lvt-restore", "1");
    });
    document.body.append(a);
    document.body.classList.add("hasback");
  }
}
