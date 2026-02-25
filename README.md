# motion-concept-lab

Animation concept gallery. React + Vite. Mix of Canvas 2D and WebGL shader demos. Hash-routed pages (`#idea-id`) for quick browsing.

Live: https://motion-concept-lab.pjtf93.workers.dev

## Stack

- React 19
- Vite 7
- Canvas 2D + WebGL/GLSL
- Cloudflare Workers (static assets + lightweight worker)
- pnpm + Wrangler

## Quick start

```bash
pnpm install
pnpm dev
```

Build preview:

```bash
pnpm build
pnpm preview
```

## Cloudflare deploy

Dry run:

```bash
pnpm deploy:dry
```

Deploy:

```bash
pnpm run deploy
```

Config files:

- `wrangler.toml`
- `worker.js`

## Routes / concepts

- `#lucumr-original`
- `#lava-lamp`
- `#ferrofluid`
- `#neon-plasma`
- `#ink-water`
- `#molten-metal`
- `#aurora-ribbon`
- `#topographic-dunes`
- `#pixel-goo`
- `#bioluminescent`
- `#heat-haze`
- `#chromatic-caustics`
- `#circuit-pulse`
- `#rain-window`
- `#star-warp`
- `#prism-kaleidoscope`
- `#ember-swarm`
- `#cloud-chamber`
- `#matrix-glyph-rain`
- `#synthwave-grid`
- `#liquid-marble`
- `#radar-sweep`
- `#paper-cut-waves`

## Add a new concept

1. Create effect component in `src/effects/`.
2. Import in `src/App.jsx`.
3. Add entry in `IDEAS` array (`id`, `title`, `blurb`, `tip`, `Component`).
4. Run `pnpm build`.

## Scripts

- `pnpm dev`
- `pnpm build`
- `pnpm preview`
- `pnpm cf:dev`
- `pnpm deploy:dry`
- `pnpm run deploy`
