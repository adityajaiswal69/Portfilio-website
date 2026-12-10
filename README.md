# Aditya Jaiswal — Portfolio

Animated personal portfolio built with **Next.js 16**, **Tailwind CSS v4** and components from [React Bits](https://reactbits.dev).

## Run it

```bash
npm install
npm run dev     # http://localhost:3006
npm run build   # production build
```

## Edit content

All text lives in [`src/data/portfolio.ts`](src/data/portfolio.ts): profile, skills, experience, projects, education.

**Adding project links:** set `live` and/or `github` on each project. Empty strings show a "Link coming soon" badge.

**Resume download:** put your PDF in `public/` and set `profile.resume`.

## Structure

- `src/app/page.tsx` — assembles the sections
- `src/components/sections/` — Hero, About, Skills, Experience, Projects, Education, Contact
- `src/components/DockNav.tsx` — floating macOS-style dock navigation
- `src/components/reactbits/` — React Bits components (Aurora, SplitText, RotatingText, BlurText, ShinyText, GradientText, DecryptedText, ScrollReveal, ScrollVelocity, SpotlightCard, TiltedCard, StarBorder, Magnet, CountUp, AnimatedContent, ClickSpark, Dock)

## Deploy

Push to GitHub and import into [Vercel](https://vercel.com/new) — no config needed.
