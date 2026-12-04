# ZeenA landing page: "A Day With ZeenA"

A standalone, scroll-driven product page for ZeenA by KEPRAA Labs. It is a static marketing site, fully
independent of the ZeenA desktop app: it has no backend, collects nothing and makes no network requests of its own.

## Requirements

- Node.js 20 or newer (built and tested with Node 22)
- npm 10 or newer

## Install

```bash
npm install
```

## Develop

```bash
npm run dev
```

Then open http://localhost:5178.

## Build

```bash
npm run build
```

This type-checks the project and writes the static site to `dist/`. To preview the production build locally:

```bash
npm run preview
```

`dist/` can be hosted on any static host. Production builds include a strict Content-Security-Policy
(everything is served from the site itself; see `vite.config.ts`).

## Hosting on GitHub Pages

`.github/workflows/deploy.yml` builds the site and publishes it on every push to `main`. One-time setup in the
repository: Settings → Pages → Build and deployment → Source: **GitHub Actions**. The site is then served at
`https://<owner>.github.io/<repo>/`; the workflow passes that sub-path to Vite with `--base`. With a custom domain,
change it to `--base /`.

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4
- GSAP + ScrollTrigger for the pinned, scroll-scrubbed scenes
- Inter (self-hosted via `@fontsource-variable/inter`, no font CDN)

## Structure

```
src/
  App.tsx                 page order + fade-up reveals
  gsap.ts                 GSAP / ScrollTrigger registration
  content.ts              pattern copy, example nudges, FAQ
  index.css               brand theme, laptop mockup, story overlay layout
  components/
    Laptop.tsx            CSS laptop; screen hosts a 1280x800 canvas scaled to fit
    DesktopScreen.tsx     the simulated desktop (mail, docs, sheet, chat, calendar, notes, feed)
    NudgeCard.tsx         visual recreation of ZeenA's nudge panel
    Logo.tsx, Icons.tsx, Wave.tsx
  sections/
    Story.tsx             Scenes 1 to 3 (pinned): hero, zoom into the laptop, 9:00 AM inbox, four patterns
    NudgeDemo.tsx         Scene 4: interactive, simulated nudge (not connected to ZeenA)
    PrivacyStory.tsx      Scene 5: on-device architecture (pinned on large screens)
    EveningStory.tsx      Scene 6 (pinned): 5:00 PM review and the closing line
    sectionMotion.ts      scroll-linked motion for the sections after the story
    Sections.tsx          nav, how it works, patterns, personalisation, privacy, who it's for, FAQ, CTA, footer
```

## Motion and performance

- Animations use transforms and opacity only; scenes are scrubbed by scroll, not timed.
- After the story, `src/sections/sectionMotion.ts` gives every section a scroll-linked entrance (each element is
  scrubbed by its own position, so nothing waits half-hidden on screen), wave/card parallax, a self-drawing
  connector in "How it works", and a short pinned beat in "Personalised nudges" that ticks the list and cycles the tone.
- `prefers-reduced-motion: reduce` turns every scroll movement into a simple cut, disables ambient
  float/drift animations and the fade-up reveals.
- Large blurred layers are avoided; glass blur is limited to small cards.

## Content notes

- Screens, names and messages are illustrative. Example nudge wording mirrors the product's current
  development wording, which is not final and is under clinical review; the page does not claim
  clinical approval.
- The early-access form is a preview: it validates locally and sends or stores nothing.
- Do not add analytics, trackers or third-party embeds without a privacy review, to stay consistent with
  ZeenA's on-device promise.
