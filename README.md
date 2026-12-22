# xBloom guide
Updated 2026-12-22

**Status:** ACTIVE. GitHub Pages hosts the site from `main`. The 2026-12-22 cleanup made the site Studio only, put Send to machine on every device (Bluefy on iPhone), and added saved recipes on both pages. The page needs `engine.js`, `ble.js` and `saved.js` beside it. `server/` and `cloud.js` are unused by the pages; the Jeeves server still runs older code that no page can reach.
**What it is:** A beginner site for the xBloom coffee maker plus the Recipe Advisor (`recipe.html`), with an optional recipe server.
**Start here:** `recipe.html`, `engine.js`, `index.html`, `FACTS.md`, `server/README.md`.
**Layout:** `engine.js` holds the rules engine. `server/` holds the recipe backend deployed to Jeeves J3. `qa-evidence/` is gitignored. It holds the tests, about 420 QA screenshots and `AUDIT_LOG.md`. Run the engine test with `node qa-evidence/engine_test.js`.
**Depends on / cited by:** Git repo, remote `philipinosis/xbloom-guide` (public). Cited by DEPENDENCY_MAP J3 and memory `project_xbloom_guide.md`.
**Superseded or archived:** none.
**Open items for Philip:** Send one recipe from Bluefy on the iPhone and one from Chrome on the Mac. Test the API key under Settings. Keep or trash the `qa-evidence/` PNGs?

---

A one-page site for beginners with an xBloom coffee maker. It explains how pour-over
brewing works, what each xBloom setting does, and has a recipe builder that produces
the numbers you enter in the xBloom app.

- `index.html` — the guide. It lists your last five saved recipes. No build step, no dependencies.
- `recipe.html` — the Recipe Advisor. Type a coffee, pick roast, amount and strength,
  and get a Studio recipe in app order with tasting notes. Say how it tasted and the page changes the recipe.
  It covers the xBloom Studio only. Saved recipes show at the top.
  It tries three paths in order: Claude on claude.ai (Artifact copy only), Claude Opus 5.6
  with the key you paste under "Connect Claude", and last the rules engine in the browser. "Details and sharing" on each card says which one wrote it.
  Details in [`FACTS.md`](FACTS.md#recipe-backends).
  The page needs `engine.js` and `saved.js` beside it. Without them no recipe is built.
  The Artifact copy on claude.ai is one file, so paste `engine.js` and `saved.js` into it before you publish.
  The page can send the recipe straight to a Studio over Bluetooth (`ble.js`). Use Chrome on a
  Mac or an Android phone, or the free Bluefy browser on an iPhone.
  `server/` and `cloud.js` remain in the repo, but the page no longer uses them.
- `engine.js` — the rules engine. A pure function from the form's inputs to a recipe. `recipe.html`
  uses it, and node can test it. It still holds the Original's numbers, which no page offers.
- `saved.js` — reads the saved recipes. Both pages use it. Only `recipe.html` edits them.
- `server/` — the recipe backend (Python standard library, one file). See `server/README.md`.
- `FACTS.md` — the sourced fact sheet every number comes from.

Hosted on GitHub Pages from `main`. Not affiliated with xBloom.
