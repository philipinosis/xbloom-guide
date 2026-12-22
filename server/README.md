# xbloom-api

Updated 2026-12-21

The page no longer has a field for a server address since 2026-12-21, so this server is not reachable from the page.

Recipe backend for the xBloom guide page. Python 3.12 standard library only, one file.

Keep `recipe.html`, `engine.js`, `ble.js` and `cloud.js` beside `xbloom_api.py` or one directory above it. The page cannot build a recipe without `engine.js`. The server reads these files once at startup, so restart it after you copy new ones. Start it with `run.sh`, which loads credentials and then launches the server. Check it with `curl localhost:8018/health`, which answers `ok`.

The server picks one upstream at startup and keeps it until restart:

1. Anthropic Messages API, model `claude-opus-5-6`, when `ANTHROPIC_API_KEY` is set.
2. Claude Code CLI, when `CLAUDE_BIN` points at an executable. The server runs `claude -p --model opus --output-format json --restricted --tools "" --strict-mcp-config --setting-sources ""`. These flags turn off tools, MCP servers, hooks and settings, because the prompt carries text from strangers. The CLI gets only `PATH`, `HOME`, `CLAUDE_CODE_OAUTH_TOKEN`, `LANG` and `LC_ALL` from the environment.
3. The openclaw gateway otherwise.

The startup log line names the choice, for example `xbloom_api on 0.0.0.0:8018 upstream=anthropic`. The prompt and the clamp are the same for all three.

`run.sh` sources `~/.claude-env` only when the file is mode 600 and yours. Otherwise it prints one warning and skips the file. Put `ANTHROPIC_API_KEY` or `CLAUDE_CODE_OAUTH_TOKEN` there, never in `run.sh`. `run.sh` sets `CLAUDE_BIN` when `~/.local/bin/claude` is executable. It reads the openclaw token only when `~/.openclaw/openclaw.json` exists.

Environment:

- `ANTHROPIC_API_KEY`. Selects the Anthropic upstream. The server never logs the value.
- `ANTHROPIC_URL` (default `https://api.anthropic.com/v1/messages`). It must be https, or http to `127.0.0.1` or `localhost`. Any other URL fails with 502 before the key leaves the server. Point it at a local stub to test offline.
- `CLAUDE_BIN`. Path to the Claude Code CLI. The server sends the prompt on stdin and logs only the exit code and byte counts.
- `OPENCLAW_GATEWAY_TOKEN`. Needed only when neither of the above is set. `run.sh` reads it from `~/.openclaw/openclaw.json` at `gateway.auth.token`. The server never logs the value. If openclaw is the upstream and the token is missing, the server prints one line to stderr and exits 1.
- `OPENCLAW_URL` (default `http://127.0.0.1:18789/v1/chat/completions`). Point it at a stub to test offline.
- `XBLOOM_API_KEY`. Optional shared secret. When set, `POST /recipe` needs the header `x-xbloom-key` with the same value, or it answers 401. Unset, the route stays open. `/health`, `/upstream` and the pages stay open either way. `run.sh` exports it from `~/.claude-env`. The server never logs the key or the header.
- `PORT` (default `8018`). The server binds `0.0.0.0`.

Routes: `POST /recipe` returns one clamped recipe as JSON. `GET /` and `GET /recipe.html` serve the recipe page. `GET /index.html` serves the guide page. `GET /engine.js`, `/ble.js` and `/cloud.js` serve the page's scripts. A query string is ignored, so `/?mock=1` still serves the page. `GET /health` returns `ok`. `GET /upstream` returns `{"upstream": "anthropic"}` (or `claude-cli`, `openclaw`) without a model call. Each IP gets 30 recipes per hour.

`POST /recipe` takes a JSON body of 4,096 bytes or less:

- `model`: `studio` or `original`. `cups`: 1 or 2. `strength`: `lighter`, `standard` or `stronger`. Required.
- `roast`: `light`, `medium-light`, `medium`, `medium-dark` or `dark`. Required.
- `process`: `washed`, `natural`, `honey`, `experimental` or `unsure` (default). `coffee`: text, cut to 200 characters.
- `goal`: `clean`, `balanced` (default) or `full`. `serve`: `hot` (default) or `iced`.
- `roasted`: a `YYYY-MM-DD` date. `altitude_m`: a whole number from 0 to 3000.
- `start`: the rules engine's recipe, `{"grind", "temp_c", "rpm", "ratio", "ice_g", "pours": [{"ml", "temp_c"}]}`. Set `rpm` to null on Original. Send `ice_g` only for iced.

A bad value in the first three lines returns 400, except that long `coffee` text is cut. A bad `goal`, `serve`, `roasted` or `altitude_m` takes its default. One bad number in `start` drops the whole starting point. The server ignores unknown fields.

The reply can carry `temp_c` on each pour and `ice_g` for an iced recipe. With ice, `total_ml` is the brewed water and `ratio` counts water and ice.
