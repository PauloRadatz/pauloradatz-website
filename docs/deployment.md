# Deploying to Cloudflare Pages

This repository is structured as a zero-build static site whose deployable output lives directly in `public/`.

## 1. Connect GitHub to Cloudflare Pages

1. Open the **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select the `PauloRadatz/pauloradatz-website` repository.
3. Configure the build settings:

| Setting | Value |
| --- | --- |
| **Production branch** | `main` |
| **Framework preset** | `None` |
| **Build command** | *(leave blank)* |
| **Build output directory** | `public` |
| **Root directory** | `/` *(default)* |

4. Click **Save and Deploy**.

Cloudflare Pages will automatically:
- Deploy `main` to production and generate preview URLs for every feature branch and pull request.
- Apply HTTP security and cache headers from `public/_headers`.
- Execute 301 edge redirects from `public/_redirects`.
- Serve `public/404.html` with an HTTP `404` status for unknown paths (disabling SPA fallback mode).

## 2. Optional: Local & CLI Deploys with Wrangler

A `wrangler.jsonc` file is intentionally **not** committed so that Git-connected Cloudflare Pages projects never fail with a project-name mismatch error.

If you want to preview or deploy via Wrangler CLI:

```bash
cp wrangler.example.jsonc wrangler.jsonc
# Edit "name" inside wrangler.jsonc to match your Cloudflare Pages project name
npx wrangler pages dev
npx wrangler pages deploy
```

## 3. Custom Domain & Canonical Redirects

When you are ready to point your custom domain (e.g., `pauloradatz.me`):

1. Add the apex domain (`pauloradatz.me`) and `www.pauloradatz.me` under **Pages project → Custom domains**.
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
