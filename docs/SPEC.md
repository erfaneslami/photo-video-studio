# Arash Ghanbary Studio — Project Spec

Portfolio website for a photography and videography studio. Sample / public project (not confidential). No AI features.

---

## 1. Goal

Present Arash Ghanbary Studio as elegant, powerful, and professional so new clients who want to hire a video–photography team feel confident reaching out via social (especially Instagram DM).

Primary CTA: outbound links to social profiles / Instagram DM (and Threads). No in-app booking checkout.

---

## 2. Audience

- New customers evaluating a studio for hire
- Priority verticals: **1) Weddings**, (secondary; site focus for services is wedding offerings)
- Languages: English (default) and Persian

---

## 3. Brand & positioning

| Item | Decision |
|------|----------|
| Brand name | Arash Ghanbary Studio |
| Primary feel | Luxury-minimal |
| Secondary feel | Cinematic |
| Palette | Dark-first; mostly black and white |
| Typography | Elegant; prefer serif for English professional studio presence. Persian typeface TBD |
| Logo / existing brand kit | Open question — invent a coherent B&W system if none provided |

---

## 4. Information architecture (v1)

Single front-end experience (not a multi-route marketing site required). Sections can live on one scrolling surface.

### Splash

- Dark background
- “Arash Ghanbary” centered
- Motion is the hero moment of entry
- Then animated transition into the hero

### Sections (order)

1. **Hero** — B&W portrait of Arash as visual plane; supporting text on the left
2. **About**
3. **Services & packages** — wedding-oriented menus / packages (different wedding services, not a general services catalog)
4. **Contact & social** — Instagram, Threads; other handles as available

### Work / portfolio

- Placeholders for launch
- Photo vs video split vs mixed filters: **no strong preference** — choose what best fits luxury-minimal layout
- Open question: approximate number of placeholder projects for v1

---

## 5. Design direction

- One composition per viewport; brand-forward; avoid dashboard clutter and card-heavy marketing layouts
- Dark B&W atmosphere throughout (not flat single-tone only — depth via light, grain, or imagery as needed)
- Hero: Arash B&W portrait + left-side text (not a floating card collage)
- Reference feel (motion/composition, not copy): [Pinterest pin](https://www.pinterest.com/pin/727683252342283224/)

Open questions:

- Exact headline / subcopy (EN + FA)
- Accent color beyond B&W (none vs subtle metal/cream)

---

## 6. Motion

Must ship:

1. **Splash** — self-contained entrance motion
2. **Splash → hero** transition
3. **Horizontal section travel** with **parallax** between sections

Libraries: GSAP and/or Three.js only where needed for parallax / immersive motion. Prefer the lightest stack that delivers the above.

Open questions:

- Splash duration / skip / “enter” control
- Reduced-motion / accessibility fallback behavior
- Whether Three.js is required or GSAP + CSS/canvas is enough for the Pinterest-like feel

---

## 7. Localization

| Item | Decision |
|------|----------|
| Default language | English |
| Second language | Persian |
| RTL | Prefer full layout flip when Persian is active, if the design still reads luxury-minimal; otherwise adapt thoughtfully |
| Language switcher | Open question — placement and persistence |

---

## 8. Technical rules

- **Stack:** one frontend project — **Next.js** only with version of 16.4.6
- **No AI features**
- **Public sample** suitable for Erfan’s own portfolio
- Hosting: **undecided**
- CMS / headless content: out of scope unless later decided; v1 can use static/placeholder content
- Repo / package name: Open question

---

## 9. Performance

- Target: smooth on **mid-range phones and desktop**
- Not required to support very old devices
- Heavy motion must be budgeted (media weight, parallax cost, optional WebGL) so mid-range mobile stays usable

Open questions:

- Concrete budgets (LCP, JS weight, max hero media size)
- Autoplay video vs stills-only on mobile

---

## 10. Content (v1)

| Asset | Status |
|-------|--------|
| Real photos / videos | Placeholders for now |
| Arash portrait (B&W) | Required for hero; Open question if real file will replace placeholder soon |
| Wedding services / package names & prices | Open question — placeholder copy vs real menu |
| Social URLs (Instagram, Threads) | Open question — exact profile links |
| Contact details (phone, email, WhatsApp, location) | Open question — Threads + Instagram confirmed; others TBD |
| About bio (EN + FA) | Open question |

---

## 11. Out of scope (v1)

- Admin page
- Full-featured booking
- Payments
- AI features
- Confidential / client-locked codebase constraints (N/A — public sample)

Also not required unless later added: blog, CMS, auth, e-commerce, multi-studio accounts.

---

## 12. Success criteria (v1)

- Splash → hero feels intentional and premium
- Horizontal travel + parallax between core sections works on mid-range mobile
- EN default + FA available with sensible RTL
- Clear path to Instagram / Threads
- Placeholder media does not block shipping the experience
- Site reads luxury-minimal first, cinematic second

---

## 13. Open questions (summary)

1. Existing logo / brand kit vs invented B&W system
2. Exact EN/FA copy (hero, about, packages)
3. Real social profile URLs
4. Package list and pricing display rules
5. wedding services
6. Portfolio layout (split vs mixed) and placeholder count
7. Splash skip / reduced-motion behavior
8. GSAP-only vs Three.js for reference motion
9. Language switcher UX and persistence
10. Hosting choice
11. Performance budgets and mobile media strategy

12 Timeline / deploy goal for the sample