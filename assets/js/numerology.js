/* ChartCraft Numerology hub (AST-CNT-007): core numbers in one result —
   Life Path (birth date, component reduction, masters 11/22/33 kept),
   Destiny/Expression (full name, Pythagorean + Chaldean both shown),
   Personal Year (current + next, masters 11/22 kept). Methods stated on
   the page; everything calculated in the browser, no email gate. */
'use strict';

const NUM_PYTH = { A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,I:9,J:1,K:2,L:3,M:4,N:5,O:6,P:7,Q:8,R:9,S:1,T:2,U:3,V:4,W:5,X:6,Y:7,Z:8 };
const NUM_CHAL = { A:1,B:2,C:3,D:4,E:5,F:8,G:3,H:5,I:1,J:1,K:2,L:3,M:4,N:5,O:7,P:8,Q:1,R:2,S:3,T:4,U:6,V:6,W:6,X:5,Y:1,Z:7 };
const NUM_THEME = {
  1:'independence and beginnings', 2:'partnership and patience', 3:'expression and creativity',
  4:'building and order', 5:'change and freedom', 6:'care and responsibility',
  7:'study and inner life', 8:'ambition and material mastery', 9:'compassion and completion',
  11:'master number — inspiration and intuition (root 2)',
  22:'master number — building at scale (root 4)',
  33:'master number — teaching and healing (root 6)'
};

function numDigitSum(n){ let s = 0; while (n > 0){ s += n % 10; n = Math.floor(n / 10); } return s; }
function numReduce(n, masters){
  while (n > 9 && masters.indexOf(n) === -1) n = numDigitSum(n);
  return n;
}
function numLifePath(y, m, d){
  const rm = numReduce(m, [11,22,33]), rd = numReduce(d, [11,22,33]), ry = numReduce(y, [11,22,33]);
  const total = numReduce(rm + rd + ry, [11,22,33]);
  return { number: total, raw: rm + rd + ry, steps: 'month ' + m + ' → ' + rm + ', day ' + d + ' → ' + rd + ', year ' + y + ' → ' + ry +
           '; ' + rm + ' + ' + rd + ' + ' + ry + ' = ' + (rm + rd + ry) + ' → ' + total };
}
function numDestiny(name, table){
  const letters = name.toUpperCase().split('').filter(ch => table[ch]);
  if (!letters.length) return null;
  let total = letters.reduce((a, ch) => a + table[ch], 0);
  const steps = [letters.map(ch => ch + '=' + table[ch]).join('  ') + '  →  total ' + total];
  while (total > 9 && total !== 11 && total !== 22 && total !== 33){
    const d = String(total).split('').map(Number);
    const next = d.reduce((a, b) => a + b, 0);
    steps.push(d.join(' + ') + ' = ' + next);
    total = next;
  }
  return { number: total, raw: letters.reduce((a, ch) => a + table[ch], 0), steps: steps.join('   ·   ') };
}
function numPersonalYear(m, d, year){
  const digits = (String(m) + String(d) + String(year)).split('').map(Number);
  let total = digits.reduce((a, b) => a + b, 0);
  const steps = [digits.join(' + ') + ' = ' + total];
  while (total > 9 && total !== 11 && total !== 22){
    const dd = String(total).split('').map(Number);
    const next = dd.reduce((a, b) => a + b, 0);
    steps.push(dd.join(' + ') + ' = ' + next);
    total = next;
  }
  return { number: total, steps: steps.join(' → ') };
}

