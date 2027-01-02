# Agent rules for this repo

These rules are for coding agents and people working on Why Next. Weekly tidy-up rules are in [JANITOR.md](JANITOR.md). The product North Star (mental models, epistemic independence, agency) is in [docs/NORTH_STAR.md](docs/NORTH_STAR.md). The statecharts for on-device state are in [docs/STATECHART.md](docs/STATECHART.md).

## Do this, not that (Why Next patterns)

Why Next is not a generic web app. Prefer the left column when tempted by the right.

| Do | Not |
|---|---|
| Treat `data/` + `out/merged/` as the graph source of truth; rebuild with `ext/build.py` / `ext/make_viewer.py` | Invent REST/CRUD APIs or rewrite topics into React/SPA state |
| Wait for `window.WN_WARM` (and `?seed=` / `?today=` in tests) | Infer readiness from `LEARN` on `window`, or use fixed sleeps |
| Sanitize every `localStorage` / `@AppStorage` read; model new persistence in `verify/` | Trust `JSON.parse`; wipe the whole store when one entry is bad |
| "Learn next" = hard prereqs + age-band assume/skip + goal distance (`learn_core.js`, `goals.json`) | Drop in a generic spaced-repetition or recommendation widget |
| Lessons pass schema, FK readability, and exhaustive param checks (`lesson_checks.py`); flagships pass `lesson_pipeline.py` | Merge free-form CMS content that only "looks fine" |
| Keep the split viewer (`out/viewer.html` + `out/wn/*.js`); after any `learn/*.js` edit run `python3 ext/make_viewer.py` and commit the rebuilt files (`python3 scripts/check_viewer_fresh.py` tells you if you forgot) — never hand-patch `out/wn/` | Replace the viewer with a bundler/SSR rewrite; edit generated `out/wn/fl_*.js` by hand |
| Serve reels from orphan `reels-part-N` branches + mirrors (T1/T5); keep media out of the code tree | Commit mp4s onto `main` |
| Guide: offline KB first; live Gemini only via `/api/guide` (no key in the page) | Put API keys or model calls in browser-only code |

## Lesson builder (topics and flagship labs)

Before choosing a new topic or designing a flagship lab, read [docs/NORTH_STAR.md](docs/NORTH_STAR.md) and apply its North Star Test. Prefer work that builds reusable mental models, epistemic independence, or agency/taste/human friction over syllabus rote for its own sake. Keep every existing mechanical rule:

- Age mix: at least 2 of every 3 picks ages 2–11 (`scripts/pipeline/rank.cjs`).
- Contrast / overlap: new young topics document the check against existing titles, key ideas, kid text and labs.
- Missing-vector cap: 30 (`scripts/gather_and_check.py`, Guide eval).
- Preflight/postflight: `python3 scripts/gather_and_check.py` (see `learn/README.md`).
- Holdout quality set (do not tune rubrics against it): `npm run eval:holdout`.
- Graph / lesson invariants: `python3 scripts/check_invariants.py`.
- Flagship bar: [learn/pipeline/RUBRIC.md](learn/pipeline/RUBRIC.md).

## Git
- Work on a non-`main` branch. Do not push to `main` without the maintainer's explicit yes.
- Do not force-push, do not use `--no-verify`, and do not touch the `origin` remote (the upstream taxonomy repo).
- Do not print, log or commit a token. Scripts that run git with auth must strip the header from error output (see `ext/reels_publish.py`).
- Media does not go into the code tree. Reels are published to the `reels-part-N` orphan branches with `ext/reels_publish.py`, and each part must stay under 45 MB.

## Code standards (from the 2026-10-21 retro)
1. **Do not trust stored data.** Anything read from `localStorage`, `@AppStorage` or a file can be null, an array, a string or junk. Check its shape on read, drop bad entries one by one, and do not let one bad entry wipe the rest. Model new persisted state in `verify/` (skill: `.agents/skills/verify-state`).
2. **Persistence is a decision, so test it.** A storage choice such as `.nonPersistent()` or a key name changes what users keep. Leave a comment saying why, and add a check that state survives a reopen.
3. **Wait for explicit readiness signals.** Do not infer readiness from globals that may be `const` (for example, `LEARN` is not on `window`). Use `window.WN_WARM`, or add a proper event.
4. **Tests read counts from the data, do not hard-code them.** For example, N comes from `WN_REELS`, not from a number in the test. Prefer `waitForSelector`/`waitForFunction` over fixed sleeps; fixed sleeps flake when the box is busy.
5. **Edit config files, do not overwrite them.** Append to `.gitignore` and similar files. A `cat >` on an existing file has already lost data once.
6. **A fix for a real bug comes with a test that fails without it.** Run that test on the old code once before you commit.
7. **Touch input on SVG needs `touchstart` `preventDefault`.** `touch-action` on SVG children is ignored. Use `holdPan` in `vis_core.js`, and test drags with a straight vertical gesture.
8. **Readable over terse in new code.** `learn_panel.js` is dense one-liners; new logic with more than one branch goes in a named function with a one-line comment.
9. **Every workaround gets a Temporary patches entry** (see below), in the same commit as the workaround.

