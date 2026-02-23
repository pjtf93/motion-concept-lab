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
