Task: Motion foundation — GSAP + ScrollTrigger + Lenis (wiring only)

Context: Read `AGENTS.md` (animation + performance rules), `docs/decisions.md` D3 / D4 / D14, `docs/ARCHITECTURE.md` (Where animation lives; server vs client), and `docs/PROGRESS.md` (**Motion foundation**).
Locale shell, content, and (when ready) static Splash/Hero sections stay server components. This task only installs and wires the motion stack in thin client wrappers. **No splash entrance, splash→hero handoff, horizontal travel, or parallax yet.**

Goal: GSAP, ScrollTrigger, and Lenis are installed (after package approval), registered once, cleaned up on unmount, and gated by `prefers-reduced-motion`. The page still works with native scroll when reduced motion is on. Ready for later motion tasks to import shared helpers — not invent their own setup.

Packages (do not install until I approve versions):
- Propose exact packages and versions from current docs for our stack (Next 16.5 / React 19 / Bun): GSAP (incl. ScrollTrigger), official GSAP React helper (`@gsap/react`), and Lenis. Confirm they exist and fit our versions before asking to add them.
- No other new packages in this task.

Scope:
- After approval, install the approved packages with Bun from `web/` only
- Add a single registration helper under `web/lib/` (e.g. GSAP + ScrollTrigger register once). Import this only from motion clients — never from server pages/layouts
- Add thin client components under `web/components/motion/`:
  - Lenis smooth-scroll provider/wrapper that syncs with ScrollTrigger (`scrollerProxy` / update on Lenis scroll — follow current GSAP + Lenis docs for our versions)
  - Mount the wrapper from the locale layout or page composition **without** putting `"use client"` on the page or locale layout themselves (server layout/page wraps children with the client shell)
- Always clean up: kill tweens/timelines, kill ScrollTriggers created by the shell, destroy Lenis, clear proxies on unmount (official `useGSAP` / `gsap.context` patterns)
- Reduced-motion gate: when `prefers-reduced-motion: reduce`, do **not** start Lenis or heavy scroll hijacking; leave native scroll; expose a simple shared signal/helper later motion can read
- Use `gsap.matchMedia` (or equivalent) for the reduced-motion branch in one place — do not copy the check into every future section yet
- Optional smoke only: a no-visual or trivial transform/opacity proof that setup runs (easy to remove). Prefer proving wiring via cleanup-safe mount rather than shipping a real scene
- Do not animate Splash/Hero, do not change section markup for motion, do not invent direction/parallax logic beyond what Lenis + ScrollTrigger need to coexist

Acceptance criteria (how I will check):
- Approved packages appear in `web/package.json` with pinned/agreed versions; install via Bun
- Plugins register in one place; no duplicate `gsap.registerPlugin` scattered in sections
- Lenis + ScrollTrigger are wired and cleaned up on unmount / locale remount
- With reduced motion preferred, Lenis does not take over scroll; page remains usable
- No `"use client"` on `app/[locale]/page.tsx` or the locale layout
- No splash / hero / travel / parallax animation shipped
- Lint and build still pass from `web/`

Out of scope: splash entrance, splash→hero transition, horizontal travel, parallax, RTL travel mirroring implementation, About/Services/Contact motion, media assets, inventing animation choreography.

Before writing code: (1) propose package names + versions and wait for my approval to install; (2) give a short file-level plan and wait for approval to implement.
