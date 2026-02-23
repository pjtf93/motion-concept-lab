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
