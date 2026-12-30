# Mert Web

Portfolio site for **Mustafa Mert Atıcı**, Tourism Guidance student at Gümüşhane University.
English by default (`/`), Turkish at `/tr/`.

Built with [Astro](https://astro.build), GSAP + ScrollTrigger, Lenis and three.js (opening flight only). Static output, no server.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Edit content

- **All text (EN + TR):** `src/i18n/content.ts`
- **Contact, CV, LinkedIn:** `contact` at the top of `src/i18n/content.ts`.
  To show the "Download CV" buttons, put the file at `public/cv.pdf` and set `cv: '/cv.pdf'`.
- **Photos:** `src/assets/photos/*.jpg` (strip location data before adding). Reference them by file name
  in `content.ts` (circles, gallery list).
- **Opening flight cities:** `flightRoute` in `src/i18n/content.ts` (order, coordinates, label side).
  After changing it, also re-render `src/assets/flight/fallback.jpg`, the still map shown when
  motion is reduced or WebGL is unavailable.
- **Colours and fonts:** `src/styles/global.css` (`:root` tokens).

## Page structure

| # | Section | Component |
|---|---|---|
| 01 | Opening flight: plane window, globe, 12 cities on Türkiye | `Hero.astro`, `src/scripts/flight*.ts` |
| 02–05 | Intro, journey (big number), who I am, manifesto | `Story.astro` |
| 06 | Three circles: Hospitality, Culture, Storytelling | `Circles.astro` |
| 07 | Skills tag cloud | `Skills.astro` |
| 08 | Route: experience as numbered stops | `Route.astro` |
| 09–10 | Cities marquee + quote, cities list | `Places.astro` |
| — | Footer / contact | `Footer.astro` |

Extra pages: `/about/`, `/gallery/` (and `/tr/...`).

## Deploy (Vercel)

1. vercel.com → **Add New → Project** → import `AyberkCerit/mert-web`.
2. Framework preset: **Astro** (auto-detected). No settings needed.
3. When a domain is chosen, update `site` in `astro.config.mjs`.

## Map data

Opening flight textures are derived from Natural Earth (public domain) and Terrain Tiles on AWS
(Mapzen/Tilezen; sources include SRTM, GMTED2010 and ETOPO1).
