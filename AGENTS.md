# Project instructions: Arash Ghanbary Studio website

A luxury-minimal, cinematic portfolio site for a wedding photo and video studio.
Public sample project. No AI features, no backend, no database in v1.

App package: `web/`. Run package commands from that directory.

Read these files before big tasks:
- SPEC.md (what we build and why)
- docs/decisions.md (technical decisions and reasons)
- docs/ARCHITECTURE.md (structure)
- docs/PROGRESS.md (current state and next task)

## Stack (do not change without asking)
- Next.js 16.5.0, App Router, TypeScript
- React 19.3.1 / react-dom 19.3.1
- Styling: Tailwind CSS 4.3.3 with shadcn/ui. Use only this one.
- Animation: GSAP + ScrollTrigger + Lenis. No Three.js in v1.
- i18n: custom App Router locale shell (`app/[locale]/`, no next-intl). Languages: English (default, ltr) and Persian (rtl). Copy in `content/{en,fa}`.
- Package manager: Bun 1.4.2. Use only this one.
- Versions in `web/package.json` are the truth. Check the official docs of these
  versions before using any API. Do not use patterns from older versions.

## Commands
From `web/`:
- Dev server: bun run dev
- Lint: bun run lint
- Build: bun run build
- Start: bun run start
Run lint and build before saying a task is done.

## Structure
Paths relative to `web/` (no `src/` directory; Next.js app root is `web/`):
- app/[locale]/ : pages and layouts (server components)
- components/sections/ : Hero, About, Services, Contact
- components/motion/ : client components for animation
- components/ui/ : small shared pieces
- content/ : typed en and fa modules + shared types (all text and lists live here)
- lib/ : helpers (animation setup, i18n, `getContent(locale)`)
- styles/ : global styles and design tokens
- public/media/ : placeholder images and videos

## Rules: components
- Pages and layouts are server components. (Less JavaScript on phones.)
- Add "use client" only to small components that need the browser.
  Never put it on a whole page.
- All text comes from content files. No hard-coded text in components.
- Keep the same keys in en and fa.

## Rules: animation (GSAP)
- Use the official GSAP React helper. Always clean up animations and
  ScrollTriggers. (Prevents duplicate and leaking animations.)
- Register GSAP plugins once, in one place.
- Animate transform and opacity only. Do not animate width, height, top,
  or left. (Layout animation is slow on mid-range phones.)
- Use gsap.matchMedia for desktop vs. mobile and for reduced motion.
- Animation direction comes from one shared value (ltr or rtl).
  Never copy direction logic into components.

## Rules: Persian and RTL
- Use CSS logical properties (margin-inline-start, padding-inline-end,
  inset-inline-start). Never use left and right for layout.
- Horizontal travel, parallax, arrows, and progress mirror in rtl.
- Set lang and dir on the page. Test every animation in both languages.

## Rules: performance and accessibility
- Target: smooth on mid-range phones and desktop (exact LCP/CLS/INP open).
- Use the Next.js image and font tools. Always set image width and height.
- Only the hero image is priority. Lazy load everything else.
- Videos: muted, short, with a poster image. No big video files in the repo.
- Text must be readable over images (contrast). Keyboard works everywhere.
- Alt text for images. No autoplay with sound.

## How to work
- For any task that touches more than 3 files, write a short plan first and
  wait for my approval.
- Work in small steps. One feature per task.
- Change only the files needed for the task. Do not refactor unrelated code.
- Do not add a new package without asking. Explain why it is needed and
  check that it exists and fits our versions.
- If something is unclear or missing in the spec, ask. Do not guess.
- If you are not sure an API exists in our version, say so and check the docs.
- At the end of a task, tell me: what changed, what you tested, and what is
  still open.

## Never
- Never commit secrets or .env files.
- Never use left/right CSS for layout.
- Never put "use client" on a whole page.
- Never animate without cleanup.
- Never invent content (names, prices, text). Use clearly marked placeholders.
- Never delete files or run destructive commands without asking.
