# Decisions

Project: Arash Ghanbary Studio portfolio site
Last updated: 2026-11-30

**Status values:** `proposed` (needs your check) · `accepted` (you decided) · `rejected` · `revisit`

All decisions below start as **proposed**. Before you change a status to `accepted`:
1. Check the claim in the official docs for the version you install.
2. Test it in the project if it is risky (performance, RTL).
3. Edit the "Why" so it is in your own words.

Format for every decision:
```
## Dn: Title
Status:
Date:
Decision:
Why:
Rejected options:
Risks / what to check:
Revisit if:
```

---

## D1: Framework and router
Status: accepted
Date: 2026-11-30
Decision: Next.js `16.4.6`, App Router, TypeScript. Package manager: Bun `1.4.4`.
Why: Spec pins Next.js to 16.4.6. Bun 1.4.4 is the chosen install/run toolchain for this project.
Rejected options: Pages Router (older pattern, AI may mix it in), plain React app (no built-in routing, image, and font tools), npm/pnpm/yarn as the default package manager.
Risks / what to check: Confirm `next@16.4.6` and `bun@1.4.4` exist and install cleanly. Record exact versions of Next.js, React, and Bun in `package.json` and the rules file.
Revisit if: A major Next.js release changes the recommended structure, or Bun tooling breaks Next scripts.

## D2: Pages, URLs, and language
Status: proposed
Date: 2026-11-30
Decision: One scrolling experience, but language is in the URL (`/en`, `/fa`). Each section can be reached with a hash (for example `/en#services`).
Why: Each language gets its own title, description, and share link. Search engines and shared links can tell languages apart.
Rejected options: Language only in browser storage (same URL for both languages, bad for SEO and sharing).
Risks / what to check: Default language redirect (English). Correct `lang` and `dir` on the page. Language switcher keeps the current section.
Revisit if: Sections need their own full pages later.

## D3: Animation library
Status: proposed
Date: 2026-11-30
Decision: GSAP with ScrollTrigger for splash, splash-to-hero transition, horizontal travel, and parallax. No Three.js in v1.
Why: GSAP covers every must-ship motion in the spec and is lighter than WebGL for mid-range phones.
Rejected options: Three.js from the start (heavy, complex, mobile risk). CSS-only animation (hard to control for scroll-based horizontal travel).
Risks / what to check: Check GSAP's current license terms on its website. Use the official GSAP React helper with cleanup. Animate only transform and opacity.
Revisit if: A prototype shows one scene that really needs WebGL. Then add Three.js for that scene only, loaded on demand.

## D4: Smooth scrolling
Status: accepted
Date: 2026-11-30
Decision: Use Lenis with GSAP ScrollTrigger for smooth scrolling.
Why: You chose Lenis for the premium scroll feel with the horizontal travel / parallax work.
Rejected options: Custom scroll hijacking code (fragile, bad for accessibility). Native scroll only for v1.
Risks / what to check: Test on a real mid-range phone. Keep keyboard and screen reader scrolling working. Turn off for reduced-motion. Wire Lenis to ScrollTrigger correctly.
Revisit if: It causes jank or breaks anchor links.

## D5: Styling
Status: accepted
Date: 2026-11-30
Decision: Tailwind CSS with shadcn/ui. Design tokens (colors, spacing, type scale) defined in one place.
Why: You chose shadcn + Tailwind as the single styling system for consistency and faster UI primitives.
Rejected options: CSS Modules only. Mixing Tailwind and CSS Modules as equal systems. A heavy general UI kit unrelated to shadcn.
Risks / what to check: Keep shadcn usage thin (luxury-minimal, not card-dashboard). Write the choice in the rules file. Align shadcn/Tailwind versions with Next 16.4.6.
Revisit if: Never mid-project. Switching later is expensive.

## D6: Translations (i18n)
Status: accepted
Date: 2026-11-30
Updated: 2026-12-03
Decision: Custom App Router locale shell — no i18n package. Routes under `app/[locale]/` (`en` | `fa`), root → `/en`, document `lang`/`dir` from locale. All copy lives in `content/{en,fa}` with identical keys; components receive data as props. Small helpers in `web/lib/` for locale ↔ direction only.
Why: Two static locales and D11 content files do not need a message library. Avoids a second content home (`messages/*.json` vs `content/`) and keeps zero extra dependency under D13.
Rejected options: next-intl (or similar) for routing + message catalogs; language only in browser storage (see D2).
Risks / what to check: Own redirect, invalid-locale handling, and hash-preserving language switch. Keep helpers thin so sessions do not reinvent them. Confirm Next version docs for middleware/proxy redirect patterns.
Revisit if: Locale count grows, ICU plurals/dates become important, or a CMS needs a standard i18n layer.

## D7: RTL support
Status: proposed
Date: 2026-11-30
Decision: Use CSS logical properties (`margin-inline-start`, `padding-inline-end`, `inset-inline-start`) instead of left and right. Keep animation direction in one shared value (`ltr` or `rtl`) that all animations read.
Why: Persian layout and the horizontal travel direction must mirror. One shared direction value avoids copying logic into many components.
Rejected options: Separate RTL stylesheet. Hard-coded left and right values.
Risks / what to check: Test every animation in both languages. Check parallax, progress indicators, and arrows.
Revisit if: A design needs a different layout for Persian (not only a mirror).

