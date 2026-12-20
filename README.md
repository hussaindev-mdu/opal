# OPAL Scales · Wellworth Electronics website

Multi-page demo site for OPAL Scales, built with React 18, Vite, TypeScript, Tailwind CSS, react-router-dom v6, Framer Motion and a single three.js hero. Deploys to GitHub Pages.

## Local development

```bash
npm install
npm run dev            # http://localhost:5173/<REPO_NAME>/
npm run build          # type-check + production build into dist/
npm run preview        # serve dist/ locally
npm run qa             # Playwright checks against the built site (after npm run build)
```

Install the browser once for QA: `npx playwright install chromium`.

## Repo setup (first time)

1. Create a GitHub repository. The name matters: it becomes the URL path (`https://<user>.github.io/<REPO_NAME>/`).
2. Push this project to the `main` branch.
3. In the repository, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Set the repository variable so the build knows its base path: **Settings → Secrets and variables → Actions → Variables → New repository variable**, name `REPO_NAME`, value = your repo name. If you skip this, the workflow uses the repository name automatically.
5. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and deploys.

Live URL format: `https://<github-user>.github.io/<REPO_NAME>/`

For local builds that should match production, run `REPO_NAME=<repo> npm run build`.

## Deep links and refresh

GitHub Pages does not rewrite unknown paths to `index.html`. Two pieces fix this:
- `public/404.html` redirects any missing path into the app (the `spa-github-pages` approach, `pathSegmentsToKeep = 1`).
- The matching decode script in `index.html` restores the original path.

Together, `/products/bench-scales` works on a hard refresh and when shared directly.

## Switching to a custom domain later

1. Add a `public/CNAME` file containing your domain, for example `www.opalscales.example`.
2. Point the domain's DNS to GitHub Pages (follow GitHub's Pages custom-domain docs).
3. Change the base path to root. In `vite.config.ts`, set `base: '/'` (or run the build with `BASE_PATH=/`), and in the workflow leave `REPO_NAME` unused.
4. Remove the `pathSegmentsToKeep` logic only if you later move off GitHub Pages. Keeping it is harmless on a custom domain.

## Placeholders to replace before launch

- **Product photos**: `public/images/products/*.webp` are placeholders. Replace them with the client's real photos, keeping the same file names. Missing files show a neutral panel instead.
- **Specifications**: every spec table is marked "Sample spec, to be confirmed by client". Replace the values in `src/data/products.ts`.
- **3D hero**: a procedural scale stands in for a model generated from `ref/flyer-1.jpg`. Swap in an img2threejs GLB when the reference image is supplied.
- **Maps**: the Contact page embeds a Google Maps search for the address. Confirm the pin is correct.

## Project layout

```
src/
  data/products.ts     all product pages and the filter are generated from here
  data/industries.ts   industry content and recommendations
  data/site.ts        client facts: name, address (EN/TA), phones, WhatsApp, email
  components/          Navbar, Footer, Hero3D (lazy), ProductCard, SpecTable, CtaBand ...
  pages/               one component per route, lazy-loaded
  hooks/useSEO.ts      per-page title and meta description
public/
  404.html             GitHub Pages SPA redirect
  .nojekyll            stops Pages from ignoring files that start with an underscore
.github/workflows/deploy.yml   build and deploy on push to main
DESIGN.md              the visual direction; follow it for new UI
scripts/qa.mjs         Playwright checks
```

## Contact details

Phone: 93607 33579, 93608 33579 · WhatsApp: https://wa.me/919360733579 · Email: opalscales@gmail.com
