Task: Content files (typed EN / FA modules)

Context: Read `AGENTS.md`, `docs/decisions.md` D6 / D11, `docs/ARCHITECTURE.md` (Where content lives), and `docs/SPEC.md` (IA + Content).
Localization is already live: custom locale shell (`app/[locale]/`, `lib/i18n.ts`, URL switch `/en` ↔ `/fa`). **No next-intl.** This task only adds typed content modules and a loader that follows that locale.

Locked approach (Option 1):
- Shared TypeScript types for all copy shapes
- Parallel modules under `content/en` and `content/fa` with **identical keys**
- `getContent(locale)` in `lib/` picks the module from the active `Locale`
- Server page loads content from `params.locale` and passes data as props — no hard-coded marketing strings in components, no client-side string swap

Goal: Every user-facing string for v1 chrome + sections lives in content files; EN and FA stay in sync by type; switching language is still just changing the URL locale (existing switcher).

Scope:
- Add `web/content/types.ts` with one shared content shape covering at least:
  - Site chrome (brand name, language switcher labels if needed)
  - Splash
  - Hero
  - About
  - Services & packages (wedding-oriented package list)
  - Contact & social (Instagram, Threads; other fields as optional placeholders)
- Add parallel files under `web/content/en/` and `web/content/fa/` that `satisfies` the shared type (split by section files if clearer — e.g. `hero.ts`, `about.ts`, barrel `index.ts` — as long as both locales export the same shape)
- Add `web/lib/content.ts` with `getContent(locale: Locale)` that returns the matching locale module (static imports / explicit map — no dynamic `import(variable)` that widens the bundle)
- Wire `[locale]/page.tsx` to call `getContent(locale)` and render a **minimal** smoke check from that data (prove EN vs FA text changes). Do not build full section components here
- Move hard-coded stub strings off the locale page into content (including switcher labels if they stay user-facing)
- Mark open / unknown copy clearly (e.g. `[PLACEHOLDER: …]`) — do not invent real prices, bios, or social URLs as if they were final
- Keep the same keys in EN and FA; TypeScript must catch drift

Acceptance criteria (how I will check):
- `getContent('en')` and `getContent('fa')` return the same typed shape with different strings
- Visiting `/en` vs `/fa` shows different copy from content files (not hard-coded in the page beyond structural markup)
- No next-intl / message JSON catalogs; loader uses `Locale` from `lib/i18n`
- Placeholders are obvious where SPEC still has open questions
- No new packages
- No full Hero/About/Services/Contact section components, motion, or media assets in this task
- Lint and build still pass from `web/`

Out of scope: section UI polish, GSAP/Lenis, `public/media/` assets, cookie locale persistence, inventing final brand copy or real profile links as finished content.

Before writing code, give me a short plan and wait for my approval.
