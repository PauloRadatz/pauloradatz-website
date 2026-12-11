# Paulo Radatz · Personal Website

Bilingual (English / Portuguese) static website for OpenDSS courses, Python toolkits, videos, workshops, and power systems resources, built with the zero-CDN **Poli-USP Design System 3.0** and configured for **Cloudflare Workers Static Assets**.

## Quick Start

No build step or Node.js installation is required. Python 3 is only needed for local preview and validation scripts.

### Local preview (mirrors Cloudflare static routing)

```bash
python scripts/serve.py
```

Open `http://127.0.0.1:8000/` in your browser. The preview server applies `public/_redirects`, `public/_headers`, clean trailing-slash URLs, and `public/404.html`.

### Validate links, assets, and Cloudflare config

```bash
python scripts/check_site.py
```

The same validation runs automatically in GitHub Actions (`.github/workflows/ci.yml`) on every push and pull request.

## Repository Structure

```text
.
├── .github/workflows/ci.yml   # Automated link, asset, and config validation
├── docs/
│   ├── deployment.md          # Cloudflare deployment guide & pre-launch checklist
│   └── design-system/         # Poli-USP Design System 3.0 visual showcase (reference only)
├── public/                    # Static site deploy root (configured in wrangler.jsonc)
│   ├── _headers               # Edge security, preview noindex, and cache headers
│   ├── _redirects             # Edge 301 redirects for legacy & Academy aliases
│   ├── 404.html               # Bilingual custom 404 page
│   ├── favicon.svg            # PR monogram SVG favicon
│   ├── robots.txt             # Search indexing rules (currently private preview)
│   ├── index.html             # English homepage (/)
│   ├── assets/
│   │   ├── css/               # Unified zero-CDN stylesheet
│   │   ├── fonts/             # Self-hosted Inter & JetBrains Mono variable fonts
│   │   ├── images/            # Deduplicated, semantically named media assets
│   │   └── js/                # Progressive-enhancement runtime script
│   ├── pt/                    # Portuguese homepage, about, and resources
│   └── ...                    # Content routes (clean URLs matching legacy slugs)
├── scripts/
│   ├── check_site.py          # Zero-dependency integrity validator
│   └── serve.py               # Local Cloudflare-compatible dev server
└── wrangler.jsonc             # Cloudflare Workers Static Assets configuration
```

## Cloudflare Integration

`wrangler.jsonc` configures Cloudflare automatically to serve `public/` as a zero-build static site (`assets.directory: "./public"`, `html_handling: "auto-trailing-slash"`, `not_found_handling: "404-page"`).

Connect this repository in **Cloudflare Dashboard → Workers & Pages → + Create application → Import a repository** and click **Deploy**.

See [docs/deployment.md](docs/deployment.md) for custom domains, optional Wrangler CLI usage, and the full pre-launch checklist (switching from private preview to public indexing, updating Radatz Academy BR links, and verifying embeds).
