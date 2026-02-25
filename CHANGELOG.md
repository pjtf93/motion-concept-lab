# CHANGELOG

## session-2026-02-23T15:44:17+01:00
- Added `index.html` with header canvas, theme toggle, and demo content.
- Added `styles.css` with matching header band sizing and color variables for light/dark/system themes.
- Added `header-animation.js` with copied/adapted WebGL metaball animation from `lucumr.pocoo.org` header effect (hover accent, visibility throttling, resize handling).

## session-2026-02-23T15:50:17+01:00
- Converted demo to React + Vite (`package.json`, `vite.config.js`, `src/main.jsx`).
- Added `src/App.jsx` and `src/components/HeaderWaterEffect.jsx` (React WebGL header effect component).
- Updated `index.html` and `styles.css` for React mount + same visual behavior.
- Added `.gitignore` (`node_modules/`, `dist/`, `.DS_Store`).
- Installed dependencies with `pnpm`; validated with `pnpm build` and Playwright screenshot.

## session-2026-02-23T15:58:36+01:00
- Restyled header animation shader to lava-lamp aesthetic (`src/components/HeaderWaterEffect.jsx`).
- Updated theme palette and page/header treatment for retro warm glow (`styles.css`).
- Updated copy in `src/App.jsx` to reflect lava-lamp interaction.
- Validated with `pnpm build`.

## session-2026-02-23T16:12:44+01:00
- Reworked shader motion model from noise drift to explicit lava-lamp convection loops in `src/components/HeaderWaterEffect.jsx`.
- Added rising blob layers, descending cooling blobs, heater pulse, and tube/cap constraints so movement reads as lava, not water.
- Kept hover accent behavior; now tied to rising hot pockets.
- Validated with `pnpm build` and Playwright screenshot.

## session-2026-02-23T16:15:29+01:00
- Tuned lava blob scale/motion in `src/components/HeaderWaterEffect.jsx` to smaller pieces (smaller radii, higher thresholds, reduced merging).
- Increased micro-bubble count and adjusted convection speeds/wobble for finer movement.
- Tightened header height in `styles.css` from `170px` to `150px` (mobile `118px` -> `100px`).
- Validated with `pnpm build` and updated screenshot.

## session-2026-02-23T16:17:19+01:00
- Increased lava header band height in `styles.css` from `150px` to `210px` for better proportions.
- Increased mobile header height from `100px` to `132px`.
- Rebalanced inset shadow depth to fit taller header.
- Validated with `pnpm build` and updated screenshot.

## session-2026-02-23T16:29:22+01:00
- Reworked app into an animation concept lab with one hash-addressable page/state per idea (`src/App.jsx`, `styles.css`).
- Added shared `useRafCanvas` hook for throttled canvas animation, resize handling, visibility pause, and optional pointer tracking (`src/hooks/useRafCanvas.js`).
- Added nine new effect components: ferrofluid, neon plasma, ink water, molten metal, aurora ribbon, topographic dunes, pixel goo, bioluminescent plankton, heat haze (`src/effects/*.jsx`).
- Kept/refit existing lava-lamp effect as concept #1.
- Validated with `pnpm build` and Playwright screenshots (`/tmp/lucumr-ideas-default.png`, `/tmp/lucumr-ideas-pixel.png`).

## session-2026-02-23T16:33:17+01:00
- Added explicit "Lucumr Original Water Header" page/state to concept lab (`#lucumr-original`) in `src/App.jsx`.
- Added `src/effects/LucumrOriginalEffect.jsx` as a direct React/WebGL port of the original copied shader animation.
- Kept lava effect as separate page and scoped lava-specific panel styling (`src/components/HeaderWaterEffect.jsx`, `styles.css`).
- Fixed stage sizing in `styles.css` (`min-height` -> explicit `height`) so wrapped WebGL header effects render full panel.
- Updated concept count copy and validated with `pnpm build` + screenshot.

## session-2026-02-23T16:44:28+01:00
- Added 4 new concept pages/states in `src/App.jsx`: `#chromatic-caustics`, `#circuit-pulse`, `#rain-window`, `#star-warp`.
- Added new effect components: `ChromaticCausticsEffect.jsx`, `CircuitPulseEffect.jsx`, `RainWindowEffect.jsx`, `StarWarpEffect.jsx`.
- Updated navigation panel behavior in `styles.css` with internal scroll for long concept lists (`max-height` + `overflow`).
- Validated with `pnpm build` and Playwright screenshots for all four new routes.

## session-2026-02-23T17:11:38+01:00
- Added 4 additional concept pages/states in `src/App.jsx`: `#prism-kaleidoscope`, `#ember-swarm`, `#cloud-chamber`, `#matrix-glyph-rain`.
- Added new effect components: `PrismKaleidoscopeEffect.jsx`, `EmberSwarmEffect.jsx`, `CloudChamberEffect.jsx`, `MatrixGlyphRainEffect.jsx`.
- Updated import wiring and concept list metadata (title/blurb/tip) for the new routes.
- Validated with `pnpm build` and Playwright screenshots for new routes.

## session-2026-02-23T17:21:15+01:00
- Added 4 more concept pages/states in `src/App.jsx`: `#synthwave-grid`, `#liquid-marble`, `#radar-sweep`, `#paper-cut-waves`.
- Added new effect components: `SynthwaveGridEffect.jsx`, `LiquidMarbleEffect.jsx`, `RadarSweepEffect.jsx`, `PaperCutWavesEffect.jsx`.
- Updated concept metadata and route wiring for new ideas.
- Validated with `pnpm build` and Playwright screenshots for each new route.

## session-2026-02-24T18:19:00+01:00
- Renamed package identifier in `package.json` to `motion-concept-lab` for public repo naming.
- Prepared standalone publish flow for `lucumr-website` as a public GitHub repository.

## session-2026-02-24T18:34:49+01:00
- Added Cloudflare Workers deployment config: `wrangler.toml` + `worker.js` (static asset worker binding `ASSETS`).
- Added deploy scripts in `package.json`: `cf:dev`, `deploy:dry`, `deploy`.
- Added `wrangler` dev dependency and updated lockfile.
- Deployed to Workers successfully via `pnpm run deploy`.
- Active Workers URL: `https://motion-concept-lab.pjtf93.workers.dev`.

## session-2026-02-25T10:51:27+01:00
- Added `README.md` with project overview, stack, local dev, Cloudflare deploy flow, route catalog, and extension guide.
- Updated `.gitignore` to ignore `.wrangler/` local state.
- Prepared commit + push flow for public repo sync.
