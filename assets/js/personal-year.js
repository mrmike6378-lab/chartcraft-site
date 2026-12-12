/* ChartCraft Personal Year calculator (AST-CNT-005).
   Method, stated on the page: personal year = birth month + birth day +
   calendar year, digits summed and reduced to 1-9 — except that a total
   landing on 11 or 22 is kept as a master number (its root 2 or 4 shown
   alongside). Themes, not predictions. */
'use strict';

const PY_THEMES = {
  1: ['New beginnings', 'A 1 year is read as the start of a fresh nine-year cycle: planting seeds, acting independently, and choosing a direction rather than drifting. Themes, not predictions — the year favours beginnings you actually make.'],
  2: ['Patience and partnership', 'A 2 year is read as a season of diplomacy, patience and quiet growth behind the scenes. Relationships and timing matter more than force; what was planted last year needs tending, not pushing.'],
  3: ['Expression and visibility', 'A 3 year is read as creative and social: writing, speaking, being seen, and enjoying people. The theme is expression — with a side of scattering energy if everything gets a yes.'],
  4: ['Building and order', 'A 4 year is read as practical: work, health, home and systems. It is the year for foundations and honest effort, where steady routines compound and shortcuts show.'],
  5: ['Change and freedom', 'A 5 year is read as movement: travel, change of scene or role, and loosening what has gone stale. The theme is adaptability — freedom used well, not restlessness for its own sake.'],
  6: ['Home and responsibility', 'A 6 year is read as domestic and relational: home, family, care and commitments made or honoured. The theme is responsibility chosen with love, and boundaries around over-giving.'],
  7: ['Reflection and study', 'A 7 year is read as inward: study, rest, spiritual or analytical depth, and time alone that actually restores. The theme is understanding before the next push — not forcing outcomes.'],
  8: ['Ambition and harvest', 'An 8 year is read as material: career, money and recognition, harvesting what earlier years built. The theme is authority used fairly — power and resources handled with integrity.'],
  9: ['Completion and release', 'A 9 year is read as the end of a cycle: finishing, forgiving, clearing out and making room. The theme is completion with generosity, so the next cycle starts clean.'],
  11: ['Master number 11 — inspiration', 'An 11 personal year carries the themes of a 2 year (patience, partnership, intuition) at higher voltage: inspiration, sensitivity and insight. It is read as a year to trust inner signals while staying grounded in practical care.'],
  22: ['Master number 22 — the builder', 'A 22 personal year carries the themes of a 4 year (building, order, foundations) at larger scale: turning a vision into something real and lasting. It is read as ambitious, practical, and demanding of honest effort.']
};

function universalYear(year) {
  const digits = String(year).split('').map(Number);
  let total = digits.reduce((a, b) => a + b, 0);
  const steps = [digits.join(' + ') + ' = ' + total];
  while (total > 9 && total !== 11 && total !== 22) {
    const d = String(total).split('').map(Number);
    const next = d.reduce((a, b) => a + b, 0);
    steps.push(d.join(' + ') + ' = ' + next);
    total = next;
  }
  return { number: total, root: total === 11 ? 2 : total === 22 ? 4 : total, steps };
}

function personalYear(month, day, year) {
  const digits = (String(month) + String(day) + String(year)).split('').map(Number);
  const steps = [];
  let total = digits.reduce((a, b) => a + b, 0);
  steps.push(digits.join(' + ') + ' = ' + total);
  while (total > 9 && total !== 11 && total !== 22) {
    const d = String(total).split('').map(Number);
    const next = d.reduce((a, b) => a + b, 0);
    steps.push(d.join(' + ') + ' = ' + next);
    total = next;
  }
  return { number: total, root: total === 11 ? 2 : total === 22 ? 4 : total, steps };
}

(function () {
  const $ = id => document.getElementById(id);
  $('py-form').addEventListener('submit', e => {
    e.preventDefault();
    const d = parseDateInput('py-date'); if (!d) return;
    const thisYear = new Date().getFullYear();
    const cur = personalYear(d.m, d.d, thisYear);
    const nxt = personalYear(d.m, d.d, thisYear + 1);

    $('py-number').textContent = cur.number;
    $('py-pos').textContent = 'Your personal year for ' + thisYear + ' is ' + cur.number +
      (cur.number > 9 ? ' (master number, root ' + cur.root + ')' : '') +
      ' — worked from your birth month and day: ' + cur.steps.join(' → ') + '.';
    $('py-title').textContent = thisYear + ': ' + PY_THEMES[cur.number][0];
    $('py-text').textContent = PY_THEMES[cur.number][1];
    $('py-next').textContent = 'Next year (' + (thisYear + 1) + ') your personal year becomes ' + nxt.number +
      (nxt.number > 9 ? ' (master number, root ' + nxt.root + ')' : '') + ' — ' + PY_THEMES[nxt.number][0].toLowerCase() +
      '. Worked: ' + nxt.steps.join(' → ') + '.';
    const uy = universalYear(thisYear);
    const uyNext = universalYear(thisYear + 1);
    $('py-universal').textContent = 'The Universal Year for ' + thisYear + ' is ' + uy.number +
      (uy.number > 9 ? ' (master number, root ' + uy.root + ')' : '') + ' — ' + PY_THEMES[uy.number][0].toLowerCase() +
      ' for everyone (' + uy.steps.join(' → ') + '). ' + (thisYear + 1) + ' is Universal Year ' + uyNext.number +
      (uyNext.number > 9 ? ' (master number, root ' + uyNext.root + ')' : '') + ' — ' + PY_THEMES[uyNext.number][0].toLowerCase() +
      ' (' + uyNext.steps.join(' → ') + '). The Universal Year is the shared backdrop; your Personal Year is how it lands for you. Themes, not predictions.';
    $('py-note').textContent = 'Method: birth month + birth day + calendar year, digits summed and reduced to 1–9, keeping 11 and 22 as master numbers. Personal years run January to December in this method; some numerologists start the cycle at your birthday — if yours is late in the year, read the current theme as blending into the next. Entertainment and self-reflection only: themes, not predictions.';

    const res = $('py-result');
    res.classList.remove('hidden');
    res.scrollIntoView({ behavior: 'smooth' });
  });
})();
