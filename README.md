# BreakPoint Studio

A colorful, soft-pastel responsive design playground for testing, resizing, and comparing websites across 165+ accurate mobile, tablet, laptop, and desktop viewports.

## Features

- **Hardware-accurate device frames** — Switch between realistic metallic device bezels (phone with Dynamic Island, tablet, laptop with lid/lip, desktop monitor), a clean browser window chrome, or a bare frameless viewport.
- **Multi-device compare wall** — Inspect up to 6 viewports side by side simultaneously with curated packs (`Core Trio`, `Mobile Fleet`, `Apple Suite`, `Breakpoints`) and independent rotate, reload, and focus controls.
- **Fluid pointer drag handles & live rulers** — Resize width, height, or both axes smoothly with pointer capture, snap magnetically to Tailwind CSS breakpoints (`sm`, `md`, `lg`, `xl`, `2xl`), and jump directly to preset widths from the ruler strip.
- **Built-in interactive demo** — Launch the embedded *Bloom Studio* showcase (`bloom.studio`) instantly with zero CORS or `X-Frame-Options` restrictions to test resizing and comparison offline.
- **Smart URL omnibox & history** — Automatically uses `http://` for `localhost`, `127.0.0.1`, LAN IPs, and `.local` dev servers while defaulting to `https://` for public domains.
- **Shareable QA snapshots** — Copy a single link encoding target URL, device preset, view mode, frame style, orientation, and compare wall selection.
- **Themes & pastel moods** — Soft Pastel Light (default) and Twilight Velvet dark modes plus 6 tri-color pastel moods (*Pastel Prism*, *Cotton Candy*, *Mint Breeze*, *Peach Sorbet*, *Lavender Haze*, *Sage Meadow*).
- **Accessible & keyboard-first** — Native `<dialog>` modals, polite `aria-live` status toasts, skip link, `prefers-reduced-motion` support, and single-key shortcuts.

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl` / `Cmd` + `K` | Open Quick Command Palette |
| `/` | Focus Website URL omnibox |
| `R` | Rotate Portrait ↔ Landscape |
| `G` | Toggle Single ↔ Multi-Device Compare |
| `F` | Cycle Frame Style (Bezel / Browser / Bare) |
| `M` | Toggle Breakpoint Ruler Bar |
| `L` | Reload Preview Frame(s) |
| `D` | Toggle Dark ↔ Light Mode |
| `?` | Show Keyboard Shortcuts |
| `Esc` | Close Active Dialog |

## Development

```bash
npm install
npm run dev
```

Build and verify for production:

```bash
npm run lint
npm run build
```

## Notes on Blocked Sites

Some production websites send `X-Frame-Options` or CSP `frame-ancestors` headers that prevent iframe embedding. BreakPoint Studio defaults to **Direct mode** (ideal for `localhost` and embed-friendly sites) and lets you configure a custom CORS proxy prefix in **Settings & Proxy**.
