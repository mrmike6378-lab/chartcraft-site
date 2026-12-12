/* ChartCraft core — calculations on astronomy-engine (MIT). See NOTES.md. */
'use strict';

/* ---------- Zodiac data ---------- */
const SIGNS = [
  {name:'Aries',       glyph:'\u2648', element:'Fire',  dates:'Mar 21 – Apr 19'},
  {name:'Taurus',      glyph:'\u2649', element:'Earth', dates:'Apr 20 – May 20'},
  {name:'Gemini',      glyph:'\u264A', element:'Air',   dates:'May 21 – Jun 20'},
  {name:'Cancer',      glyph:'\u264B', element:'Water', dates:'Jun 21 – Jul 22'},
  {name:'Leo',         glyph:'\u264C', element:'Fire',  dates:'Jul 23 – Aug 22'},
  {name:'Virgo',       glyph:'\u264D', element:'Earth', dates:'Aug 23 – Sep 22'},
  {name:'Libra',       glyph:'\u264E', element:'Air',   dates:'Sep 23 – Oct 22'},
  {name:'Scorpio',     glyph:'\u264F', element:'Water', dates:'Oct 23 – Nov 21'},
  {name:'Sagittarius', glyph:'\u2650', element:'Fire',  dates:'Nov 22 – Dec 21'},
  {name:'Capricorn',   glyph:'\u2651', element:'Earth', dates:'Dec 22 – Jan 19'},
  {name:'Aquarius',    glyph:'\u2652', element:'Air',   dates:'Jan 20 – Feb 18'},
  {name:'Pisces',      glyph:'\u2653', element:'Water', dates:'Feb 19 – Mar 20'}
];
function signOf(lon){
  const L = ((lon % 360) + 360) % 360;
  const i = Math.floor(L / 30);
  return { index:i, name:SIGNS[i].name, glyph:SIGNS[i].glyph, element:SIGNS[i].element,
           deg: L - i*30, lon: L };
}
function fmtDeg(d){ const w = Math.floor(d); const m = Math.floor((d - w) * 60); return w + '° ' + String(m).padStart(2,'0') + "'"; }

/* ---------- Cities (name, country, lat, lon, IANA timezone) ---------- */
const CITIES = [
  ['New York, USA', 40.7128, -74.0060, 'America/New_York'],
  ['Los Angeles, USA', 34.0522, -118.2437, 'America/Los_Angeles'],
  ['Chicago, USA', 41.8781, -87.6298, 'America/Chicago'],
  ['Houston, USA', 29.7604, -95.3698, 'America/Chicago'],
  ['Miami, USA', 25.7617, -80.1918, 'America/New_York'],
  ['San Francisco, USA', 37.7749, -122.4194, 'America/Los_Angeles'],
  ['Seattle, USA', 47.6062, -122.3321, 'America/Los_Angeles'],
  ['Denver, USA', 39.7392, -104.9903, 'America/Denver'],
  ['Anchorage, USA', 61.2181, -149.9003, 'America/Anchorage'],
  ['Honolulu, USA', 21.3099, -157.8581, 'Pacific/Honolulu'],
  ['Toronto, Canada', 43.6532, -79.3832, 'America/Toronto'],
  ['Vancouver, Canada', 49.2827, -123.1207, 'America/Vancouver'],
  ['Mexico City, Mexico', 19.4326, -99.1332, 'America/Mexico_City'],
  ['São Paulo, Brazil', -23.5505, -46.6333, 'America/Sao_Paulo'],
  ['London, UK', 51.5074, -0.1278, 'Europe/London'],
  ['Paris, France', 48.8566, 2.3522, 'Europe/Paris'],
  ['Berlin, Germany', 52.5200, 13.4050, 'Europe/Berlin'],
  ['Madrid, Spain', 40.4168, -3.7038, 'Europe/Madrid'],
  ['Rome, Italy', 41.9028, 12.4964, 'Europe/Rome'],
  ['Amsterdam, Netherlands', 52.3676, 4.9041, 'Europe/Amsterdam'],
  ['Stockholm, Sweden', 59.3293, 18.0686, 'Europe/Stockholm'],
  ['Moscow, Russia', 55.7558, 37.6173, 'Europe/Moscow'],
  ['Cairo, Egypt', 30.0444, 31.2357, 'Africa/Cairo'],
  ['Lagos, Nigeria', 6.5244, 3.3792, 'Africa/Lagos'],
  ['Johannesburg, South Africa', -26.2041, 28.0473, 'Africa/Johannesburg'],
  ['Dubai, UAE', 25.2048, 55.2708, 'Asia/Dubai'],
  ['Karachi, Pakistan', 24.8608, 67.0011, 'Asia/Karachi'],
  ['Mumbai, India', 19.0760, 72.8777, 'Asia/Kolkata'],
  ['Delhi, India', 28.6139, 77.2090, 'Asia/Kolkata'],
  ['Dhaka, Bangladesh', 23.8103, 90.4125, 'Asia/Dhaka'],
  ['Bangkok, Thailand', 13.7563, 100.5018, 'Asia/Bangkok'],
  ['Singapore', 1.3521, 103.8198, 'Asia/Singapore'],
  ['Hong Kong', 22.3193, 114.1694, 'Asia/Hong_Kong'],
  ['Beijing, China', 39.9042, 116.4074, 'Asia/Shanghai'],
  ['Tokyo, Japan', 35.6762, 139.6503, 'Asia/Tokyo'],
  ['Seoul, South Korea', 37.5665, 126.9780, 'Asia/Seoul'],
  ['Jakarta, Indonesia', -6.2088, 106.8456, 'Asia/Jakarta'],
  ['Sydney, Australia', -33.8688, 151.2093, 'Australia/Sydney'],
  ['Melbourne, Australia', -37.8136, 144.9631, 'Australia/Melbourne'],
  ['Auckland, New Zealand', -36.8485, 174.7633, 'Pacific/Auckland']
];

