# AOR LAB website

The new aorlab.com, built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Editing content

All copy, figures and citations live in `src/data/site.ts`. Layout is in `src/pages/index.astro` and `src/components/`.

Image slots are marked with dashed placeholders. Put real photos in `src/assets/` and swap them in.

## Deploying

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main` (Pages source: "GitHub Actions"). The custom domain `aorlab.com` is set in the repo's Pages settings and in `public/CNAME`.

## Icons

`public/favicon.svg` is the source. The PNG sizes and `favicon.ico` are rendered from it; if the logo changes, regenerate `favicon.ico` (16/32/48), `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` (180), and `android-chrome-192x192.png` / `-512x512.png` (listed in `site.webmanifest`).