## Temporary patches
Any workaround for an upstream bug, a third-party limit or a temporary condition adds an entry here, in the same commit, that says:
- what it is
- what to undo
- when to undo it
- how to check whether it is still needed

The weekly janitor pass re-checks every entry (JANITOR.md, item 6).

| # | Patch (where) | Why | Undo when | How to check | Added |
|---|---|---|---|---|---|
| T1 | **Reels on orphan branches** `reels-part-1/2/3`, served via jsDelivr `gh/pandeyaby/why-next@<sha>/` (`learn/reels/parts.json`, `ext/reels_publish.py`, `WN_RPARTS` in `ext/make_viewer.py`) | jsDelivr refuses GitHub packages over 50 MB (403). | jsDelivr lifts the limit, or reels move to a real media host (R2, S3 or Pages LFS). Then serve one base URL, drop `parts.json` and `"x"`, and delete the orphan branches. | `curl -sI https://cdn.jsdelivr.net/gh/pandeyaby/why-next@main/README.md`, then try a >50 MB test ref; check jsDelivr docs for "package size limit". | 2026-10-21 |
| T2 | **App opens a topic by polling** `typeof select==='function' && window.WN_WARM`, then calls `select(WN_TOPIC)` (SHIM in `app/tools/sync_content.py`, app-draft) | The viewer has no "ready" event or `?topic=` deep link. | The viewer emits a `wn:ready` event or supports `#topic=<id>`. Switch the shim to that and delete the poll. | `rg "wn:ready\|#topic=" learn ext`. If found, the poll can go. Since 2026-12-26 the viewer opens `#t=<id>` (and `&go=lab`) by itself at boot, so the shim can set that hash before load instead of polling; the shim lives on `app-draft`, so this row stays until it is changed there. | 2026-10-21 |
| T3 | **Captions in the bundled web view** come from `reels/captions.js` (`WN_VTT`), and the shim rewrites `<track src>` to blob URLs (`sync_content.py`) | WKWebView blocks `<track>` loads from `file://`. | The app serves Web/ through a `WKURLSchemeHandler` (an `app://` scheme). Then the tracks load normally; delete `captions.js` and the rewrite. | In the app, remove the rewrite and open a reel: if captions still show, undo the patch. | 2026-10-21 |
| T4 | **Possible macOS sandbox issue**: WKWebView on macOS may need the `com.apple.security.network.client` entitlement (even for file:// pages its WebContent process may make network calls; external links open in the browser) | Untested on a real Mac: this box has no macOS. | Verified on a Mac. If lessons and reels work without it, close this entry. If not, add the entitlement in `project.yml` and record that here. | Build the macOS target in Xcode, open a lesson and play a reel; look for sandbox denials in Console.app. | 2026-10-21 |
| T5 | **Reel mirror fallback** `reelMirrors()` / `WN_reelImgErr` in `learn/learn_panel.js`: Supabase Storage (`REEL_HOST`, primary since 2026-10-22) → cdn.jsdelivr.net → fastly.jsdelivr.net → raw.githubusercontent.com | Reels depend on one third-party CDN (see T1). If it is blocked (school networks) or down, users see no reels. | Reels are served from the site itself or a real media host (see T1). Then drop the mirror list and the onerror retry. | `rg reelMirrors learn`. If WN_RPARTS no longer points at jsDelivr, the patch can go. | 2026-10-22 |
| T6 | **Guide launcher auto-offset** `learn/guide_dock.js` (+ `.gd-tab` in `learn/guide.css`): measures canvases, buttons, images and every text line on screen and slides the Guide button to a free spot (a slim edge tab on phones) | The Guide was a fixed corner button that covered graph labels and Start buttons on phones; the page has no reserved gutter for floating UI. | The lesson page reserves a right gutter or a bottom dock bar for the launcher, so a fixed corner is always safe. | `node tests/phone_layout.e2e.cjs` passes with `guide_dock.js` removed from `LEARN_JS`. | 2026-10-22 |
| T7 | **Card sorter uses 2 columns under 520px** (last rule in `learn/vis.css`, `!important` over the inline column count in `learn/vis_sci.js`) | 3 or 4 boxes in one row made the "Put here" buttons wider than their box, clipping them at 360px. | `vis_sci.js` picks its column count from the container width. | Open lesson 58 at 360px: `node scripts/pipeline/phone_sweep.cjs --only=58-types --vp=android`. | 2026-10-22 |
| T8 | **Pipeline deletion guards** `restore_missing_tracked_files()` and the staged-deletion abort in `scripts/lesson_pipeline.py`; `ext/make_viewer.py` no longer clears `out/wn/*.js` before rewriting | 152 tracked generated files (`out/`, `site/build/`) went missing from the working tree at once, cause unknown (probably a concurrent session in the shared clone). A lesson commit must not carry unrelated deletions. | The cause of the mass deletion is found and removed. | `git ls-files -d` is empty after a full `check_all.sh` and `test:learn` run. | 2026-10-22 |
