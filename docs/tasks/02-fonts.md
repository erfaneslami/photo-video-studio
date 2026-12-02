Task: Load English and Persian fonts

Context: Read `AGENTS.md`, `docs/decisions.md` D8, and `docs/SPEC.md` (Typography).
Fonts are locked: English **Cormorant Garamond**, Persian **Vazirmatn**.
Load them with Next.js font tools only (no `<link>` tags in the page head).

Goal: Wire both faces into the app so EN and FA can use the correct family via CSS variables / tokens.
Limit weights. Do not build the full design-token system in this task.

Scope:
- Load Cormorant Garamond and Vazirmatn with `next/font` (Google or local, whichever fits the installed Next version — check docs first)
- Expose CSS variables (for example `--font-en`, `--font-fa`)
- Apply the English font as the current default on the root layout (locale routing is a later task)
- Keep weight list small (suggested: 400, 500, 600 for each — confirm what each family actually ships)
- Touch only the files needed for font loading and global CSS variable wiring (likely `web/app/layout.tsx`, `web/app/globals.css` and/or `web/styles/`)

Acceptance criteria (how I will check):
- Cormorant Garamond and Vazirmatn load through Next.js font tools
- CSS variables for both families exist and are used (not hard-coded family names scattered in components)
- Weights are limited (no full family download)
- No new packages without approval
- No locale routes, RTL `dir`/`lang` switching, or full color/spacing token system in this task
- Lint and build still pass from `web/`

Out of scope: dark B&W color tokens, spacing scale, full type scale, `[locale]` routing, language switcher, section components, animation, content files.

Before writing code, give me a short plan and wait for my approval.
