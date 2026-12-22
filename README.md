# xBloom guide
Updated 2026-12-21

**Status:** ACTIVE. The Recipe Advisor v8 factor engine was built 2026-12-21. Its commits are local on `main` and not pushed. The lead pushes them. GitHub Pages hosts the site from `main`, so the live page is still v7. The server on Jeeves also runs the v7 code until someone deploys `server/xbloom_api.py`, `recipe.html`, `engine.js`, `ble.js` and `cloud.js`.
**What it is:** A beginner site for the xBloom coffee maker plus the Recipe Advisor (`recipe.html`), with an optional recipe server.
**Start here:** `recipe.html`, `engine.js`, `index.html`, `FACTS.md`, `server/README.md`.
**Layout:** `engine.js` holds the rules engine. `server/` holds the recipe backend deployed to Jeeves J3. `qa-evidence/` is gitignored. It holds the tests, about 420 QA screenshots and `AUDIT_LOG.md`. Run the engine test with `node qa-evidence/engine_test.js`.
**Depends on / cited by:** Git repo, remote `philipinosis/xbloom-guide` (public). Cited by DEPENDENCY_MAP J3 and memory `project_xbloom_guide.md`.
**Superseded or archived:** none.
**Open items for Philip:** Test the API key, test Bluetooth send, capture with Proxyman (memory `project_xbloom_guide.md`). Keep or trash the `qa-evidence/` PNGs?

---

A one-page site for beginners with an xBloom coffee maker. It explains how pour-over
brewing works, what each xBloom setting does, and has a recipe builder that produces
the numbers you enter in the xBloom app.

- `index.html` — the guide. No build step, no dependencies.
- `recipe.html` — the Recipe Advisor. Type a coffee, pick roast, cups, strength and
  machine, get a recipe in app order with tasting notes and an adjust-to-taste chart.
  It tries four paths in order: Claude on claude.ai (Artifact copy only), Claude Opus 5.6
  with the key you paste under "Connect Claude", the recipe server set in "Server URL",
  and last the rules engine in the browser. Each card says which one wrote it.
  Details in [`FACTS.md`](FACTS.md#recipe-backends).
  The page needs `engine.js` beside it. Without it no recipe is built.
  The Artifact copy on claude.ai is one file, so paste `engine.js` into it before you publish.
  In Chrome on a Mac or an Android phone the page can send the recipe straight to a Studio
  over Bluetooth (`ble.js`).
  Send to my app pushes the recipe into the xBloom app library through the cloud API
  (`cloud.js`) once you paste your key.
- `engine.js` — the rules engine. A pure function from the form's inputs to a recipe. `recipe.html`
  uses it, and node can test it.
- `server/` — the recipe backend (Python standard library, one file). See `server/README.md`.
- `FACTS.md` — the sourced fact sheet every number comes from.

Hosted on GitHub Pages from `main`. Not affiliated with xBloom.
