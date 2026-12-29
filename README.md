# metro/ui

> A modern **Metro / Swiss-editorial** UI component library inspired by **shadcn/ui** and **Unswitch**, built with **Tailwind CSS v4** and **Inter Variable** — compatible with both **React** and **Plain HTML**.

**Live Documentation:** [https://faturnangin.github.io/metro-ui/](https://faturnangin.github.io/metro-ui/)  
**Plain HTML Starter:** [https://faturnangin.github.io/metro-ui/html/starter.html](https://faturnangin.github.io/metro-ui/html/starter.html)

---

## Features

- **Dual-Stack Parity:** Single CSS source of truth (`tokens.css` + `metro.css`) powering **React** components and **Plain HTML** templates equally.
- **Flat & Flat 3D Modes:** Toggle crisp zero-elevation planes or subtle tactile specular bevels (`data-depth="flat" | "flat3d"`).
- **Frosted Background Blur:** Native `backdrop-filter` glass surfaces, sticky navbar, popovers, dropdowns, and modals (`data-blur="on" | "off"`).
- **Light / Dark Theme & 8 Palettes:** `blue`, `teal`, `green`, `amber`, `rose`, `plum`, `violet`, and `graphite` — persisted automatically in `localStorage` with zero flash.
- **Windows Metro Motion System:** 3D tilt-press (`Win8TiltTile`), dual-face `rotateX` flip tiles (`metro-flip`), sweeping 5-dot progress loader (`MetroLoader`), infinite marquee, staggered tile cascade, and scroll-reveal (`MetroSection`).
- **Inter Variable Typography:** Bundled locally via `@fontsource-variable/inter` (weights `100–900`, including ultra-light `200`/`240` display weights).
- **Copy-Paste Registry CLI:** Add only the components you need into your project.

---

## Installation — React (Vite / Next.js)

### 1. Copy components using the CLI

```bash
# List all available components and blocks
node scripts/add.mjs list

# Copy selected components into your project (default: ./components/metro)
node scripts/add.mjs button card table win8-tilt-tile modal

# Or specify a custom output directory
node scripts/add.mjs button card --out ./src/components/ui
```

### 2. Install peer dependencies

```bash
npm install tailwindcss @fontsource-variable/inter lucide-react
```

### 3. Import styles & font in your root entry

```tsx
import '@fontsource-variable/inter';
import './styles/metro.css';
```

### 4. Wrap your app with `ThemeProvider`

```tsx
import { ThemeProvider, Button, Tile, Win8TiltTile } from './components/metro';

export default function App() {
  return (
    <ThemeProvider defaultTheme="light" defaultDepth="flat3d" defaultBlur="on" defaultPalette="blue">
      <Win8TiltTile variant="accent" className="p-6 max-w-sm">
        <h3 className="text-2xl font-light">Hello Metro</h3>
        <Button variant="secondary" size="sm" className="mt-4">
          Get started
        </Button>
      </Win8TiltTile>
    </ThemeProvider>
  );
}
```

---

## Installation — Plain HTML (Zero React)

Copy **`html/metro-ui.css`** and **`html/metro-vanilla.js`** into your project folder (or start from **`html/starter.html`**).

```html
<!doctype html>
<html lang="en" data-theme="light" data-depth="flat3d" data-blur="on" data-palette="blue">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My Metro UI Page</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="./metro-ui.css" />
  </head>
  <body class="bg-[var(--bg)] text-[var(--ink)] p-8">
    <div class="metro-tile metro-tile-accent p-6 max-w-sm" data-win8-tilt>
      <h1 class="text-2xl font-light">Hello Metro HTML</h1>
      <button type="button" class="metro-btn metro-btn-secondary mt-4" onclick="MetroUI.toast('It works!')">
        Click me
      </button>
    </div>

    <script src="./metro-vanilla.js"></script>
  </body>
</html>
```

### Vanilla JS API (`window.MetroUI`)

| Method | Description |
|---|---|
| `MetroUI.toggleTheme()` / `setTheme('light' \| 'dark')` | Switch Light / Dark mode (saved to `localStorage`). |
| `MetroUI.setDepth('flat' \| 'flat3d')` | Switch Flat / Flat 3D surface mode. |
| `MetroUI.setBlur('on' \| 'off')` / `toggleBlur()` | Enable or disable frosted background blur. |
| `MetroUI.setPalette('blue' \| 'teal' \| 'green' \| 'amber' \| 'rose' \| 'plum' \| 'violet' \| 'graphite')` | Switch accent color palette. |
| `MetroUI.toast('Message')` | Show bottom floating notification toast. |

---

## Global Theming Attributes

Set directly on `<html>`:

| Attribute | Values |
|---|---|
| `data-theme` | `light` \| `dark` |
| `data-depth` | `flat` \| `flat3d` |
| `data-blur` | `on` \| `off` |
| `data-palette` | `blue` \| `teal` \| `green` \| `amber` \| `rose` \| `plum` \| `violet` \| `graphite` |

---

## Included Components & Blocks

- **Components:** `Button` (with Lucide & spinning icons), `Card` (Live Tiles & Approval Card), `Form and input` (Input, Select, SearchableSelect, Textarea, Checkbox, RadioGroup, Switch), `Carousel`, `Spinner` (+ Windows Metro 5-Dot Progress), `Tab`, `Scroll area`, `Calendar` (Month/Year, Date Range, DateTime), `Collapsible`, `Dropdown`, `Slider`, `Avatar`, `Accordion`, `Toast`, `Modal & Popover`, `Badge & Kbd`, `Table` (with Pagination), `Win8 Tilt Tile`, `Flip Tile (3D)`, `Marquee`, `MetroLoader`, `MetroSection`.
- **Blocks:** `Windows 8 Start Screen`, `Analytics Dashboard`, `Settings & Control Center`, `Catchup Approvals Workspace`, `AI Workflow Pipeline`.

---

## Local Development & Build

```bash
npm install
npm run dev      # http://localhost:5173/
npm run build    # Compiles html/metro-ui.css + builds dist/
```

## License

MIT © [faturnangin](https://github.com/faturnangin)
