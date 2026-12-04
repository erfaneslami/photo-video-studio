Task: Video showroom — horizontal scrub track + demo Show more

Context: Read `AGENTS.md` (animation + RTL + performance + a11y rules), `docs/SPEC.md` (Work / portfolio + Motion + Video), `docs/decisions.md` (D3 / D7 / D10 / D11 / D14), `docs/ARCHITECTURE.md` (sections vs motion; content flow), and `docs/PROGRESS.md` (**Core sections** / media placeholders / Horizontal travel).
Splash, Hero, Samples, Offer, and motion foundation already exist. This task ships a new **Video showroom** section: a horizontal row of video boxes with titles, scroll-scrubbed travel on Lenis + ScrollTrigger, muted autoplay when in view (performance-gated), and a large creative **Show more** at the end of the track (demo only).

Goal: One full-viewport (or near) composition. On enter from the section above, the **first** video box sits near the **center** of the screen. As the user scrolls, the track moves toward **inline-start** (left in LTR; mirrored in RTL) so later boxes follow through the same center band. Near the end of the scrub, a large creative **Show more** control is revealed. Section markup stays a server component where possible; horizontal travel and play/pause live in thin clients under `components/motion/` (and a small video tile client if needed). No section headline — only per-box titles.

---

## Layout (locked)

Horizontal track of **video boxes** + end **Show more**.

- **Box size:** width so about **three** boxes fit in the desktop viewport (next item may peek). On phone, about **1.5–2** boxes visible.
- **Under each box:** short title text from content.
- **No section title / eyebrow** above the track.
- **Show more:** large, creative treatment at the **end** of the track (demo only — not a real destination).

```
LTR enter: first box near center
                    ┌────────┐
              ····· │ video1 │ ┌────────┐ ┌────────┐
                    │ title  │ │ video2 │ │ video3 │ …
                    └────────┘ └────────┘ └────────┘

After scrub toward inline-start … last videos, then Show more:
┌────────┐ ┌────────┐              ┌──────────────────┐
│ video5 │ │ video6 │              │   SHOW MORE      │
│ title  │ │ title  │              │   (large/creative)│
└────────┘ └────────┘              └──────────────────┘
```

Use CSS logical properties. Travel direction comes from the shared `ltr` | `rtl` value (RTL mirrors: track moves toward inline-start = physical right).

---

## Scroll behavior (locked)

1. Pin the section while ScrollTrigger scrubs a horizontal `translate` on the track (transform only).
2. **Enter framing:** first box roughly **centered** in the viewport.
3. Scroll moves boxes toward **inline-start**; later boxes follow the same path.
4. After the last video, continue scrub until **Show more** is fully in view / centered enough to read as the end beat, then unpin.
5. Animate **transform and opacity only** for the track / CTA entrance. No width / height / top / left layout animation.

---

## Video playback + performance (locked)

**Playback:** muted **autoplay** when a box is meaningfully in view (no sound). Loops allowed for short placeholder clips.

**Performance (must ship with the section):**

- Poster image on every item; video `muted` + `playsInline` + `loop` + no audio track expectation.
- Play only when the tile intersects the viewport (e.g. Intersection Observer / ScrollTrigger callbacks); **pause + reset or pause** when off-screen.
- Cap concurrent playing videos (prefer **at most ~2–3** at once — roughly what fits on screen).
- Do **not** put large video files in the repo. Use tiny placeholder loops and/or clearly temporary remote URLs; prefer compressed short MP4/WebM. If a clip is missing, show poster only without breaking layout.
- Lazy-load sources: do not preload all six aggressively; load when approaching view.
- `prefers-reduced-motion: reduce`: no horizontal pin/scrub; show a readable static/wrapping row (or simple native overflow). Prefer **poster stills** (no autoplay) under reduced motion.

This is a **section-level exception** to D10’s “full video only on tap” for short muted loops in this showroom only — still no autoplay with sound, still no large repo media.

---

## Locked decisions

1. **Section id / order:** `#showroom`, placed **after Offer**.
2. **Clip count:** **6** items + Show more.
3. **Show more:** demo only — no real navigation target (non-navigating control or `href="#"` / `#showroom` with no page change). Label from content (EN + FA).
4. **Section title:** **none**.
5. **Desktop density:** ~3 boxes visible; **phone:** ~1.5–2 visible; same scrub idea.
6. **Motion stack:** existing Lenis + GSAP + ScrollTrigger; official GSAP React helper; full cleanup; direction from shared helper.
7. **Content:** typed modules; identical keys; placeholder titles / posters / loop paths clearly marked.

---

## Scope

- Add typed content in `web/content/types.ts` + `content/en` + `content/fa` (e.g. `showroom`: `{ showMoreLabel, items: { id, title, posterSrc, videoSrc?, width, height }[] }`).
- Add server section under `web/components/sections/` for the track markup (boxes + titles + Show more slot). No `"use client"` on the page or locale layout.
- Add thin client(s) under `web/components/motion/` for:
  - Horizontal pin/scrub + enter centering + RTL mirroring + reduced-motion / mobile matchMedia
  - In-view muted play / pause with concurrency limit (may be a small video-tile client composed inside the section)
- Wire into `web/app/[locale]/page.tsx` via `getContent(locale)` after Offer
- Add lightweight posters (and optional tiny loops) under `public/media/showroom/` — keep weight small
- Update `docs/PROGRESS.md` when done
- No new packages

Acceptance criteria (how I will check):

- `#showroom` after Offer; six titled boxes + large Show more at track end; no section headline
- Enter: first box near center; scrub moves track toward inline-start; RTL mirrors; Show more readable at end
- Visible boxes autoplay muted; off-screen pause; concurrent plays capped; posters present; no sound
- Reduced motion: no pin scrub; stills preferred; section remains usable
- Only transform/opacity for travel; GSAP/ScrollTrigger cleaned up; no `"use client"` on page/layout
- EN/FA keys match; lint and build pass from `web/`

Out of scope: real video hosting/CDN decision, Instagram / Contact wiring for Show more, About / Services / Contact section builds, Samples/Offer redesign, inventing final marketing copy, new packages, Three.js, autoplay with sound.

Before writing code: give a short file-level plan (section file, motion file(s), content shape, pin/scrub + enter-centering approach, play/pause strategy, mobile sizing) and wait for my approval.
