# Architecture (v1)

Arash Ghanbary Studio — single Next.js App Router site (`16.4.6`, Bun `1.4.4`). One scrolling experience per locale. No CMS, admin, booking, or AI.

---

## Server vs client components

**Server components (default):** Pages, layouts, and most section markup. They run on the server, send HTML, and keep JS off the phone. They can read content files and pass data as props. They must not use browser APIs, GSAP, Lenis, or React state/effects.

**Client components (**`"use client"`**):** Only small wrappers that need the browser — animation, smooth scroll, reduced-motion checks, interactive UI. Prefer wrapping a leaf (e.g. splash motion) over marking a whole page client.

Rule (D14): never put `"use client"` on a page or locale layout. Compose server sections with thin client motion children.

---

## Where animation lives

| Concern | Location (under `web/`) |
|---------|----------|
| Splash, splash→hero, horizontal travel, parallax | `components/motion/` (client) |
| GSAP + ScrollTrigger setup / cleanup helpers | `lib/` (imported only by motion clients) |
| Lenis + ScrollTrigger wiring | `components/motion/` (client) |
| Section markup (structure, copy slots) | `components/sections/` (server when possible) |

Stack: GSAP + ScrollTrigger + Lenis. No Three.js in v1. Animate transform/opacity. Disable Lenis / heavy motion when `prefers-reduced-motion` is set.

---

## Language and RTL

- **URLs:** `/en` (default), `/fa`. Root redirects to `/en`. Section anchors keep the locale (`/fa#services`).
- **i18n:** Custom App Router locale shell (no next-intl). `app/[locale]/` + small `lib/` helpers. Copy lives in `content/{en,fa}` with the same keys (D6 / D11).
- **Document:** `[locale]/layout.tsx` sets `lang` and `dir` (`ltr` / `rtl`).
- **CSS:** Logical properties (`margin-inline-*`, `inset-inline-*`) — not hard-coded left/right.
- **Motion:** One shared direction value (`ltr` | `rtl`) that all horizontal/parallax animations read so Persian mirrors travel direction.

Language switcher: URL-only for v1; must preserve the current section hash. Placement UX can be refined later. No cookie / localStorage locale persistence unless revisited.

---

## Where content lives

| Kind | Where |
|------|--------|
| Copy, packages, project lists, social links, UI chrome | Typed modules in `content/en`, `content/fa` + shared `content/types.ts` |
| Content loader | `lib/content.ts` → `getContent(locale)` (uses `Locale` from `lib/i18n`) |
| Locale ↔ direction helpers | `lib/i18n.ts` (no message catalogs) |
| Placeholder images / posters | `public/media/` (under `web/`) |
| Components | Receive content as props/data — no hard-coded marketing copy |

Flow: URL `/fa` → `[locale]` param → `getContent('fa')` → section props. Language switch only changes the locale URL; content follows automatically.

v1 is static files only. Replace placeholders later without rewriting section components.

---

## Folder map (reference)

Next.js app lives in `web/` with no `src/` directory. Repo docs live at repo root `docs/`.

```
web/
  app/[locale]/          # server pages & layouts
  components/sections/
  components/motion/     # client animation only
  components/ui/         # shadcn primitives (thin use)
  content/{en,fa}/
  lib/
  styles/
  public/media/
docs/                    # repo root (not under web/)
```

---

## Unsure / still open

1. Language switcher placement / visual treatment (behavior locked: URL-only, preserve hash).
2. ~~i18n package / content format~~ — D6 custom shell + D11 typed modules + `getContent(locale)`.
3. Splash skip / enter control and full reduced-motion fallback behavior.
4. Fonts (D8): English Cormorant Garamond; Persian Vazirmatn — accepted.
5. Whether sections need a thin client wrapper for ScrollTrigger refs, or motion parents own all animated nodes.
6. Hash + Lenis + ScrollTrigger: confirm anchors work with smooth scroll on mid-range phones.
7. Performance budgets and mobile stills-vs-loop (deferred).
8. Video hosting and site hosting (deferred).
9. Confirm `next@16.4.6` and `bun@1.4.4` resolve on install before locking toolchains in CI.