/* ---------- Timezone conversion (built-in Intl, handles historical DST) ---------- */
function tzOffsetMs(timeZone, date){
  const dtf = new Intl.DateTimeFormat('en-US', { timeZone, hourCycle:'h23',
    year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', second:'2-digit' });
  const p = {};
  for (const part of dtf.formatToParts(date)) p[part.type] = part.value;
  const asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return asUTC - Math.floor(date.getTime() / 1000) * 1000;
}
function zonedTimeToUTC(y, mo, d, h, mi, timeZone){
  const guess = Date.UTC(y, mo - 1, d, h, mi, 0);
  let utc = guess - tzOffsetMs(timeZone, new Date(guess));
  const off2 = tzOffsetMs(timeZone, new Date(utc));
  if (off2 !== tzOffsetMs(timeZone, new Date(guess))) utc = guess - off2;
  return new Date(utc);
}

/* ---------- Chart computation ---------- */
function planetLon(body, date){
  if (body === 'Sun')  return Astronomy.SunPosition(date).elon;
  if (body === 'Moon') return Astronomy.EclipticGeoMoon(date).lon;
  return Astronomy.Ecliptic(Astronomy.GeoVector(body, date, true)).elon;
}
function ascendant(date, lat, lon){
  const gast = Astronomy.SiderealTime(date);            // hours
  let lstDeg = (gast * 15 + lon) % 360; if (lstDeg < 0) lstDeg += 360;
  const ramc = lstDeg * Math.PI / 180;
  const eps  = 23.4393 * Math.PI / 180;                  // mean obliquity (engine-accurate to arcminutes for this purpose)
  const phi  = lat * Math.PI / 180;
  let asc = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps))) * 180 / Math.PI;
  return ((asc % 360) + 360) % 360;
}
function computeChart(dateUTC, lat, lon){
  const out = {};
  for (const b of ['Sun','Moon','Mercury','Venus','Mars']) out[b.toLowerCase()] = signOf(planetLon(b, dateUTC));
  out.ascendant = signOf(ascendant(dateUTC, lat, lon));
  return out;
}

/* ---------- Chart wheel (SVG) ---------- */
function wheelSVG(chart, size){
  size = size || 320;
  const c = size / 2, R = size / 2 - 6, rIn = R * 0.66, rPl = R * 0.47;
  // screen angle: Aries 0° at left, longitude increasing counter-clockwise (traditional wheel)
  const pt = (lon, r) => {
    const a = (180 - lon) * Math.PI / 180;
    return [c + r * Math.cos(a), c - r * Math.sin(a)];
  };
  let s = `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Birth chart wheel" style="max-width:100%;height:auto">`;
  s += `<circle cx="${c}" cy="${c}" r="${R}" fill="#170b36" stroke="#caa14e" stroke-width="1.5"/>`;
  s += `<circle cx="${c}" cy="${c}" r="${rIn}" fill="none" stroke="#3d2a7a"/>`;
  s += `<circle cx="${c}" cy="${c}" r="${rPl + 14}" fill="none" stroke="#3d2a7a" stroke-dasharray="2 4"/>`;
  for (let i = 0; i < 12; i++){
    const [x1, y1] = pt(i * 30, rIn), [x2, y2] = pt(i * 30, R);
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#3d2a7a"/>`;
    const [gx, gy] = pt(i * 30 + 15, (R + rIn) / 2);
    s += `<text x="${gx}" y="${gy}" fill="#e8c476" font-size="${size * 0.062}" text-anchor="middle" dominant-baseline="middle">${SIGNS[i].glyph}</text>`;
  }
  // Ascendant marker
  const [ax1, ay1] = pt(chart.ascendant.lon, rPl + 14), [ax2, ay2] = pt(chart.ascendant.lon, R);
  s += `<line x1="${ax1}" y1="${ay1}" x2="${ax2}" y2="${ay2}" stroke="#e8c476" stroke-width="2"/>`;
  const [atx, aty] = pt(chart.ascendant.lon, rPl - 2);
  s += `<text x="${atx}" y="${aty}" fill="#e8c476" font-size="11" text-anchor="middle">ASC</text>`;
  const glyphs = { sun:'\u2609', moon:'\u263D', mercury:'\u263F', venus:'\u2640', mars:'\u2642' };
  for (const k of ['sun','moon','mercury','venus','mars']){
    const [x, y] = pt(chart[k].lon, rPl);
    s += `<circle cx="${x}" cy="${y}" r="11" fill="#2a1960" stroke="#9d7bff"/>`;
    s += `<text x="${x}" y="${y}" fill="#fff" font-size="13" text-anchor="middle" dominant-baseline="middle">${glyphs[k]}</text>`;
  }
  s += `<text x="${c}" y="${c}" fill="#c9bdf0" font-size="12" text-anchor="middle">\u2726</text></svg>`;
  return s;
}

