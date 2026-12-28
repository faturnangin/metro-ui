# metro/ui

A modern **Metro / Swiss-editorial** component library inspired by **shadcn/ui** and **Unswitch**, built with **Tailwind CSS v4** and **Inter Variable**.

## Architecture (Single Source of Truth)

- **One Documentation Site (`src/docs/`):** Browse all 14+ components and blocks with interactive **Preview | Code** tabs for **React (TSX)**, **Plain HTML**, and **CLI**.
- **Shared Styles (`src/styles/`):** `tokens.css` + `metro.css` power both React and Plain HTML (Light/Dark, **Flat / Flat 3D**, **Background Blur**, and **8 Palettes**).
- **Plain HTML Starter Kit (`html/`):**
  - `html/metro-ui.css` — compiled Tailwind CSS v4 + Metro component classes.
  - `html/metro-vanilla.js` — zero-dependency JS helper for interactive components & theme switchers.
  - `html/starter.html` — minimal copy-paste starter page.

## Quick Start

```bash
npm install
npm run dev
```

- **Component Library & Docs:** `http://localhost:5173/`
- **Plain HTML Starter:** `http://localhost:5173/html/starter.html`

## Copy-Paste Registry CLI

```bash
node scripts/add.mjs list
node scripts/add.mjs button card calendar
```

## Build

```bash
npm run build
```

Compiles `src/styles/metro.css` into `html/metro-ui.css` and builds `dist/`.
