# Glyph Garden — Sangwha Lee Portfolio

Personal software engineering portfolio for **Sangwha Lee**, built around an interactive full-viewport ASCII astronomical sky and 2D physics garden (`index.html`), paired with an editorial project index below (`portfolio.css`). Zero build step, zero runtime network calls.

## Architecture

- **`index.html`** — Zero-build single-page entry point:
  - **Hero (`#top`, `100vh`)**: Interactive HTML5 Canvas character-grid renderer coupled to `Matter.js` (`vendor/matter.min.js`) rigid-body physics, cellular-automata soil deposition, procedural botanical growth, weather particles, and real-time astronomical constellations, overlaid with non-intrusive monospace portfolio chrome.
  - **Selected Work (`#work`)**: Editorial index highlighting **Folio Card** and **Glyph Garden**, separated by 1px hairline rules and tabular indices.
  - **Footer**: Minimal hairline-topped contact row (`Email`, `GitHub`, and commented slots for `LinkedIn` / `Resume (PDF)`).
- **`portfolio.css`** — Editorial layout, typography hierarchy, and responsive rules harmonized with Glyph Garden's existing CSS custom properties (`--bg-0`, `--fg`, `--muted`, `--accent`, `--font-mono`).
- **`vendor/matter.min.js`** — Bundled `Matter.js` 2D rigid-body physics engine.

## Astronomical Sky & Catalog Data

Constellations are rendered from verified catalog coordinates rather than static shapes:

- **`sky-data/stars.json`** — Source star coordinates (`ra_deg`, `dec_deg`, `vmag`) and constellation line segments derived from `d3-celestial` / `XHIP` (BSD-3-Clause; attribution and license preserved in `tools/raw-license/`).
- **Observer visibility & real orientation** — `index.html` computes Julian Date, GMST/LST, IAU-1976 J2000-to-date precession, and local altitude/azimuth from the browser's current clock and timezone-derived coordinates (no Geolocation API; optional `?lat=&lon=` query overrides). Constellations above 15° altitude are projected onto a local tangent plane preserving true sky tilt.
- **Deterministic inspection hooks** — `window.__ascii.sky` (`setTime`, `setLocation`, `visibleList`, `allList`) and `window.__ascii.constellation` (`current`, `next`, `setNight`, `isActive`) expose deterministic state for testing and verification.
- **`tools/check-sky.mjs`** — CLI reference checker for star altitude/azimuth and constellation visibility against `tools/stars.json`:

```bash
node tools/check-sky.mjs --time "2026-12-02 22:00" --tz America/New_York --lat 38 --lon -85
```

## Local Preview

Because the site is a static zero-build bundle, serve the repository root with any static HTTP server:

```bash
python3 -m http.server 8000
# or
npx serve .
```

Then open `http://localhost:8000` in a browser.