/* ---------- Shared form helper ---------- */
function fillCitySelect(sel, manualWrap){
  CITIES.forEach((ct, i) => {
    const o = document.createElement('option');
    o.value = i; o.textContent = ct[0]; sel.appendChild(o);
  });
  const o = document.createElement('option');
  o.value = 'manual'; o.textContent = 'Other — enter coordinates manually'; sel.appendChild(o);
  sel.addEventListener('change', () => {
    if (manualWrap) manualWrap.classList.toggle('hidden', sel.value !== 'manual');
  });
}
function readPlace(prefix){
  const sel = document.getElementById(prefix + '-city');
  if (sel.value === 'manual'){
    return { lat: parseFloat(document.getElementById(prefix + '-lat').value),
             lon: parseFloat(document.getElementById(prefix + '-lon').value),
             tz:  document.getElementById(prefix + '-tz').value || 'UTC', name:'your chosen place' };
  }
  const ct = CITIES[+sel.value];
  return { lat: ct[1], lon: ct[2], tz: ct[3], name: ct[0] };
}
function parseDateInput(id){
  const v = document.getElementById(id).value; if (!v) return null;
  const [y, m, d] = v.split('-').map(Number); return { y, m, d };
}
function parseTimeInput(id){
  const v = document.getElementById(id).value; if (!v) return null;
  const [h, mi] = v.split(':').map(Number); return { h, mi };
}

/* True North Node longitude (AST-KW-016): the ascending node of the Moon's
   osculating orbit at the given moment, from the Moon's geocentric position
   and velocity (finite difference). Validated against published true-node
   ingress dates (Aries 17 Jul 2023, Pisces 11 Jan 2025, Aquarius 27 Jul 2026)
   in tests/accuracy.test.js. */
function trueNodeLon(date){
  const eps = 23.4392911 * Math.PI / 180;
  const ecl = d => {
    const v = Astronomy.GeoMoon(d);
    return { x: v.x,
             y: v.y * Math.cos(eps) + v.z * Math.sin(eps),
             z: -v.y * Math.sin(eps) + v.z * Math.cos(eps) };
  };
  const t = date.getTime(), h = 3600000;
  const r = ecl(date), r1 = ecl(new Date(t - h)), r2 = ecl(new Date(t + h));
  const v = { x: r2.x - r1.x, y: r2.y - r1.y, z: r2.z - r1.z };
  const n = { x: r.y * v.z - r.z * v.y, y: r.z * v.x - r.x * v.z };
  const lon = Math.atan2(n.x, -n.y) * 180 / Math.PI;
  /* GeoMoon is J2000 equatorial; add general precession (~50.29"/yr) to
     express the node in the tropical zodiac of date, as published
     true-node ingress dates assume. Without this the node reads ~0.35 deg
     early in 2025 and ingresses land ~2 days ahead of published dates. */
  const years = (t - Date.UTC(2000, 0, 1, 12)) / (365.25 * 86400000);
  return ((lon + years * 50.29 / 3600) % 360 + 360) % 360;
}

/* Mean Black Moon Lilith: mean longitude of the Moon's apogee (the empty
   focus of the lunar orbit), Meeus mean-elements polynomial. The apogee is
   opposite the mean perigee longitude. Disclosed as MEAN on the page —
   true/osculating Lilith can differ by several degrees. */
function meanLilithLon(date) {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const T = (jd - 2451545.0) / 36525;
  const perigee = 83.3532465 + 4069.0137287 * T - 0.0103200 * T * T
    - (T * T * T) / 80053 + (T * T * T * T) / 18999000;
  return ((perigee + 180) % 360 + 360) % 360;
}
