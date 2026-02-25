# Solved Problems

## 2026-02-23 — Clone Lucumr header animation
- **Problem:** Needed to reproduce the animated header effect from `https://lucumr.pocoo.org/about/`.
- **Root cause:** Effect is shader-driven WebGL metaballs with hover-driven accent colors and canvas lifecycle/perf handling.
- **Solution:**
  - Extracted and adapted the header animation logic into `header-animation.js`.
  - Kept same shader uniforms/colors and hover timing.
  - Added canvas container + theme wiring in `index.html`.
  - Matched key layout sizing and palette behavior in `styles.css`.
- **Files:** `index.html`, `styles.css`, `header-animation.js`
- **Validation commands:** `node --check header-animation.js`

## 2026-02-23 — Port animation clone to React
- **Problem:** Needed same lucumr header animation but implemented in React.
- **Root cause:** Original implementation was plain JS with DOM-level lifecycle; React needed mount/unmount-safe effect setup and cleanup.
- **Solution:**
  - Bootstrapped Vite + React app.
  - Moved animation into `src/components/HeaderWaterEffect.jsx` with `useEffect` lifecycle and resource cleanup.
  - Kept shader, hover timing, visibility throttling, and DPR resize behavior.
  - Kept theme switching in `src/App.jsx` (light/dark/system).
- **Files:** `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/components/HeaderWaterEffect.jsx`, `styles.css`
- **Validation commands:** `pnpm build`; `npx playwright screenshot http://127.0.0.1:4173 /tmp/lucumr-react.png`

## 2026-02-23 — Shift header from water look to lava lamp
- **Problem:** Animation still read as ocean/water; needed distinct lava-lamp vibe.
- **Root cause:** Original shader palette/motion emphasized cool wave boundary and water pooling behavior.
- **Solution:**
  - Reworked fragment shader color system to warm magma palette.
  - Added convection-style drift, pooled floor bias, glow halo, and tube-like edge shaping.
  - Kept hover accent mechanic, restyled to neon pink superheat accents.
  - Adjusted page/header CSS to match retro lava-lamp mood.
- **Files:** `src/components/HeaderWaterEffect.jsx`, `styles.css`, `src/App.jsx`
- **Validation commands:** `pnpm build`

## 2026-02-23 — Make lava effect motion visibly non-water
- **Problem:** Visual feedback: effect looked recolored but motion still felt like original water shader.
- **Root cause:** Motion was still dominated by domain-noise drift, not lamp-like vertical convection cycles.
- **Solution:**
  - Replaced shader motion core with explicit blob trajectories.
  - Added multiple rising metaball layers with per-blob speed/wobble/size.
  - Added descending side cooling blobs and bottom heater pulse.
  - Added stronger tube/cap constraints so blobs detach, rise, cool, and recirculate.
- **Files:** `src/components/HeaderWaterEffect.jsx`
- **Validation commands:** `pnpm build`; `npx playwright screenshot http://127.0.0.1:4173 /tmp/lucumr-lava2.png`

## 2026-02-23 — Reduce blob size and overall header scale
- **Problem:** User feedback: lava pieces too large; overall sizing felt off.
- **Root cause:** Blob radius range and field thresholds produced too much merging; header container height too tall.
- **Solution:**
  - Reduced blob radii and vertical stretch in rising/cooling layers.
  - Increased bubble count while reducing per-bubble mass.
  - Raised field thresholds + lowered heater/cooling influence to prevent giant merged chunks.
  - Reduced header band height (`150px`, mobile `100px`).
- **Files:** `src/components/HeaderWaterEffect.jsx`, `styles.css`
- **Validation commands:** `pnpm build`; `npx playwright screenshot http://127.0.0.1:4173 /tmp/lucumr-lava-smaller.png`

## 2026-02-23 — Increase header band height after visual feedback
- **Problem:** After size reduction, the overall header strip looked too compressed/ugly.
- **Root cause:** Vertical canvas area was too short to let the new smaller blobs read cleanly.
- **Solution:**
  - Increased desktop header height to `210px`.
  - Increased mobile header height to `132px`.
  - Adjusted inset shadows to match new vertical depth.
- **Files:** `styles.css`
- **Validation commands:** `pnpm build`; `npx playwright screenshot http://127.0.0.1:4173 /tmp/lucumr-lava-taller.png`

