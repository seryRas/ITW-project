# The Tambury Gazette (ITW Project)

> **Content & Attribution Notice:** This repository contains a university CSS styling assignment for the **ITW (Web Design)** course at FIT VUT Brno (2026). **All website content — including `index.html`, article copy, images, video, fonts, and helper JavaScript (`js/scroll.js`, `js/toast.js`, `js/video.js`) — was provided as part of the university project and based on a reference screenshot supplied by the course, and was not created by me.** My contribution is solely the stylesheet in [`css/style.css`](css/style.css).

## Overview

A single-page vintage newspaper layout styled purely with vanilla CSS on top of a fixed, course-provided HTML document and three small helper scripts. The goal of the assignment was to reproduce the provided newspaper design solely through CSS without editing `index.html` or `js/`.

## How It Works

All layout, typography, visual effects, and interactive styling live in [`css/style.css`](css/style.css):

- **Masthead & Typography:** Loads the local `Amador` display font via `@font-face` alongside Google Fonts (`EB Garamond`, `Roboto`, `Courgette`, `Mea Culpa`, `Charmonman`, `Rubik Glitch`) and Font Awesome 6 icons injected through `::before`/`::after` pseudo-elements. Container query width units (`cqw`) scale the masthead title.
- **Grid & Multi-Column Layouts:** Uses CSS Multi-column (`column-count`, `column-span`, `column-rule`) for newspaper articles (`#latest`, `#stories`, `#events`, `#celebrate`) and CSS Grid with `grid-template-areas` and `subgrid` for multi-card and editorial sections (`#stories`, `#opinions`, `#events`, `section.ad`, `#editorial`).
- **Container Queries:** Uses `@container` rules on `main` to reflow `#opinions` (4 columns to 2 columns at `<= 1050px`), stack `section.ad` (`<= 1050px`), and adjust `#editorial` heading sizes/offsets down to `768px`.
- **State-Driven UI & Interactivity:**
  - **Sticky navigation & scroll-to-top button:** Styled via `body.scrolled`, toggled by `js/scroll.js`.
  - **Ticket form & toast notification:** Live validation styling using `:invalid`, `:has(input:invalid)`, and `:disabled`, paired with the `#brian.open` toast triggered by `js/toast.js`.
  - **Custom video player:** Styled via `data-state` (`paused` / `played`), `data-mute` (`muted` / `unmuted`), and `.fullscreen` classes wired by `js/video.js`.
  - **Decorative details:** Pure-CSS speech bubbles with border triangles in `#editorial`, numbered `<dl>` items via CSS counters in `section.ad`, and sepia/grayscale-to-color hover transitions on images.

## Prerequisites & Running Locally

- Any modern browser with support for CSS Grid (`subgrid`), Container Queries (`@container`, `cqw`), and `:has()`.
- Internet connection for Google Fonts and Font Awesome 6.7.2 (referenced from CDNs in `index.html`).

No build step is required. To view the page locally, serve the directory with any static HTTP server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser (or open `index.html` directly).

## Testing

Verified manually in the browser across the supported `768px`–`1200px` viewport width range:

- Header masthead, weather hover states, and scroll-triggered sticky `<nav>` + `#brandy` scroll-to-top button.
- Multi-column and grid section layouts (`#latest`, `#stories`, `#opinions`, `#events`, `section.ad`, `#celebrate`, `#editorial`, `footer`).
- Ticket purchase form validation states and `#brian` confirmation toast on submit.
- Custom video player play/pause, progress scrubbing, mute/unmute, and fullscreen toggle.

## Limitations & Design Decisions

- **Read-only HTML & JS:** Per course constraints, `index.html` and `js/` were not modified; all visual structure, icon rendering, and element reordering are handled strictly in CSS.
- **Target viewport range:** The layout is constrained to `768px`–`1200px` (`min-width: 768px; max-width: 1200px;`) per the assignment target and does not target narrow mobile screens.
- **External CDN assets:** Fonts and icons depend on Google Fonts and cdnjs; offline viewing falls back to the bundled `Amador` font and system fallback fonts.
- **Licensing:** [`LICENSE.md`](LICENSE.md) (GNU GPLv3) applies to [`css/style.css`](css/style.css). The provided HTML, helper scripts, and media assets belong to the university assignment template and their respective owners (for educational purposes only).

## References

- [W3C CSS Grid Layout Module Level 2 (`subgrid`)](https://www.w3.org/TR/css-grid-2/)
- [W3C CSS Containment Module Level 3 (Container Queries)](https://www.w3.org/TR/css-contain-3/)
- [W3C CSS Multi-column Layout Module Level 1](https://www.w3.org/TR/css-multicol-1/)
- [W3C Selectors Level 4 (`:has()`)](https://www.w3.org/TR/selectors-4/#relational)
