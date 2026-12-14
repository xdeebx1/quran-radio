# إذاعة القرآن الكريم من القاهرة — Quran Radio (readable source)

React 19 + Vite single-page site: a scroll journey through the Egyptian Quran Radio
reciters, with a mini player, tape downloads, a quiz and animated reciter figures.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # serve the build
```

## Structure

- `index.html` — Vite entry.
- `src/` — the app: `App.jsx`, `sections/`, `components/`, `data/` (reciters, tapes, quiz
  questions, timeline), `hooks/`, `styles` and the Thmanyah Sans fonts.
- `public/` — static media served from the site root:
  - `public/audio/` — 41 recitation tapes (`<reciter>-<n>.mp3`) plus `intro.mp3`.
  - `public/cast/full/` — the reciter figure videos (`<id>.mp4`) and their posters (`<id>.webp`).
  - `public/cast/`, `public/covers/`, `public/shelf3/`, `public/download/`, `public/brand/` — artwork.
- Audio and video are part of this repo so a clone deploys a complete, working site.

## Deploy

Vercel: framework preset **Vite**, build command `npm run build`, output directory `dist`.
The repo is linked to the Vercel project `quran-radio-preview`, so every push to `main`
builds and publishes to https://quran-radio-preview.vercel.app

The site starts its sound on the first touch (browser autoplay rules).
