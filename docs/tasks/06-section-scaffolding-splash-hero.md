Task: Section scaffolding — Splash + Hero (static, no motion)

Context: Read `AGENTS.md`, `docs/SPEC.md` (Splash + Hero / Design direction), `docs/ARCHITECTURE.md` (sections vs motion), and content types in `web/content/types.ts`.
Locale shell and typed content are done (`getContent(locale)`, `/en` `/fa`). This task builds **server-only** markup for Splash and Hero and wires them into the locale page. Motion (GSAP, Lenis, splash→hero transition) is a later task.

Goal: First viewport composition reads as Splash then Hero — brand-forward, luxury-minimal, static. All visible text comes from content props. No `"use client"` on the page or these section files.

Scope:
- Add server components under `web/components/sections/`:
  - `Splash` — dark full-viewport (or near) plane; centered name from `content.splash` (brand signal first)
  - `Hero` — one composition: dominant full-bleed visual plane for the B&W portrait + supporting text on the **inline-start** side (logical CSS; not physical left/right). Copy from `content.hero` (`headline`, `supporting`, `ctaLabel`)
- Wire both into `web/app/[locale]/page.tsx` via `getContent(locale)` props (replace the current inline splash/hero smoke markup for those parts)
- Keep chrome (brand + language switcher) working; do not hard-code marketing strings in the new sections
- Use design tokens / type scale from existing styles; CSS logical properties only for layout
- Portrait media: structure the hero visual plane for a future image (e.g. placeholder surface or a clearly temporary `next/image` slot). Do **not** add large media files or finish the media-placeholders milestone here
- Server components only — no GSAP, Lenis, ScrollTrigger, or splash→hero animation in this task
- Do not build About, Services, or Contact section components yet (page may keep the existing content smoke blocks for those, or leave them minimal)

Acceptance criteria (how I will check):
- Splash and Hero render as separate section components under `components/sections/`
- Locale page composes them with content from `getContent(locale)`; `/en` vs `/fa` text differs
- No `"use client"` on the page or Splash/Hero section files
- No motion libraries used in this task
- Layout uses logical properties (inline-start/end), tokens, and reads as one composition per section — not a card collage
- Lint and build still pass from `web/`

Out of scope: About / Services / Contact section components, GSAP / Lenis / ScrollTrigger, splash→hero transition, real portrait assets under `public/media/`, inventing final marketing copy.

Before writing code, give me a short plan and wait for my approval.
