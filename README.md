# Lumen — Minimal Agency & Portfolio Template

A clean, editorial one-page template for creative studios, agencies, and
freelancers. Built with semantic HTML5, modular SCSS (7-1 architecture), and
dependency-free vanilla JavaScript.

---

## 1. What's included

```
lumen-agency/
├── index.html            ← the one-page site
├── css/
│   ├── main.css          ← compiled (expanded, with source map)
│   ├── main.css.map
│   └── main.min.css      ← compiled (minified, production)
├── scss/                 ← editable source (7-1 pattern)
│   ├── abstracts/        ← tokens, functions, mixins (no CSS output)
│   ├── base/             ← reset, theme variables, typography
│   ├── components/       ← buttons, cards, marquee
│   ├── layout/           ← container, header, footer
│   ├── sections/         ← hero, about, services, work, etc.
│   └── main.scss         ← entry point
├── js/
│   └── main.js           ← nav, mobile menu, scroll reveal, counters
├── assets/img/           ← demo project thumbnails (SVG placeholders)
├── package.json
└── README.md
```

## 2. Quick start

The template is **static** — just open `index.html` in a browser, or drop the
folder on any host. No build step is required to view it.

To run a local server (recommended so fonts/paths resolve cleanly):

```bash
# Python
python3 -m http.server 8000
# then visit http://localhost:8000
```

## 3. Editing styles (SCSS)

Install Dart Sass once, then use the npm scripts:

```bash
npm install            # installs sass
npm run watch          # live-recompile while you edit
npm run dist           # build expanded + minified for production
```

Don't have Node? Install Sass standalone (https://sass-lang.com/install) and run:

```bash
sass scss/main.scss css/main.css --watch
```

## 4. Re-theming (colors & fonts)

Everything theme-related lives in **two places**:

1. `scss/base/_base.scss` → the `:root { … }` block holds all CSS custom
   properties (colors, fonts, shadows). Edit these and recompile.
2. A ready-made **dark palette** is included — add `class="theme-dark"` to the
   `<html>` tag (or to any individual `<section>`) to switch.

Design tokens (spacing scale, type scale, breakpoints, easing) live in
`scss/abstracts/_variables.scss`.

| Token            | File                          |
|------------------|-------------------------------|
| Colors / fonts   | `scss/base/_base.scss` (:root)|
| Spacing & type   | `scss/abstracts/_variables.scss` |
| Breakpoints      | `scss/abstracts/_variables.scss` |

## 5. Fonts

- **Fraunces** (display serif) and **Manrope** (body sans) load from Google
  Fonts via `<link>` in `index.html`.
- To self-host, download the families, drop them in `assets/fonts/`, add an
  `@font-face` block, and update `--font-display` / `--font-body`.

## 6. Replacing demo images

The `assets/img/work-*.svg` files are lightweight placeholders. Swap them for
your own images (any format) and update the `src` / `alt` attributes inside the
`.work-card` blocks in `index.html`.

## 7. Sections

`Header · Hero · Marquee · Studio (about) · Work · Services · Stats ·
Testimonial · Contact · Footer` — all in a single `index.html`, linked by the
in-page anchor navigation.

## 8. Browser support

Modern evergreen browsers (Chrome, Firefox, Safari, Edge). Uses
`color-mix()`, `clamp()`, `backdrop-filter`, and `IntersectionObserver` —
all widely supported. Respects `prefers-reduced-motion`.

## 9. Credits

- Fonts: Fraunces & Manrope (Google Fonts, OFL).
- Icons: inline SVG, hand-coded.
- Demo images: original SVG placeholders included with the template.

---

Thank you for purchasing Lumen. For support, reach out through your Envato
account. Enjoy building!
