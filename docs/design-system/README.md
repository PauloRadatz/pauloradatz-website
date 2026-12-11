# Design System 3.0 — Poli-USP Edition (Visual Reference)

Standalone visual reference and component showcase extracted from `design_system_poli.html` for `pauloradatz.me`.

> **Note:** This directory is documentation/reference only and is **not deployed** to Cloudflare Pages. The live website uses the self-contained, zero-CDN production stylesheet and script in `public/assets/css/poli-design-system.css` and `public/assets/js/poli-design-system.js` with self-hosted variable fonts in `public/assets/fonts/`.

## Files

- `design_system_poli.html` — Live component, typography, color, icon, and motion showcase (uses CDN fonts/icons and the reference files below).
- `tailwind-config.js` — Tailwind CDN theme configuration (`poli` blue scale, `poli-base`, `poli-yellow`, `Inter` / `JetBrains Mono` / `Space Grotesk`, animations, and 3D transform utilities).
- `poli-design-system.css` — Reference CSS custom properties and motion/component helpers.
- `poli-design-system.js` — Reference scroll reveal `IntersectionObserver`, initial hero reveal, and `.flashlight-card` pointer tracking.

## Core Tokens

| Role | Token | Hex |
| --- | --- | --- |
| Architectural Base | `poli-base` / `--poli-base` | `#EEF0F8` |
| Dominant (Poli-USP Blue) | `poli-900` / `--poli-900` | `#12107E` |
| Deep Blue | `poli-950` / `--poli-950` | `#0B0954` |
| Neutral Accent | `poli-400` / `--poli-400` | `#626EA8` |
| Grid / Hairline Border | `poli-300` / `--poli-300` | `#AEBAE0` |
| Surface | `white` | `#FFFFFF` |
| Accent (Poli-USP Yellow) | `poli-yellow` / `--poli-yellow` | `#FCF101` |

## Viewing the Showcase

Open `docs/design-system/design_system_poli.html` directly in a browser (or serve the repository root locally) to inspect tokens, typography, and motion components.
