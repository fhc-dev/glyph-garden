#!/usr/bin/env node
// usage: node check-sky.mjs [--time "2026-12-02 22:00"] [--tz America/New_York] [--lat 38] [--lon -85] [--no-precess] [--verbose]
// East longitude positive (Kentucky = -85). Prints alt/az of each star and which constellations are up.
import fs from 'fs';
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf('--' + k); return i < 0 ? d : a[i + 1]; };
const time = opt('time', '2026-12-02 22:00'), tz = opt('tz', 'America/New_York');
const lat = +opt('lat', 38), lon = +opt('lon', -85), verbose = a.includes('--verbose'), precess = !a.includes('--no-precess');
const D2R = Math.PI / 180, R2D = 180 / Math.PI;
// wall time in tz -> UTC ms (two-pass offset lookup via Intl)
function wallToUtc(str, zone) {
  const m = str.match(/^(\d+)-(\d+)-(\d+)[ T](\d+):(\d+)(?::(\d+))?$/); if (!m) throw new Error('bad --time');
  const asUtc = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0));
  const off = t => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(new Date(t)).map(x => [x.type, +x.value])); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - t; };
  let t = asUtc - off(asUtc); t = asUtc - off(t); return t;
}
const utc = wallToUtc(time, tz);
const jd = utc / 86400000 + 2440587.5, T = (jd - 2451545.0) / 36525;
const gmst = ((280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T) % 360 + 360) % 360;
const lst = ((gmst + lon) % 360 + 360) % 360;
// IAU 1976 precession J2000 -> date
function prec(ra, dec) {
  if (!precess) return [ra, dec];
  const z = (2306.2181 * T + 1.09468 * T * T) / 3600 * D2R, th = (2004.3109 * T - 0.42665 * T * T) / 3600 * D2R, ze = (2306.2181 * T + 0.30188 * T * T) / 3600 * D2R;
  const A = Math.cos(dec * D2R) * Math.sin(ra * D2R + z), B = Math.cos(th) * Math.cos(dec * D2R) * Math.cos(ra * D2R + z) - Math.sin(th) * Math.sin(dec * D2R), C = Math.sin(th) * Math.cos(dec * D2R) * Math.cos(ra * D2R + z) + Math.cos(th) * Math.sin(dec * D2R);
  return [((Math.atan2(A, B) + ze) * R2D % 360 + 360) % 360, Math.asin(C) * R2D];
}
function altaz(ra, dec) {
  const [r, d] = prec(ra, dec), H = (lst - r) * D2R, f = lat * D2R, dd = d * D2R;
  const sa = Math.sin(dd) * Math.sin(f) + Math.cos(dd) * Math.cos(f) * Math.cos(H);
  const alt = Math.asin(sa) * R2D;
  const az = (Math.atan2(-Math.cos(dd) * Math.sin(H), Math.sin(dd) * Math.cos(f) - Math.cos(dd) * Math.sin(f) * Math.cos(H)) * R2D + 360) % 360;
  return { alt, az };
}
const compass = az => ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(az / 45) % 8];
const data = JSON.parse(fs.readFileSync(new URL('./stars.json', import.meta.url)));
console.log(`UTC ${new Date(utc).toISOString()}  JD ${jd.toFixed(5)}  GMST ${(gmst / 15).toFixed(4)}h  LST ${(lst / 15).toFixed(4)}h  lat ${lat} lon ${lon}  precession ${precess ? 'on' : 'off'}`);
for (const [id, c] of Object.entries(data.constellations)) {
  const aa = c.stars.map(s => ({ s, ...altaz(s.ra_deg, s.dec_deg) }));
  const up = aa.filter(x => x.alt > 0), mean = aa.reduce((t, x) => t + x.alt, 0) / aa.length;
  const mid = aa.reduce((t, x) => t + x.az, 0) / aa.length;   // fine unless the set straddles north
  const cen = aa.slice().sort((p, q) => p.alt - q.alt)[Math.floor(aa.length / 2)];
  console.log(`${id.padEnd(4)} ${c.name.padEnd(32)} ${up.length}/${aa.length} stars up  median alt ${cen.alt.toFixed(1)}° az ${cen.az.toFixed(0)}° (${compass(cen.az)})  ${up.length === 0 ? 'BELOW HORIZON' : up.length === aa.length ? 'above horizon' : 'partly up'}`);
  if (verbose) for (const x of aa) console.log(`     ${String(x.s.id).padStart(6)} ${(x.s.name || x.s.bayer || '').padEnd(16)} alt ${x.alt.toFixed(1).padStart(6)}  az ${x.az.toFixed(1).padStart(6)}`);
}