## 2026-02-23 — Build one page per animation idea
- **Problem:** Needed separate pages/views for each animation concept instead of single effect iteration.
- **Root cause:** Existing app focused on one animation + iterative tweaks; no concept switching architecture.
- **Solution:**
  - Rebuilt app shell as a concept lab with a left nav and one active concept panel.
  - Added hash-addressable pages (`#lava-lamp`, `#ferrofluid`, etc.) so each idea has its own direct URL.
  - Introduced shared canvas runtime hook (`useRafCanvas`) for consistent lifecycle/perf behavior.
  - Implemented 9 additional animated canvases and kept lava-lamp as concept #1.
- **Files:** `src/App.jsx`, `src/hooks/useRafCanvas.js`, `src/effects/*.jsx`, `styles.css`
- **Validation commands:** `pnpm build`; `npx playwright screenshot http://127.0.0.1:4173 /tmp/lucumr-ideas-default.png`; `npx playwright screenshot http://127.0.0.1:4173/#pixel-goo /tmp/lucumr-ideas-pixel.png`

## 2026-02-23 — Add dedicated page for original copied animation
- **Problem:** Concept lab lacked a dedicated page for the original lucumr animation that kicked off the exercise.
- **Root cause:** Lava-lamp variant replaced the initial effect in the main slot; no separate original component existed.
- **Solution:**
  - Added `LucumrOriginalEffect.jsx` with the original shader logic/hover behavior.
  - Added new hash page `#lucumr-original` as first concept in `App.jsx`.
  - Scoped lava panel styling to `header-image--lava` so original panel stays visually neutral.
  - Switched stage sizing from `min-height` to explicit `height` so wrapped header components fill the panel and actually render visibly.
- **Files:** `src/effects/LucumrOriginalEffect.jsx`, `src/App.jsx`, `src/components/HeaderWaterEffect.jsx`, `styles.css`
- **Validation commands:** `pnpm build`; `npx playwright screenshot http://127.0.0.1:4173/#lucumr-original /tmp/lucumr-ideas-original.png`

## 2026-02-23 — Expand concept lab with more pages
- **Problem:** Needed additional concept pages beyond the initial set.
- **Root cause:** Idea catalog too small for comparative exploration and iteration.
- **Solution:**
  - Added `#chromatic-caustics` (pool-light ribbons + drifting light wells).
  - Added `#circuit-pulse` (animated pulse lanes on bent grid).
  - Added `#rain-window` (rain streaks + neon city bokeh).
  - Added `#star-warp` (depth starfield with pointer-steered vanishing point).
  - Extended nav list and enabled internal nav scroll to keep UX usable with longer list.
- **Files:** `src/App.jsx`, `src/effects/ChromaticCausticsEffect.jsx`, `src/effects/CircuitPulseEffect.jsx`, `src/effects/RainWindowEffect.jsx`, `src/effects/StarWarpEffect.jsx`, `styles.css`
- **Validation commands:** `pnpm build`; `npx playwright screenshot http://127.0.0.1:4173/#chromatic-caustics /tmp/lucumr-ideas-caustics.png`; `npx playwright screenshot http://127.0.0.1:4173/#circuit-pulse /tmp/lucumr-ideas-circuit.png`; `npx playwright screenshot http://127.0.0.1:4173/#rain-window /tmp/lucumr-ideas-rain.png`; `npx playwright screenshot http://127.0.0.1:4173/#star-warp /tmp/lucumr-ideas-warp.png`

## 2026-02-23 — Add another wave of concept animations
- **Problem:** User requested even more animation pages after the 15-concept set.
- **Root cause:** Catalog still limited for broad style exploration.
- **Solution:**
  - Added `#prism-kaleidoscope` (mirrored shard geometry + neon gradients).
  - Added `#ember-swarm` (convection-driven ember particles with pointer heat focus).
  - Added `#cloud-chamber` (moonlit layered cloud motion).
  - Added `#matrix-glyph-rain` (glyph rain columns with terminal-style trails).
  - Wired new imports + metadata in `App.jsx` so routes are directly selectable/permalinked.
