# Anti-Slop Frontend Standard (`fhc-dev/glyph-garden`)

Standing design, engineering, and accessibility standard for this repository. Preserve Glyph Garden's terminal / astronomical ASCII sky identity (`index.html`, `sky-data/`, `vendor/`, and `tools/` verification hooks such as `__ascii.sky`) while enforcing every rule below.

## Information Density & Copy

1. **Single metadata line per project**: Merge stack and engineering specs into one concise metadata row (`.project-meta`). Never repeat technology names across two stacked rows (e.g., never stack a chip row above a dot-separated stack row with overlapping names).
2. **No redundant eyebrows or chip walls**: Avoid decorative uppercase eyebrow stacks, repeated pill badges, skill-bar percentage gauges, or 3-column bento grids.
3. **Verified, non-contradictory metrics**: Every metric (test counts, gzipped bundle sizes, specs) must be verified against the current CI/build output and stated consistently everywhere on the page — never ship conflicting numbers.
4. **High-signal engineering copy**: No AI copy clichés (e.g., "passionate full-stack developer", "crafting seamless digital experiences", "cutting-edge solutions"). Lead with concrete systems, protocols, security controls, and measurable artifacts.
5. **Privacy**: Never include personal phone numbers, Outlook addresses, or private financial details. Keep public contact email strictly `swlee.dev.9511@gmail.com`.

## Visual Craft & Typography

6. **Restrained visual language**: Rely on typographic hierarchy, generous negative space, and `1px` hairline rules harmonized with Glyph Garden's dark-ink palette (`--bg-0`, `--bg-1`, `--fg`, `--muted`, `--accent`). No purple/blue neon gradients, glow orbs, or decorative glassmorphism cards.
7. **Strict typographic discipline**: Maximum **2 font families** (`--font-mono`, `--font-sans`) and maximum **6 font sizes** across the portfolio stylesheet.
8. **Contrast >= 4.5:1 (WCAG AA)**: All readable text — including small `9–12px` labels, indices, and counters (such as `.section-count`) — must meet `>= 4.5:1` contrast against its background. Reserve `--dim` strictly for `aria-hidden="true"` decorative separators.

## Interaction, Accessibility & Motion

9. **Visible keyboard focus rings**: Every interactive link and button must display a high-contrast `:focus-visible` ring (`2px solid` with `outline-offset: 2px`). Never suppress focus with `outline: none` and color-only changes.
10. **Reduced-motion support**: Honor `@media (prefers-reduced-motion: reduce)` by disabling smooth scroll, animations, and hover transitions/transforms.
11. **Motion restraint**: Never use `transition: all`. Never apply hover lift or elevation to non-interactive elements. No scroll-jacking or gratuitous bounce animations.

## Verification Gate

12. **Pre-push QA**: Before committing or pushing, verify valid HTML/CSS/JS, intact `__ascii.sky` hooks, **zero console or page errors**, and **zero horizontal overflow** at both desktop (`1440px`) and mobile (`390px`) viewports.
