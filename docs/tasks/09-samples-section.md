Task: Samples section — split layout + Lenis/GSAP slide transitions

Context: Read `AGENTS.md` (animation + RTL + performance + a11y rules), `docs/SPEC.md` (Work / portfolio + Motion), `docs/decisions.md` (D3 / D7 / D11 / D14), `docs/ARCHITECTURE.md` (sections vs motion; content flow), and `docs/PROGRESS.md` (**Core sections** / media placeholders).
Splash, Hero, motion foundation, and splash→hero handoff already exist. This task ships a new **Samples** (portfolio / work) section: static split layout first, then scroll-driven slide transitions on top of Lenis + ScrollTrigger. Placeholder media and clearly marked placeholder copy only.

Goal: One full-viewport Samples composition where each “slide” shows a fixed editorial grid. As the user scrolls (Lenis), a black overlay wipes in from the start edge, covers each pane, then the next slide’s images and text wipe in the same way. Premium, transform/opacity only, cleaned up, reduced-motion safe, mirrored for Persian via the shared `ltr` | `rtl` value. Section markup stays a server component; animation lives in a thin client under `components/motion/`.

---

## One-slide layout (locked from this request)

Viewport splits into **two equal halves**.

**End half (physical right in LTR):** one full-bleed image filling that half.

**Start half (physical left in LTR):** a 2×2 grid with one merged column:

| Start-top | End column (merged top+bottom) |
|-----------|--------------------------------|
| Slide index (`01`, `02`, …) | Per-slide vertical word (reading vertically; changes with each slide) |
| Start-bottom image | ↑ same merged cell |

**Center description box:** a small box sitting on the vertical midline so roughly half sits in the start half and half in the end half. Holds short description copy for the current slide’s photos.

```
┌─────────────────┬─────────────────┐
│  01             │                 │
│        VERTICAL │   FULL IMAGE    │
│  [thumb image]  │   (end half)    │
│                 │                 │
└────────┬────────┴───┬─────────────┘
         │  desc box  │  ← straddles midline
         └────────────┘
```

Use CSS logical properties (`inline-start` / `inline-end`), never hard-coded `left` / `right` for layout. In RTL the halves and wipe direction flip via the shared direction value.

---

## Slide transition (locked from this request)

Driven by user scroll through Lenis + ScrollTrigger (pin the Samples viewport while scrubbing slides):

1. **Five** black overlays (one per pane: index, vertical word, thumb, end image, description) enter from the **start edge** and cover **that pane only** (not the whole section).
2. Immediately after, the next slide’s matching content in each pane enters from the **start edge**.
3. Repeat for each slide.

Animate **transform and opacity only** (overlay as a translating/scaling plane or clipped layer — no animating width/height/top/left as layout props). Wipe direction mirrors in RTL.

---

## Locked decisions

1. **Section id / order:** `#samples`, placed after Hero.
2. **Slide count:** 3 placeholder slides.
3. **Vertical word:** **per-slide** different text (not one shared section label). Wipe with the rest of the slide copy.
4. **Center box:** solid dark panel with readable contrast over both images.
5. **Reduced motion:** static first slide only inside the same grid; no pin/wipe choreography.
6. **Mobile:** keep the split grid down to a sensible breakpoint, then stack end image on top.

---

## Scope

- Add typed content for Samples in `web/content/types.ts` + `content/en` + `content/fa` with **identical keys** (e.g. section chrome/title if needed; slides: `indexLabel`, `verticalWord`, `description`, image alts, placeholder image paths). Use clearly marked placeholders — do not invent final marketing copy or real project names.
- Add placeholder images under `web/public/media/` (lightweight placeholders only; no large binaries). Wire with `next/image`, explicit width/height; **do not** mark Samples images as `priority` (hero remains the only priority image).
- Add server section `web/components/sections/samples.tsx` (or equivalent) that renders the one-slide grid from content props. No `"use client"` on the section file.
- Add thin client motion wrapper under `web/components/motion/` (e.g. samples slide scrub) that:
  - Pins the section while Lenis/ScrollTrigger scrubs slide changes
  - Runs black overlay wipe from start edge → cover → next slide wipe-in for images **and** texts
  - Uses official GSAP React helper with full cleanup of tweens / timelines / ScrollTriggers
  - Reads direction from the shared `ltr` | `rtl` value
  - Uses `gsap.matchMedia` for desktop vs mobile and for reduced motion
- Wire into `web/app/[locale]/page.tsx` via `getContent(locale)` without turning the page into a client component
- No new packages

Acceptance criteria (how I will check):

- Samples section renders the locked grid: end-half full image; start-half index + merged vertical word + start-bottom image; center description box straddling the midline
- Scrolling through the section (with Lenis active): black overlay wipes from start edge, covers each pane, then next slide’s media + text wipe in; repeats for each placeholder slide
- `/en` and `/fa` both work; layout uses logical properties; wipe/travel mirrors with shared direction in RTL
- `prefers-reduced-motion: reduce`: no wipe/pin choreography; section remains readable
- Only transform / opacity animated; GSAP / ScrollTrigger cleaned up on unmount / locale change
- No `"use client"` on `app/[locale]/page.tsx`, locale layout, or the Samples section file
- Content keys match in en and fa; images are placeholders with alt text
- Lint and build still pass from `web/`

Out of scope: real project photography, filters (photo vs video), About/Services/Contact section builds, horizontal travel between *other* core sections, splash changes, inventing final copy, new packages, Three.js.

Before writing code: give a short file-level plan (section file, motion file, content shape, pin/scrub approach, placeholder media list) and wait for my approval.
