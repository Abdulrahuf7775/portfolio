# Abdulrauf Abdulrauf · Portfolio

Personal portfolio site. It opens on a full-screen hero, and as you scroll the
profile glides into a sticky sidebar while the CV sections scroll beside it.

**Stack:** Next.js (App Router) + TypeScript, Tailwind CSS, Motion, next/image,
next/font (Inter), Lucide icons. Hosted on Vercel.

## Editing the content

Everything on the page comes from [`src/data/cv.ts`](src/data/cv.ts). Change the
text there and the site updates; no component needs to change.

- **Background photo:** put it at `public/hero.jpg` and set `heroImage: "/hero.jpg"`.
- **Headshot:** put it at `public/avatar.jpg` and set `avatar: "/avatar.jpg"`.
- **CV PDF:** put it at `public/cv.pdf` and set `links.cv: "/cv.pdf"`. Until then
  the CV button opens an email asking for it.

## Running locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Layout

- `src/app/` – root layout (font, metadata) and the page
- `src/components/Portfolio.tsx` – hero, scroll-linked profile move, sidebar, phone header
- `src/components/Sections.tsx` – the CV sections
- `src/components/HeroBackground.tsx` – the photo, or the illustrated placeholder
- `src/data/cv.ts` – all content
