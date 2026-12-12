/* ChartCraft Saturn Return calculator (AST-CNT-004).
   Method, stated on the page: natal Saturn longitude from the birth moment;
   each return's exact date(s) are when transiting Saturn crosses that degree
   (root-found on the astronomy-engine ephemeris, retrograde triple passes
   kept); the return WINDOW is the span during which transiting Saturn is
   within 3 degrees of the natal degree. Timing only — no outcome claims. */
'use strict';

(function () {
  const $ = id => document.getElementById(id);
  fillCitySelect($('sr-city'), $('sr-manual'));
  $('sr-unknown').addEventListener('change', e => { $('sr-time').disabled = e.target.checked; });

  const wrap = x => ((x + 540) % 360) - 180;
  const saturnDiff = (t, natalLon) => wrap(planetLon('Saturn', new Date(t)) - natalLon);
  const DAY = 86400000, YEAR = 365.25 * DAY;

  function crossings(natalLon, startMs, endMs) {
    const out = [];
    let prevT = startMs, prevD = saturnDiff(startMs, natalLon);
    for (let t = startMs + DAY; t <= endMs; t += DAY) {
      const d = saturnDiff(t, natalLon);
      if (((prevD < 0 && d > 0) || (prevD > 0 && d < 0)) && Math.abs(prevD) < 90 && Math.abs(d) < 90) {
        let a = prevT, b = t, da = prevD;
        for (let i = 0; i < 40; i++) {
          const m = (a + b) / 2, dm = saturnDiff(m, natalLon);
          if ((da < 0) === (dm < 0)) { a = m; da = dm; } else b = m;
        }
        out.push((a + b) / 2);
      }
      prevT = t; prevD = d;
    }
    return out;
  }

  function returnWindow(natalLon, exactMs) {
    /* first/last day within 3° orb, scanned daily around the exact pass(es) */
    let first = null, last = null;
    for (let t = exactMs[0] - 2 * YEAR; t <= exactMs[exactMs.length - 1] + 2 * YEAR; t += DAY) {
      if (Math.abs(saturnDiff(t, natalLon)) <= 3) {
        if (first === null) first = t;
        last = t;
      }
    }
    return { start: first, end: last };
  }

  const fmtDate = ms => new Date(ms).toLocaleDateString('en-GB',
    { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const ORD = ['First', 'Second', 'Third'];

  $('sr-form').addEventListener('submit', e => {
    e.preventDefault();
    const d = parseDateInput('sr-date'); if (!d) return;
    const entered = parseTimeInput('sr-time');
    const unknown = $('sr-unknown').checked || !entered;
    const t = unknown ? { h: 12, mi: 0 } : entered;
    const place = readPlace('sr');
    if (isNaN(place.lat) || isNaN(place.lon)) { alert('Please enter valid coordinates for your birth place.'); return; }
    let birthUTC;
    try { birthUTC = zonedTimeToUTC(d.y, d.m, d.d, t.h, t.mi, place.tz); }
    catch (err) { alert('That timezone name was not recognised. Please use an IANA name such as Europe/London.'); return; }

    const natalLon = planetLon('Saturn', birthUTC);
    const natal = signOf(natalLon);
    const birthMs = birthUTC.getTime();
    const now = Date.now();

    const returns = [1, 2, 3].map(n => {
      const centre = birthMs + n * 29.457 * YEAR;
      const exact = crossings(natalLon, centre - 3 * YEAR, centre + 3 * YEAR);
      const win = exact.length ? returnWindow(natalLon, exact) : { start: null, end: null };
      return { n, exact, win };
    });

    $('sr-sign').textContent = '♄ ' + natal.name;
    $('sr-pos').textContent = 'Your natal Saturn was at ' + fmtDeg(natal.deg) + ' of ' + natal.name +
      ' (' + natal.element + ' sign) at your birth moment. Saturn returns to that exact degree roughly every 29½ years.';

    let phase;
    const inWin = returns.find(r => r.win.start !== null && now >= r.win.start && now <= r.win.end);
    if (inWin) {
      phase = 'You are in your ' + ORD[inWin.n - 1].toLowerCase() + ' Saturn return window now ' +
        '(' + fmtDate(inWin.win.start) + ' – ' + fmtDate(inWin.win.end) + '). ' +
        'In astrology this is read as a season of review and restructuring — a timing window, not a verdict on your life.';
    } else {
      const next = returns.find(r => r.win.start !== null && now < r.win.start);
      if (next && next.n === 1) {
        phase = 'Your first Saturn return window has not begun yet — it opens ' + fmtDate(next.win.start) +
          ', when you will be about ' + Math.floor((next.win.start - birthMs) / YEAR) + '. Until then, Saturn is still on its first lap of your chart.';
      } else if (next) {
        phase = 'You are between returns. Your ' + ORD[next.n - 1].toLowerCase() + ' Saturn return window opens ' +
          fmtDate(next.win.start) + ', at about age ' + Math.floor((next.win.start - birthMs) / YEAR) + '.';
      } else {
        phase = 'All three of your Saturn return windows are in the past — a full three laps of Saturn through your chart.';
      }
    }
    $('sr-phase').textContent = phase;

    $('sr-rows').innerHTML = returns.map(r => {
      const exactTxt = r.exact.length
        ? r.exact.map(ms => fmtDate(ms)).join(' · ') +
          (r.exact.length > 1 ? ' (Saturn crosses your degree ' + r.exact.length + ' times — direct, retrograde, direct)' : '')
        : '—';
      const age = r.exact.length ? Math.floor((r.exact[0] - birthMs) / YEAR) : '—';
      const status = (r.win.start !== null && now >= r.win.start && now <= r.win.end) ? 'In this window now'
        : (r.win.end !== null && now > r.win.end) ? 'Window passed' : 'Ahead';
      return '<tr><td>' + ORD[r.n - 1] + ' return</td><td>' +
        (r.win.start !== null ? fmtDate(r.win.start) + ' – ' + fmtDate(r.win.end) : '—') +
        '</td><td>' + exactTxt + '</td><td>~' + age + '</td><td>' + status + '</td></tr>';
    }).join('');

    $('sr-note').textContent = unknown
      ? 'Calculated from your birth date (midday used). Saturn moves only a few arcminutes a day, so a birth time would shift these dates by days at most — the windows stand either way.'
      : 'Calculated from your exact birth moment. Dates are UTC; your local calendar date may differ by one day depending on timezone.';

    const res = $('sr-result');
    res.classList.remove('hidden');
    res.scrollIntoView({ behavior: 'smooth' });
  });
})();
