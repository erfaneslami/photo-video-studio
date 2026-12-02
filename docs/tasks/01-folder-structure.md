Task: Folder structure under `web/`

Context: Read `AGENTS.md`, `docs/ARCHITECTURE.md` (Folder map), and `docs/decisions.md` D15.
The Next.js app root is `web/`. There is no `src/` directory.

Goal: Create the empty target directories under `web/` so later tasks have a clear place for files.
Do not move or rewrite existing app files in this task.

Scope (paths you may create under `web/`):
- `app/[locale]/`
- `components/sections/`
- `components/motion/`
- `components/ui/`
- `content/en/`
- `content/fa/`
- `lib/`
- `styles/`
- `public/media/`

Add a `.gitkeep` in each new empty directory so Git tracks it.

Acceptance criteria (how I will check):
- All listed directories exist under `web/`
- Existing files under `web/app/` (and the rest of the scaffold) are unchanged
- No new components, pages, content, or packages
- Lint and build still pass from `web/`

Out of scope: moving `app/` files into `[locale]`, i18n wiring, layouts/pages, section components, design tokens, media assets, animation.

Before writing code, give me a short plan and wait for my approval.