## D8: Fonts
Status: accepted
Date: 2026-11-30
Updated: 2026-12-02
Decision: Load fonts with the Next.js font tools. English: **Cormorant Garamond** (serif). Persian: **Vazirmatn**. Limit weights for both.
Why: Avoids layout jumping and extra requests. Cormorant Garamond fits soft editorial / wedding-studio presence on a dark B&W site. Vazirmatn gives clear modern Persian glyphs and solid mobile readability.
Rejected options: Loading fonts from a link in the page head. Other EN candidates: Bodoni Moda, Instrument Serif, EB Garamond, Cinzel. Other FA candidates: Amiri, Markazi Text, Noto Naskh Arabic, Estedad.
Risks / what to check: Limit weights (e.g. Cormorant 400/500/600; Vazirmatn 400/500/600) so LCP stays healthy. Confirm both load cleanly via `next/font`.
Revisit if: Font loading hurts LCP, or display vs body roles need a second face.

## D9: Images
Status: proposed
Date: 2026-11-30
Decision: Use the built-in Next.js image component, modern formats, correct sizes, lazy loading except for the first screen.
Why: Responsive sizes and lazy loading protect mobile performance.
Rejected options: Plain img tags with huge originals.
Risks / what to check: Set the hero image priority. Always set width and height to avoid layout jumping.
Revisit if: Images are hosted on an external service.

## D10: Video
Status: proposed (hosting decide later)
Date: 2026-11-30
Decision: Short, compressed, muted loops for the hero and cards. Full video only when the user taps. On mobile, prefer a still image or a very small loop. Large video files are not stored in the repo. Video hosting provider: decide later when real media arrives.
Why: Protects load speed and mobile data. Hosting is not a blocker for building with placeholders.
Rejected options: Autoplay full-size video on mobile.
Risks / what to check: Decide hosting (video service or CDN) before shipping real media. Add a poster image for every video. Respect reduced-motion.
Revisit if: A real showreel is too large for the loop approach, or before first real video upload.

## D11: Content structure
Status: accepted
Date: 2026-11-30
Updated: 2026-12-03
Decision: Typed TypeScript content modules under `web/content/en` and `web/content/fa` with a shared `content/types.ts`. `getContent(locale)` in `web/lib/content.ts` returns the module for the active `Locale` from D6. Server pages/layouts load content and pass it as props. Identical keys enforced by TypeScript (`satisfies`).
Why: Matches the custom locale shell (URL locale → content bundle). Compile-time key parity beats JSON for a 2-locale static site. No second message catalog beside `content/`.
Rejected options: Hard-coded text in components. JSON-only dictionaries. Single `{ en, fa }` mega-file. next-intl / ICU message files for marketing copy. Client-side string swapping.
Risks / what to check: Keep EN/FA shapes identical. Use an explicit import map in `getContent` (no dynamic path). Mark open copy as `[PLACEHOLDER: …]`; do not invent final prices or social URLs.
Revisit if: A CMS is added, or non-devs need to edit copy without touching TypeScript.

## D12: Hosting
Status: proposed (leave until deploy)
Date: 2026-11-30
Decision: Not decided. Leave hosting choice until the deploy milestone. Prefer a platform made for Next.js when the time comes.
Why: You chose to defer this; not a blocker for building.
Rejected options: None yet.
Risks / what to check: Region and speed for your visitors. Free tier limits for video and bandwidth.
Revisit if: Before the deploy milestone.

## D13: Dependency rule
Status: proposed
Date: 2026-11-30
Decision: No new package without your approval. The AI must ask first and explain why.
Why: Stops library sprawl, extra weight, and unknown packages (AI can suggest packages that do not exist).
Rejected options: Letting the AI install what it needs.
Risks / what to check: Check that every package exists, is maintained, and fits your versions.
Revisit if: Never. Keep this rule.

## D14: Server and client components
Status: proposed
Date: 2026-11-30
Decision: Pages and layouts are server components. Animation code lives in small client components that wrap only what needs animating.
Why: Keeps JavaScript small for phones. GSAP needs the browser, so only those parts are client components.
Rejected options: "use client" on whole pages.
Risks / what to check: AI often adds "use client" to pages. Review every file that has it.
Revisit if: Never.

## D15: Folder structure
Status: proposed
Date: 2026-11-30
Decision: Next.js app root is `web/` with **no `src/` directory**. Target layout:
```
web/
  app/[locale]/          pages and layouts (server components)
  components/
    sections/            Hero, About, Services, Contact
    motion/              client components for animation
    ui/                  small shared pieces
  content/               en and fa content files
  lib/                   helpers (animation setup, i18n)
  styles/                global styles, design tokens
  public/
    media/               placeholder images and videos
docs/                    repo root (SPEC, decisions, ARCHITECTURE, PROGRESS, tasks)
```
Why: Clear places for each kind of code, so every AI session puts files in the right place. App package is `web/`; a nested `src/` folder is unnecessary.
Rejected options: Everything in one components folder. `web/src/...` layout.
Risks / what to check: Keep it consistent. Update this decision if the structure changes.
Revisit if: The project grows and needs feature folders.

---

## Open decisions (not yet made)

| Item | Decide before |
|---|---|
| Video hosting (D10) | Real media arrives |
| Hosting (D12) | Deploy |
| Performance numbers (LCP, CLS, INP, file sizes) | Before building the hero (left open for now) |

## Recently accepted from open questions

| Item | Decision |
|---|---|
| D1 versions | Next.js `16.4.6`, Bun `1.4.4` |
| D4 | Lenis + ScrollTrigger |
| D5 | shadcn/ui + Tailwind CSS |
| D6 i18n | Custom locale shell (no next-intl); copy in `content/` |
| D8 fonts | EN: Cormorant Garamond · FA: Vazirmatn |
| D11 content | Typed TS modules + `getContent(locale)`; shared types |