- **Files:** `src/App.jsx`, `src/effects/PrismKaleidoscopeEffect.jsx`, `src/effects/EmberSwarmEffect.jsx`, `src/effects/CloudChamberEffect.jsx`, `src/effects/MatrixGlyphRainEffect.jsx`
- **Validation commands:** `pnpm build`; `npx playwright screenshot http://127.0.0.1:4173/#prism-kaleidoscope /tmp/lucumr-ideas-prism.png`; `npx playwright screenshot http://127.0.0.1:4173/#ember-swarm /tmp/lucumr-ideas-ember.png`; `npx playwright screenshot http://127.0.0.1:4173/#cloud-chamber /tmp/lucumr-ideas-cloud.png`; `npx playwright screenshot http://127.0.0.1:4173/#matrix-glyph-rain /tmp/lucumr-ideas-matrix.png`

## 2026-02-23 — Add third wave of concept animations
- **Problem:** User asked to keep expanding the concept catalog.
- **Root cause:** Even after 19 pages, there was room for broader stylistic coverage (retro/futurist/UI-instrument/paper-cut looks).
- **Solution:**
  - Added `#synthwave-grid` (retro horizon + animated perspective lanes).
  - Added `#liquid-marble` (multi-frequency marbling ribbons).
  - Added `#radar-sweep` (scope cone + pulsing blips).
  - Added `#paper-cut-waves` (layered cutout hills with parallax motion).
  - Wired imports and metadata in `App.jsx` so all new routes are selectable/permalinked.
- **Files:** `src/App.jsx`, `src/effects/SynthwaveGridEffect.jsx`, `src/effects/LiquidMarbleEffect.jsx`, `src/effects/RadarSweepEffect.jsx`, `src/effects/PaperCutWavesEffect.jsx`
- **Validation commands:** `pnpm build`; `npx playwright screenshot http://127.0.0.1:4173/#synthwave-grid /tmp/lucumr-ideas-synthwave.png`; `npx playwright screenshot http://127.0.0.1:4173/#liquid-marble /tmp/lucumr-ideas-marble.png`; `npx playwright screenshot http://127.0.0.1:4173/#radar-sweep /tmp/lucumr-ideas-radar.png`; `npx playwright screenshot http://127.0.0.1:4173/#paper-cut-waves /tmp/lucumr-ideas-paper.png`

## 2026-02-24 — Publish subdirectory as standalone public repo
- **Problem:** Needed a public GitHub repo containing only `lucumr-website`, not the full monorepo.
- **Root cause:** Project currently lives as a subdirectory inside a larger repository.
- **Solution:**
  - Kept local folder structure unchanged.
  - Renamed package name to `motion-concept-lab` for public identity.
  - Prepared to publish with `git subtree split --prefix=lucumr-website` and push split history to new public repo.
- **Files:** `package.json`, `CHANGELOG.md`, `solved-problems.md`
- **Validation commands:** `pnpm build`; `git subtree split --prefix=lucumr-website`

## 2026-02-24 — Publish site to Cloudflare Workers
- **Problem:** Needed production hosting for the concept lab on Cloudflare Workers.
- **Root cause:** Project had no Workers runtime config or deploy pipeline.
- **Solution:**
  - Added `wrangler.toml` with Workers name, module entrypoint, and static assets binding.
  - Added `worker.js` that serves built static assets from `env.ASSETS`.
  - Added scripts and dependency wiring in `package.json` (`cf:dev`, `deploy:dry`, `deploy`, `wrangler`).
  - Built and deployed with `pnpm run deploy`.
  - Resolved deploy command collision (`pnpm deploy` vs script) by using `pnpm run deploy`.
- **Files:** `wrangler.toml`, `worker.js`, `package.json`, `pnpm-lock.yaml`, `CHANGELOG.md`, `solved-problems.md`
- **Validation commands:** `pnpm deploy:dry`; `pnpm run deploy`; `wrangler deployments list --name motion-concept-lab`

## 2026-02-25 — Add public-facing README + publish hygiene
- **Problem:** Public repo lacked onboarding docs and had local Wrangler state risk.
- **Root cause:** No `README.md` had been added after split publishing; `.wrangler/` not ignored locally.
- **Solution:**
  - Added `README.md` with live URL, stack, setup, deployment, scripts, and all route IDs.
  - Updated `.gitignore` to ignore `.wrangler/`.
- **Files:** `README.md`, `.gitignore`, `CHANGELOG.md`, `solved-problems.md`
- **Validation commands:** `pnpm build`
