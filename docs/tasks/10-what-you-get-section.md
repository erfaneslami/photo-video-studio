Task: What you get — sticky split + Lenis/GSAP paragraph scrub

Context: Read `AGENTS.md` (animation + RTL + performance + a11y rules), `docs/SPEC.md` (Sections + Motion), `docs/decisions.md` (D3 / D7 / D11 / D14), `docs/ARCHITECTURE.md` (sections vs motion; content flow), and `docs/PROGRESS.md` (**Core sections**).
Splash, Hero, Samples, and motion foundation already exist. This task ships a new **What you get** editorial section: static two-side layout first, then scroll-driven paragraph travel on top of Lenis + ScrollTrigger. Clearly marked placeholder copy only — no inventing final marketing text.

Goal: One full-viewport composition. Start half holds a large **still** headline (“What you get with us”) that never moves. End half behaves like a continuous vertical loop: as the user scrolls (Lenis), the current paragraph travels **up**, fades out gradually near the top edge, and the next paragraph rises in from the **bottom**. Premium, transform/opacity only, cleaned up, reduced-motion safe. Section markup stays a server component; animation lives in a thin client under `components/motion/`.

---

## Layout (locked)

Viewport splits into **two sides**.

**Start half (physical left in LTR):** large display headline — content key for “What you get with us” (EN) / Persian equivalent (FA). **Sits still** for the whole pin — no translate, no fade tied to paragraph scrub.

**End half (physical right in LTR):** paragraph stage. Active copy moves vertically through this column only.

```
┌────────────────────┬────────────────────┐
│                    │   ↑ old para       │
│  WHAT YOU GET      │   (fades at top)   │
│  WITH US           │                    │
│  (large, STILL)    │   ↓ new para       │
│                    │   (from bottom)    │
└────────────────────┴────────────────────┘
        ↑ pin + scrub drives vertical loop on end half only
```

Use CSS logical properties (`inline-start` / `inline-end`), never hard-coded `left` / `right` for layout. Halves flip with `dir` / shared direction in RTL. Vertical travel itself does not need LTR/RTL mirroring.

---

## Scroll behavior (locked)

Driven by user scroll through Lenis + ScrollTrigger:

1. Pin the section viewport for a scrub distance proportional to paragraph count (**4** paragraphs).
2. **Start half stays still** — headline does not move, fade, or scrub with paragraphs.
3. **End half — continuous vertical loop feel** (not a crossfade in place):
   - Current paragraph translates **up** with scroll.
   - Near the **top edge** of the end-half stage, it fades out **gradually** (progressive / “cm by cm” along the edge — mask, gradient clip, or opacity tied to position — still transform/opacity only for the animated nodes).
   - Simultaneously, the **next** paragraph enters from the **bottom** and rises into the reading position.
   - Repeat until the last paragraph has been shown.
4. After the last paragraph, unpin and continue to the next page section.

Animate **transform and opacity only** (plus optional CSS mask/clip that does not animate layout width/height/top/left). No animating width, height, top, or left as layout props.

---

## Locked decisions

1. **Section id / order:** `#offer`, placed after Samples.
2. **Paragraph count:** **4** placeholder paragraphs.
3. **Paragraph transition:** infinite-loop-style vertical scroll on the end half only — old copy exits upward with progressive top-edge fade; new copy appears from the bottom. **Not** an in-place opacity crossfade. Start half remains still.
4. **Relation to Services:** **standalone** section (not folded into `#services`).
5. **Headline / body:** large text on start half; short paragraphs on end half only — not cards, not icon rows, not package price tables.
6. **Motion stack:** existing Lenis + GSAP + ScrollTrigger; official GSAP React helper; full cleanup.
7. **Reduced motion:** show headline + all four paragraphs in a static readable stack (same two-side layout on desktop); no pin/scrub choreography.
8. **Mobile:** keep two sides down to a sensible breakpoint, then stack headline above paragraphs (still no pin scrub if that would fight touch scroll — confirm in plan).

---

## Scope

- Add typed content in `web/content/types.ts` + `content/en` + `content/fa` with **identical keys** (e.g. `title`, `paragraphs: { id, body }[]`). Use clearly marked placeholders — do not invent final benefit claims or package promises.
- Add server section `web/components/sections/offer.tsx` that renders the two-side layout from content props. No `"use client"` on the section file.
- Add thin client motion wrapper under `web/components/motion/` (e.g. offer paragraph scrub) that:
  - Pins the section while Lenis/ScrollTrigger scrubs the end-half vertical loop
  - Moves exiting paragraphs up with progressive top-edge fade; brings the next paragraph up from the bottom
  - Leaves the start-half headline completely still
  - Uses official GSAP React helper with full cleanup of tweens / timelines / ScrollTriggers
  - Uses `gsap.matchMedia` for desktop vs mobile and for reduced motion
- Wire into `web/app/[locale]/page.tsx` via `getContent(locale)` without turning the page into a client component
- No new packages

Acceptance criteria (how I will check):

- Section `#offer` renders after Samples: start-half large still headline; end-half paragraph stage
- Scrolling (Lenis active): section pins; paragraphs travel up like a loop — exit fades progressively at the top edge; next paragraph enters from the bottom; headline never moves
- Four placeholder paragraphs scrub in sequence, then unpin
- `/en` and `/fa` both work; layout uses logical properties
- `prefers-reduced-motion: reduce`: no pin/scrub choreography; section remains readable
- Only transform / opacity (and allowed mask/clip) animated; GSAP / ScrollTrigger cleaned up on unmount / locale change
- No `"use client"` on `app/[locale]/page.tsx`, locale layout, or the section file
- Content keys match in en and fa
- Lint and build still pass from `web/`

Out of scope: Services package cards/menus, About/Contact builds, Samples changes, horizontal travel between *other* core sections, inventing final copy, new packages, Three.js, media work unless a background treatment is approved later.

Before writing code: give a short file-level plan (section file, motion file, content shape, pin/scrub approach, how the top-edge progressive fade is done, mobile breakpoint behavior) and wait for my approval.
