# Scholars Space

Next.js (CSR-focused) version of Scholars Space with static export support.

## Run locally

```bash
npm ci
npm run dev
```

## Build static files

```bash
npm run build
```

Static output is generated in `out/` and can be uploaded to:
- S3 static website hosting
- GitHub Pages
- Any static hosting platform

## GitHub Pages (Automatic Deploy via Actions)

This repo is configured for project-site hosting at `/scholars`.

1. Push code to `main`
2. GitHub Action builds and deploys automatically
3. Open: `https://mrriteshjangir.github.io/scholars/`

Required GitHub setting:
- Repository `Settings` -> `Pages` -> `Source`: `GitHub Actions`

## Language support

- Default language: Hindi
- Navbar switch: Hindi/English toggle

## Development notes

Use Node.js 22 and the committed npm lockfile for reproducible installs. The production build is a static export, so server-side Next.js features are not available. The configured production base path is `/scholars`; adjust `next.config.mjs` when hosting at a different path.
