# Progress

Overall build steps for Arash Ghanbary Studio v1.
Check each box when that step is done.

---

- [x] **Project foundation**
  Create the target folder layout under `web/` (no `src/`) and lock the approved stack.
  Confirm Bun scripts, lint, and build work from `web/`.

- [x] **Design system**
  Define dark B&W tokens, spacing, and type scale in one place.
  Load English and Persian fonts with Next.js font tools.

- [x] **Locale routing and RTL**
  Add `/en` and `/fa` routes with `lang` / `dir` on the document.
  Wire i18n, logical CSS, and a language switcher that keeps the section hash.

- [x] **Content files**
  Typed modules in `content/en` and `content/fa` + `getContent(locale)`.
  Keep identical keys; use clearly marked placeholders where real text is open.

- [ ] **Core sections**
  Build Splash, Hero, About, Services & packages, and Contact as server sections.
  Brand-first, one job per section, no hard-coded marketing text.
  Samples (`#samples`) split-grid + wipe slides are in; Offer (`#offer`) sticky split + paragraph reel is in; Showroom (`#showroom`) horizontal video track is in; Contact (`#contact`) is in with Show more → portal dive (EN through O / FA through word gap); About / Services section components still open.

- [x] **Motion foundation**
  Set up GSAP, ScrollTrigger, and Lenis in small client wrappers only.
  Register plugins once, wire cleanup, and respect reduced motion.

- [x] **Splash and hero transition**
  Ship the splash entrance and the animated handoff into the hero.
  Keep it premium on mid-range phones without layout thrashing.

- [ ] **Horizontal travel and parallax**
  Add scroll-driven travel between core sections with parallax layers.
  Mirror direction from one shared `ltr` / `rtl` value.

- [ ] **Media placeholders**
  Hero portrait cutout is in `public/media/hero-portrait.png` (Sample A layout on home).
  Samples uses lightweight SVGs under `public/media/samples/`.
  Showroom uses muted local clips `/media/showroom/01.mp4`–`06.mp4` + posters.
  Still open: more posters / real hosted reels; priority-load only the hero image.

- [ ] **Polish and accessibility**
  Verify contrast, keyboard use, alt text, and reduced-motion fallbacks.
  Test every animation and layout in both English and Persian.

- [ ] **Performance pass**
  Confirm smooth scroll and motion on mid-range phones and desktop.
  Trim media weight and JS so the cinematic feel stays usable.

- [ ] **Deploy**
  Choose hosting and ship the public sample.
  Replace placeholders with real media and copy when available.
