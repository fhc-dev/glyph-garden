# BRIEF r13 — 진짜 하늘을 사이트에 넣기 (constellation mode only)

Repo: this directory. `index.html` is a single self-contained file (Matter.js inlined). Keep it that way.
Data: `sky-data/stars.json` (68 stars, 65 line segments; d3-celestial / XHIP, BSD-3). Reference math: `tools/check-sky.mjs` (LST + alt/az + IAU-1976 precession; verified against astropy within 0.06°).

## Hard constraints
- Edit **only** `index.html`. Do not touch tools/ or sky-data/. Do not run git commit/push/remote commands. No deploy.
- Keep every existing `window.__ascii.*` hook and all behaviour (motion calm/natural/lively, eye rest, plants, fruit, reset popup, sky on/off toggle, weather, reduced-motion path) unchanged. Only constellation mode changes.
- No new network requests, no Geolocation API, no external libraries, no new files. Everything inline.
- Panel/UI text stays Korean with short English terms. Label format stays e.g. `오리온자리 · Orion` (use the existing `ko`/`latin` fields and the existing label code).
- Keep SKY timing constants (fade in/out 10 s, draw 20–30 s, hold 60–90 s, pause 60–120 s, first pause 8 s, retry 5 s), alpha, line level, MAX_COLS/MAX_ROWS box, and the dot-line drawing as they are.

## Changes
(a) **Real data.** Replace the memorized `[ra_hours, dec]` arrays in `CONSTELLATIONS` with the verified catalogue data embedded inline: per constellation the stars `{id, ra_deg, dec_deg, vmag}` (name only if you need it) and the line segments as pairs of star ids from `stars.json` (drop long metadata/licence prose to keep the embedded block compact; < 15 KB total, aim for ~6–8 KB). Keep the 7 existing `ko`/`latin` names (Ursa Major = Big Dipper asterism 7 stars; Orion 23 stars/24 lines; Cassiopeia; Cygnus; Lyra; Scorpius; Crux). Put a short comment with source + licence (BSD-3, Copyright (c) 2015 Olaf Frohn, d3-celestial/XHIP, https://github.com/ofrohn/d3-celestial) next to the data.

(b) **Visibility from the visitor's time and place.** Compute with the visitor's current `Date` (UTC), the observer lat/lon: Julian date → GMST → LST → for each star hour angle → alt/az. Use the same math as `tools/check-sky.mjs` (apply the same precession from J2000 to date). A constellation's centre = the mean unit vector of its stars (convert to alt/az). Evaluate at the moment a constellation is chosen (skyBegin); no per-frame astronomy.

(c) **Location, no Geolocation API.** Default from the browser time zone: `Intl.DateTimeFormat().resolvedOptions().timeZone` looked up in a small built-in table (~40–60 common IANA zones → [lat, lon], e.g. America/New_York 40.7,-74.0; America/Chicago; America/Denver; America/Los_Angeles; America/Anchorage; Pacific/Honolulu; America/Toronto; America/Mexico_City; America/Sao_Paulo; America/Argentina/Buenos_Aires; Europe/London; Europe/Paris; Europe/Berlin; Europe/Madrid; Europe/Rome; Europe/Moscow; Africa/Cairo; Africa/Johannesburg; Africa/Lagos; Asia/Dubai; Asia/Kolkata; Asia/Bangkok; Asia/Singapore; Asia/Shanghai; Asia/Seoul 37.6,127.0; Asia/Tokyo; Australia/Sydney; Australia/Perth; Pacific/Auckland; …). Fallback for unknown zones: latitude 38 N, longitude = UTC offset (from `getTimezoneOffset()`) × 15° (clamped to ±180). URL params `?lat=..&lon=..` override (either/both; validate lat in [-90,90], lon in [-180,180], ignore invalid values silently).

(d) **Show only what is up, in its real orientation.** In night mode (existing `skyIsNight()` gating stays) choose randomly (not the same as the last one) only among constellations whose centre altitude ≥ 15°. If none qualifies, show nothing (skyBegin returns false → existing retry logic is fine; make sure there is no busy loop and no error; in reduced-motion mode `sky` simply stays null). Draw each constellation as seen in the sky, not in a fixed pose: project every star's (alt, az) onto the screen with a local tangent-plane around the constellation centre: `x = Δaz·cos(alt_centre)` (wrap Δaz into ±180; to the right = increasing azimuth, i.e. what you see facing the constellation), `y = Δalt` (up = higher). Then reuse the existing fit-to-box scaling, dot rasterisation, line drawing, labels and fade logic. Do not rotate to “north up” or any fixed pose. Southern Cross stays hidden for northern latitudes automatically.

(e) Fade in/out timings and label format unchanged.

(f) **Hooks.** Add `window.__ascii.sky = { setTime(date), setLocation(lat, lon), visibleList() }`: 
- `setTime(date)`: `Date`, ISO string or ms number; `null` restores the real clock. Affects only the astronomy (not the day/night gating, which tests drive with `constellation.setNight`).
- `setLocation(lat, lon)`: override; `setLocation(null)` restores the zone/URL default.
- `visibleList()`: array of `{latin, ko, altitude, azimuth}` (degrees, rounded to 0.1) of the constellations whose centre altitude ≥ 15° at the current effective time/place. Also return, via an extra `allList()`, all 7 with their centre alt/az for debugging.
Keep `constellation.current/next/setNight/isActive` working exactly as before (`next()` must pick only visible ones; return null/whatever `current` returns when none).

(g)/(h) No other behaviour changes, no new buttons, no new panel rows.

## Checks to run yourself (Node only; no browser is available to you)
1. Extract your astronomy functions or re-implement in a throwaway `/tmp` script and confirm that for 2026-12-02 22:00 America/New_York (03:00 UTC Dec 3), lat 38, lon -85, centre altitudes put Cassiopeia and Orion above 15° and Scorpius/Crux below the horizon, matching `node tools/check-sky.mjs`.
2. `node --check` style syntax check of the extracted `<script>` block (e.g. write it to /tmp and run `node --check`).
3. Confirm the inline data block size in bytes and that `index.html` growth is < 20 KB.
End with a short summary of what you changed (function names/line ranges) and anything you were unsure about.
