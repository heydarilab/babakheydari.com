# babakheydari.com

Personal academic website for Babak Heydari — Astro + Tailwind, deployed to
GitHub Pages at [babakheydari.com](https://babakheydari.com).

## Local dev

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output to dist/
```

## Deploy

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds
with the official `withastro/action@v3` and publishes via GitHub Pages.