(function () {
  const $ = id => document.getElementById(id);
  $('num-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('num-name').value.trim();
    const v = $('num-date').value; if (!v) return;
    const [y, m, d] = v.split('-').map(Number);
    const lp = numLifePath(y, m, d);
    const dp = numDestiny(name, NUM_PYTH);
    const dc = numDestiny(name, NUM_CHAL);
    if (!dp) { alert('Please enter a name using letters A–Z.'); return; }
    const thisYear = new Date().getFullYear();
    const py = numPersonalYear(m, d, thisYear);
    const pyNext = numPersonalYear(m, d, thisYear + 1);

    $('num-lp').textContent = lp.number;
    $('num-lp-text').textContent = 'Life Path ' + lp.number + ' — ' + NUM_THEME[lp.number] +
      '. Worked: ' + lp.steps + '. Full reading on the Life Path page.';
    $('num-destiny').textContent = dp.number;
    $('num-destiny-text').textContent = 'Destiny ' + dp.number + ' (Pythagorean) — ' + NUM_THEME[dp.number] +
      '. Letter by letter: ' + dp.steps + '. By the Chaldean method your destiny number is ' + dc.number +
      ' — ' + NUM_THEME[dc.number] + ' (' + dc.steps + '). Both methods are shown because the traditions differ; Pythagorean is the modern default.';
    $('num-py').textContent = py.number;
    $('num-py-text').textContent = 'Personal year ' + py.number + ' in ' + thisYear + ' — ' + NUM_THEME[py.number] +
      '. Worked: ' + py.steps + '. Next year (' + (thisYear + 1) + ') it becomes ' + pyNext.number +
      ' — ' + NUM_THEME[pyNext.number] + ' (' + pyNext.steps + ').';
    /* Personality number: consonants only (Y consonant unless no A/E/I/O/U) */
    const lettersAll = name.toUpperCase().split('').filter(ch => NUM_PYTH[ch]);
    const hasVowel = lettersAll.some(ch => 'AEIOU'.indexOf(ch) !== -1);
    const consonants = lettersAll.filter(ch => 'AEIOU'.indexOf(ch) === -1 && (hasVowel || ch !== 'Y'));
    let persTotal = consonants.reduce((a, ch) => a + NUM_PYTH[ch], 0);
    const persRaw = persTotal;
    persTotal = numReduce(persTotal, [11, 22, 33]);
    $('num-personality').textContent = 'Your personality number is ' + persTotal +
      ' (Pythagorean, consonants only: ' + consonants.map(ch => ch + '=' + NUM_PYTH[ch]).join('  ') +
      ' → ' + persRaw + (persRaw !== persTotal ? ' → ' + persTotal : '') +
      ') — read as the self you show the world: ' + NUM_THEME[persTotal] + '.';
    /* Karmic debt check: 13/14/16/19 as pre-reduction totals */
    const KD = { 13:'13/4 — read as a lesson in focus and honest work', 14:'14/5 — read as a lesson in freedom with responsibility',
                 16:'16/7 — read as a lesson in humility and inner rebuilding', 19:'19/1 — read as a lesson in independence with compassion' };
    const kdHits = [];
    if (KD[lp.raw]) kdHits.push('Life Path total ' + lp.raw + ' (' + KD[lp.raw] + ')');
    if (KD[dp.raw]) kdHits.push('Destiny total ' + dp.raw + ' (' + KD[dp.raw] + ')');
    if (KD[persRaw]) kdHits.push('Personality total ' + persRaw + ' (' + KD[persRaw] + ')');
    $('num-karmic').textContent = kdHits.length
      ? 'Karmic debt number present: ' + kdHits.join('; ') + '. In numerology tradition these totals mark a specific growth lesson carried into this life — a theme to work with, not a verdict.'
      : 'No karmic debt numbers (13, 14, 16, 19) appear in your core-number totals.';
    const bd = numReduce(d, [11, 22]);
    $('num-birthday').textContent = 'Your birthday number is ' + bd + ' (from day ' + d +
      (bd !== d ? ', reduced' + (bd > 9 ? ' and kept as a master number' : '') : '') +
      ') — read as a supporting talent: ' + NUM_THEME[bd] + '.';
    $('num-note').textContent = 'Methods: Life Path by component reduction of your birth date (masters 11/22/33 kept); Destiny from your full name as entered, Pythagorean and Chaldean both shown (masters 11/22/33 kept); Personal Year from birth month + day + calendar year (masters 11/22 kept). Your name and birth date are processed only in your browser — never uploaded, stored, or gated behind an email. Entertainment and self-reflection only.';

    const res = $('num-result');
    res.classList.remove('hidden');
    res.scrollIntoView({ behavior: 'smooth' });
  });
})();
