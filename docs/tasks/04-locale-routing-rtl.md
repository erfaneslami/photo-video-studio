Task: Locale routing + RTL shell

Context: Read `AGENTS.md`, `docs/decisions.md` D2 / D6 / D7, and `docs/ARCHITECTURE.md` (Language and RTL).
Decision locked: **custom App Router locale shell** — no `next-intl` or other i18n package (D6). Marketing and chrome copy stay in `content/{en,fa}` (later task); this task only wires routes, document `lang`/`dir`, shared direction helper, and a thin language switcher.

Goal: `/en` and `/fa` work, root redirects to `/en`, the document has correct `lang` and `dir`, logical CSS is the baseline, and switching language keeps the current section hash.

Scope:
- Move pages under `web/app/[locale]/` (server layout + page). Root `/` redirects to `/en`.
- Validate locale (`en` | `fa`); unknown locales get a clean fallback (redirect or not-found — pick one and document it in the plan).
- Set `lang` and `dir` on the document from the active locale (`en` → `ltr`, `fa` → `rtl`).
- Add a small shared helper in `web/lib/` for locale → direction (and related constants). Animation code will read this later; do not build motion here.
- Apply Persian font vs English font from existing CSS variables when locale is `fa` / `en` (fonts already loaded in task 02).
- Prefer CSS logical properties for any layout touched in this task (no physical left/right).
- Add a minimal language switcher (URL-only) that preserves the current hash (e.g. `/en#services` → `/fa#services`). Placement can be simple/nav chrome; final UX polish can wait.
- Use Next.js App Router APIs that match the installed Next version (check docs for redirect / middleware-or-proxy patterns before coding).

Acceptance criteria (how I will check):
- `/` redirects to `/en`
- `/en` and `/fa` render; document has matching `lang` and `dir`
- Shared `ltr` | `rtl` value lives in one place under `web/lib/`
- Language switch keeps the section hash
- No new packages
- No full content files, section UI, or animation work in this task (stubs / placeholders only if the page needs something to render)
- Lint and build still pass from `web/`

Out of scope: `next-intl` / message JSON catalogs, full `content/en` + `content/fa` copy sets, section components, GSAP/Lenis, media assets, cookie or localStorage locale persistence.

Before writing code, give me a short plan and wait for my approval.
