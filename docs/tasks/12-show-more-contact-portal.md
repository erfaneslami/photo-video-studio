Task: Show more portal — scale type → dive through → Contact

Context: Read `AGENTS.md` (animation + RTL + performance + a11y rules), `docs/SPEC.md` (Contact + Motion), `docs/decisions.md` (D3 / D7 / D11 / D14), `docs/ARCHITECTURE.md` (sections vs motion), and `docs/PROGRESS.md` (**Core sections** / Horizontal travel).
Showroom (`#showroom`) already scrubs a horizontal track ending on a creative **Show more** control (`showMoreLabel` in content). Contact still exists only as smoke markup on the locale page. This task extends the showroom pin after Show more is reached: the label grows with scroll until it fills the view, the camera dives through a locale-specific “portal,” then a real **Contact** section appears.

Goal: Continuity from showroom → Contact without a hard cut. Premium, transform/opacity only, cleaned up, reduced-motion safe. Showroom section markup stays largely server; portal choreography lives in thin client motion (extend or companion to `showroom-track`). Contact becomes a proper server section driven by existing `content.contact`.

---

## Storyboard (locked)

1. User finishes horizontal showroom scrub; **Show more** is centered (current end of track).
2. **Same pin continues** (decision **2A**): further scroll does **not** unpin yet.
3. The Show more **wording scales up** (larger and larger) until it dominates the viewport.
4. Portal dive (locale-specific — see below).
5. **Contact** (`#contact`) is revealed on the far side of the portal (full-viewport composition).
6. Unpin; normal scroll continues on Contact (and any later sections).

```
[ showroom videos … ] → [ Show more centered ]
                              ↓ pin continues
                    label scale → fills screen
                              ↓ portal dive
                         #contact appears
```

Animate **transform and opacity only** (scale / translate / opacity; optional mask that does not animate layout width/height/top/left). No Three.js.

---

## Portal target (locked)

### English (`Show more`)
- Scale the full label.
- Dive **through the letter O** in **more** (the counter / hole of **O**).
- Implementation may split the label into spans (`Sh`, `o`, `w m`, `o`, `re` or similar) so only the O path is the portal aperture — keep reading order and accessibility intact (one accessible name).

### Persian (`بیشتر ببینید`)
- Scale the full label.
- Dive **through the space between** **بیشتر** and **ببینید** (not a Latin O).
- Markup should keep the two words as separate nodes with a measurable gap so the scrub can aim the “camera” into that gap (RTL-aware).

Do not invent a different FA marketing line for this task unless needed for layout; use the existing `showMoreLabel` split at the word boundary.

---

## Contact reveal (locked)

- Promote Contact out of the page smoke block into `web/components/sections/contact.tsx` (server).
- Content from `getContent(locale).contact` only — no hard-coded marketing strings.
- Full-viewport (or near) luxury-minimal composition: title, short intro, social links. One job; no card dashboard.
- Appears as the destination of the portal (layered under / beyond the scaled type during the dive, then becomes the active section).
- `#contact` remains the hash target (hero CTA / language switcher hash behavior must still work).

---

## Locked decisions

1. **Pin model:** **Extend showroom pin** after Show more is centered — scale → portal → Contact in the same ScrollTrigger journey (not a separate disconnected scene after unpin).
2. **EN portal:** through letter **O** in “more”.
3. **FA portal:** through the **gap between** «بیشتر» and «ببینید».
4. **Motion stack:** existing Lenis + GSAP + ScrollTrigger; official GSAP React helper; full cleanup; direction/locale from existing helpers.
5. **Reduced motion:** no scale/portal dive; after showroom (or via skip), Contact is simply next in document flow and readable.
6. **Show more** is no longer “demo only / nowhere” for interaction intent — scroll completes the journey to Contact. It may remain non-navigating as a button (scroll-driven), not a link to an external URL.

---

## Scope

- Extend showroom motion (`showroom-track` and/or a new thin client under `components/motion/`) to:
  - Continue pin after Show more centering
  - Scrub label scale to viewport-dominant size
  - Scrub portal dive (EN → O, FA → word gap)
  - Crossfade / reveal Contact
  - Unpin cleanly; `invalidateOnRefresh`; matchMedia for reduced motion (and phone tuning if needed)
- Refactor Show more markup so EN/FA portal targets are measurable (split words / letter spans) while content still owns the strings
- Add `Contact` server section; wire on the locale page in place of the smoke `#contact` block (order: after showroom / portal destination)
- Update `docs/PROGRESS.md` when done
- No new packages

Acceptance criteria (how I will check):

- After Show more is centered, continued scroll scales the label, then dives EN through **O** / FA through the **gap**, then Contact fills the view
- `#contact` section uses content props; smoke block removed
- `/en` and `/fa` both work; FA portal aims between the two words
- Reduced motion: no portal choreography; Contact still reachable and readable
- Only transform/opacity (and allowed mask); GSAP/ScrollTrigger cleaned up; no `"use client"` on page or locale layout
- Lint and build pass from `web/`

Out of scope: real Instagram/Threads URLs beyond placeholders, About/Services section builds, redesign of video tiles, new packages, Three.js, autoplay with sound.

Before writing code: give a short file-level plan (how pin phases chain after the horizontal track, EN O vs FA gap markup, Contact layout, reduced-motion path) and wait for my approval.
