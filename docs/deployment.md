# Deploying to Cloudflare (Workers Static Assets)

This repository is a zero-build static site configured for **Cloudflare Workers Static Assets** via `wrangler.jsonc`, serving all files from `public/`.

## 1. Connect GitHub in the Cloudflare Dashboard

1. Open the **Cloudflare Dashboard** → **Workers & Pages** → **+ Create application** → **Import a repository**.
2. Select `PauloRadatz/pauloradatz-website`.
3. Cloudflare automatically reads `wrangler.jsonc` (`name: "pauloradatz-website"`, `assets.directory: "./public"`).
   - Leave **Build command** empty (no build step is required).
   - Keep **Path** as `/`.
4. Click **Deploy**.

Cloudflare will automatically:
- Deploy `main` to `https://pauloradatz-website.<your-subdomain>.workers.dev` and generate preview URLs for branches and pull requests.
- Serve all static asset requests for free with unlimited requests.
- Apply HTTP security and cache headers from `public/_headers`.
- Execute `301` edge redirects from `public/_redirects`.
- Serve `public/404.html` with an HTTP `404` status for unknown paths (`not_found_handling: "404-page"`).

*(Note: Classic **Cloudflare Pages** is also compatible — just leave Build command empty and set Build output directory to `public`.)*

## 2. Optional: Local & CLI Deploys with Wrangler

If you have Node.js installed and want to preview or deploy from the terminal:

```bash
npx wrangler dev
npx wrangler deploy
```

## 3. Custom Domain & Canonical Redirects

When you are ready to point your custom domain (e.g., `pauloradatz.me`):

1. Add the apex domain (`pauloradatz.me`) and `www.pauloradatz.me` under your project's **Settings → Domains & Routes → + Add → Custom domain**.
2. Configure a Cloudflare **Single Redirect** (or Bulk Redirect) at the zone level to redirect `www.pauloradatz.me/*` → `https://pauloradatz.me/$1` (`301`). Domain-level redirects are handled in the Cloudflare Dashboard rather than `_redirects`.

## 4. Pre-Launch Checklist (Moving from Private Preview to Public)

This repository is currently configured for **private preview / staging**. Before replacing the live Squarespace site publicly:

- [ ] **Allow search engine indexing:**
  - Update `public/robots.txt` from `Disallow: /` to `Allow: /`.
  - Remove `X-Robots-Tag: noindex, nofollow` from `public/_headers`.
  - Remove `<meta name="robots" content="noindex,nofollow">` from all content pages in `public/` (keep it on `public/404.html`).
  - Add `public/sitemap.xml` listing canonical public URLs.
- [ ] **Remove preview footer labels:**
  - Remove `<span class="preview">Private preview</span>` and `<span class="preview">Prévia privada</span>` from the `<footer>` of content pages.
- [ ] **Replace Radatz Academy BR preview URLs:**
  - Replace `https://radatz-academy-br-preview.remotekrill7.chatgpt.site` with the final production URL in:
    - `public/_redirects`
    - `public/index.html`
    - `public/pt/index.html`
    - `public/pt/recursos/index.html`
    - `public/cursos-proprios/index.html`
- [ ] **Review content & external links:**
  - Check the YouTube playlist embed on `public/iniciandoopendss/index.html` (`https://www.youtube-nocookie.com/embed/videoseries` is missing a `?list=...` playlist ID).
  - Verify all Hotmart course trial and checkout links.
- [ ] **Run validation:**
  - Run `python scripts/check_site.py` and confirm zero errors.
