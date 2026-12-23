// Saved recipes, read by recipe.html and index.html. recipe.html alone edits them.
(function () {
  "use strict";
  const KEY = "xbloom.saved.v1";

  // Runs once: the old Recent list seeds Saved and stays in storage
  function migrate() {
    if (localStorage.getItem(KEY) !== null) return;
    const v = JSON.parse(localStorage.getItem("xbloom.recent"));
    localStorage.setItem(KEY, JSON.stringify((Array.isArray(v) ? v : [])
      .filter(e => e && typeof e.recipe === "object" && e.recipe && typeof e.payload === "object" && e.payload)
      .map((e, i) => ({ id: Math.random().toString(36).slice(2, 10), name: String(e.recipe.name || "Recipe").slice(0, 60),
        payload: e.payload, recipe: e.recipe, src: e.src || (e.local ? "rules" : null), t: Date.now() - i }))));
  }

  /** Every saved recipe, last used first. u is the last use, t the last edit. @returns {object[]} */
  function read() {
    try { migrate(); } catch (e) { /* storage blocked or full */ }
    try {
      const v = JSON.parse(localStorage.getItem(KEY)), at = e => e.u || e.t || 0;
      return Array.isArray(v) ? v.filter(e => e && e.recipe && e.payload).sort((a, b) => at(b) - at(a)) : [];
    } catch (e) { return []; }
  }

  /** The text beside a saved name, such as "18 g · 1:16 · Just right". @param {object} e @returns {string} */
  const line = e => e.recipe.dose_g + " g · 1:" + e.recipe.ratio + (e.recipe.locked ? " · Just right" : "");

  /** Was this entry made for the Original machine? @param {object} e @returns {boolean} */
  const orig = e => e.payload.model === "original";
  const ORIG = "Made for the older xBloom Original.";

  const XSAVED = { KEY, read, line, orig, ORIG };
  if (typeof window !== "undefined") window.XSAVED = XSAVED;
  if (typeof module !== "undefined") module.exports = XSAVED;
})();
