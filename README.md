# Deepak ❤️ Manimala

A cinematic, client-only anniversary story built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide icons, and canvas-confetti.

## Personalize the story

Edit [`src/config/personalization.ts`](src/config/personalization.ts) to change the names, anniversary date, tagline, letter, secret message, proposal/finale copy, timeline entries, ten gallery images, and love reasons. The anniversary is currently set to **12 December 2026**.

The photographs are sample Unsplash images. Replace them with your own before sharing. For local images, add files under `public/images/` and use root-relative paths such as `/images/our-photo.jpg`. Only publish personal photographs if you are comfortable with anyone who has the site URL viewing them.

No audio track is included. To add music, place an audio file you have permission to use at `public/music/our-song.mp3`, then set `musicSrc` to `/music/our-song.mp3` in the personalization config. Music is opt-in from the opening interaction and can be paused or adjusted from the header.

The anniversary countdown updates every second until the configured date. On or after that date it changes to the anniversary celebration message.

## Run locally

```bash
npm install
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Deploy

The included `vercel.json` builds with `npm run build` and serves `dist/`. No server or environment variables are needed.
