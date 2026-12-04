Task: Splash motion — first-visit entrance → fade into hero (~3s)

Context: Read `AGENTS.md` (animation + performance + a11y rules), `docs/SPEC.md` (Splash + Motion), `docs/decisions.md` D3 / D7 / D14, `docs/ARCHITECTURE.md` (Where animation lives; server vs client), and `docs/PROGRESS.md` (**Splash and hero transition**).
Static Splash + Hero sections already exist as server components. Motion foundation (GSAP / ScrollTrigger / Lenis / reduced-motion gate) is already wired. This task only ships the **splash entrance and the handoff into the hero**. No horizontal travel or parallax.

Goal: On a user’s **first visit** in a browsing session, they see the splash (brand name on the dark plane). After about **3 seconds**, the splash fades away and reveals the hero beneath / next. Return visits in the same session skip straight to the hero. Motion stays premium on mid-range phones: transform and opacity only, cleaned up, reduced-motion safe. Splash and Hero section files stay server components; animation lives in a thin client under `components/motion/`.

Locked behavior (from this request):
- First visit → show splash
- Hold ≈ 3 seconds, then fade through into the hero
- Animate opacity / transform only (no width / height / top / left)

Open (decide before or during plan approval — do not invent UX):
- **First-visit storage:** `sessionStorage` (once per tab session) vs `localStorage` (once ever per device). Default proposal if you do not pick: `sessionStorage`.
- **Skip / Enter control:** none for v1 vs a content-driven skip control. SPEC still lists this as open. Default proposal if you do not pick: **no skip control** in this task (timing-only).
- **Reduced motion:** jump straight to hero with splash already dismissed (no timed fade). Must still work with the existing reduced-motion helper from the motion foundation.
- **Scroll lock during splash:** whether body scroll / Lenis is blocked until the handoff finishes. Default proposal: lock while splash is active, unlock after fade completes (or immediately when splash is skipped).

Scope:
- Add a small client motion wrapper under `web/components/motion/` (e.g. splash → hero handoff) that:
  - Detects first visit with the approved storage key
  - If first visit: plays splash hold (~3s) then fades splash out (opacity, optional subtle transform) into the hero
  - If return visit or reduced motion: splash does not play; user lands on hero
  - Uses official GSAP React helper (`useGSAP` / context) with full cleanup of tweens / timelines
  - Reads direction from the shared `ltr` | `rtl` value if any horizontal travel is used in the fade (prefer a pure opacity fade if that is enough)
- Keep `Splash` and `Hero` as **server** section components. Do not put `"use client"` on the page, locale layout, or the section files. Compose: server page → sections + thin motion client that owns refs / overlay / visibility.
- Wire the handoff from `web/app/[locale]/page.tsx` without turning the page into a client component
- Optional minimal content keys only if a skip label is approved; otherwise no new marketing copy
- No new packages

Acceptance criteria (how I will check):
- Cold first load (empty session storage for the chosen key): splash is visible, then after ~3s fades into hero
- Reload / second navigation in the same session (if `sessionStorage`): splash does not replay; hero is immediate
- `prefers-reduced-motion: reduce`: no timed splash hold / fade; hero is usable immediately
- Only transform / opacity are animated; GSAP cleanup runs on unmount / locale change
- No `"use client"` on `app/[locale]/page.tsx`, locale layout, `sections/splash`, or `sections/hero`
- No horizontal travel, parallax, or About/Services/Contact motion in this task
- Lint and build still pass from `web/`

Out of scope: horizontal section travel, parallax, Three.js, inventing skip UI unless approved, inventing brand copy, media asset work, changing Lenis setup beyond coordinating scroll lock with splash if needed.

Before writing code: give a short file-level plan (which motion file, how first-visit is stored, how splash sits over / yields to hero) and wait for my approval. Confirm the open defaults above if I have not already chosen.
