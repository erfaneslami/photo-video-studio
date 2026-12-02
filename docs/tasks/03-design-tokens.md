Task: Design tokens (color, spacing, type scale)

Context: Read `AGENTS.md`, `docs/decisions.md` D5, `docs/SPEC.md` (Brand & Design direction), and `docs/ARCHITECTURE.md` (styles/).
Fonts are owned by task `02-fonts.md` (Cormorant Garamond + Vazirmatn). This task wires the rest of the token system only.

Locked palette — **Champagne Film** + tertiary **Classic Burgundy**:

| Token role | Hex | Notes |
|------------|-----|--------|
| Background | `#070706` | Page base |
| Surface | `#12110F` | Raised / section planes |
| Border | `#2E2B26` | Hairlines, dividers |
| Muted | `#9A948A` | Secondary text |
| Foreground | `#F5F2EC` | Primary text |
| Accent (champagne) | `#C4B49A` | Primary accent / soft CTA metal |
| Tertiary (burgundy) | `#5C2430` | Rare accent — links, active marks, emphasis |
| On-accent / on-tertiary | `#F5F2EC` | Text on filled accent or burgundy |

Dark-first only for v1. Do not add a light theme or `prefers-color-scheme` flip that undoes this palette.

Goal: Define colors, spacing, and type scale in one place under `web/styles/` (and wire into Tailwind / global CSS) so sections can consume tokens — never raw hex or ad-hoc spacing in components.

Scope:
- Add a single token source (CSS variables and/or Tailwind `@theme`) for the locked colors above, plus semantic aliases if useful (`--color-background`, `--color-accent`, `--color-tertiary`, etc.)
- Define a spacious spacing scale suited to luxury editorial (suggested: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 — adjust only if needed for Tailwind fit)
- Define a type scale (sizes + line-heights) for display, heading, body, and small/meta — families come from existing font CSS variables (`--font-en` / `--font-fa`); do not re-load fonts here
- Apply background + foreground on the document/body from tokens
- Use CSS logical properties only (no left/right layout tokens)
- Touch only token / global style files (likely `web/styles/`, `web/app/globals.css`, and thin Tailwind theme wiring if required)

Acceptance criteria (how I will check):
- Locked Champagne Film + Classic Burgundy hex values exist as named tokens and are used for body background/foreground
- Spacing and type-scale tokens exist in one place; no scattered magic numbers introduced for this task
- Dark-first only — no light-mode override that replaces the palette
- No new packages without approval
- No section components, content files, locale routing, or animation work in this task
- Font loading stays in task 02 (reuse CSS variables only)
- Lint and build still pass from `web/`

Out of scope: loading or changing fonts, shadcn component restyle beyond tokens, section UI, motion, media, i18n/RTL document `dir`, inventing extra brand colors.

Before writing code, give me a short plan and wait for my approval.
