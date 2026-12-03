# BRIEF r13b — Orion 7 stars + centred placement (constellation mode only)

Repo: this directory; edit **only `index.html`** (it loads `vendor/matter.min.js` via a script tag at dev time; do not touch that). Do not run git commit/push/remote commands. No deploy. No new network calls, no Geolocation API, no libraries.
Current state (r13): constellations come from inline catalogue data; visibility by centre altitude ≥ `SKY.MIN_ALT` (15°); drawn with real alt/az orientation; hooks `window.__ascii.sky {setTime, setLocation, visibleList, allList}` and `constellation.*`.

## Changes (only these two)
1. **Orion = 7 bright stars only.** Replace Orion's 23-star list by exactly these (keep the same data format and catalogue values already inline for them): Betelgeuse HIP 27989, Bellatrix 25336, Mintaka 25930, Alnilam 26311, Alnitak 26727, Saiph 27366, Rigel 24436. Lines (classic hourglass, as id pairs): shoulders 27989–25336; belt 26727–26311, 26311–25930; belt to body 27989–26727 and 25336–25930; belt to feet 26727–27366 and 25930–24436; feet 27366–24436. (Note in a one-line comment that the Mintaka–Rigel and Saiph–Rigel segments are the classic hourglass, not the d3-celestial line set.) The Orion visibility altitude (centre of these 7 stars) should be computed from the 7 stars. All other constellations stay exactly as they are. Inline data must not get larger than before (it will shrink).
2. **Centred placement.** Keep the real orientation: the alt/az tangent-plane projection (rotation/tilt, and the mirror sense: right = increasing azimuth, up = higher altitude) stays exactly as is, and the existing fit-to-box scaling. But place every constellation so the centre of its star bounding box is at the horizontal centre of the viewport and at the vertical centre of the free sky band that `skyRoom()` already computes (below the panel/moon, above the half-floor line), instead of offsetting by azimuth. The label stays centred under the figure and must still stay on screen. Keep the visibility rule, hooks, labels (`오리온자리 · Orion`), fade timings, eye-rest, performance (computation only at skyBegin; nothing new per frame).

## Checks to run yourself (Node only; no browser)
1. Extract the `<script>` to /tmp and `node --check` it.
2. Confirm in a throwaway /tmp script that for 2026-12-02 22:00 America/New_York (03:00 UTC Dec 3), lat 38 lon -85, Orion's centre altitude (7 stars) is above 15° and Scorpius/Crux are below the horizon.
3. Report the inline data block size in bytes before/after.
End with a short summary of what changed (function names/line ranges) and anything unsure.
