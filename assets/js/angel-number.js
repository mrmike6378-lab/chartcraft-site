/* ChartCraft Angel Number (AST-CNT-011). Method disclosed on page:
   all birth-date digits summed, master numbers 11/22/33 kept. Other
   traditions exist (life-path number, repeating sightings) and are named
   as alternatives, not hidden. No manifestation/outcome claims. */
'use strict';

const AN_TEXT = {
  1: ['New beginnings', 'Angel number 1 is traditionally read as a sign of fresh starts and self-reliance — a nudge to trust your own direction.'],
  2: ['Balance and partnership', 'Angel number 2 is traditionally read as harmony, patience and cooperation — relationships and timing over force.'],
  3: ['Expression and joy', 'Angel number 3 is traditionally read as creativity and communication — saying the thing, making the thing.'],
  4: ['Stability and foundations', 'Angel number 4 is traditionally read as protection through structure — steady work, solid ground.'],
  5: ['Change and freedom', 'Angel number 5 is traditionally read as movement and transition — change arriving, adaptability asked for.'],
  6: ['Care and home', 'Angel number 6 is traditionally read as love, family and responsibility — tending what matters.'],
  7: ['Inner wisdom', 'Angel number 7 is traditionally read as introspection and spiritual study — answers found by looking inward.'],
  8: ['Abundance and mastery', 'Angel number 8 is traditionally read as material mastery and cause-and-effect — effort meeting return.'],
  9: ['Completion and compassion', 'Angel number 9 is traditionally read as endings that make room — generosity, release, the wider good.'],
  11: ['Master number 11 — illumination', 'Angel number 11 is read as intuition at higher voltage (root 2): insight, inspiration, and trusting inner signals.'],
  22: ['Master number 22 — the builder', 'Angel number 22 is read as vision made practical (root 4): big ideas given foundations.'],
  33: ['Master number 33 — the teacher', 'Angel number 33 is read as compassion in action (root 6): healing and uplifting others.']
};

function angelNumber(y, m, d) {
  const digits = (String(y) + String(m).padStart(2, '0') + String(d).padStart(2, '0')).split('').map(Number);
  let total = digits.reduce((a, b) => a + b, 0);
  const steps = [digits.join(' + ') + ' = ' + total];
  while (total > 9 && total !== 11 && total !== 22 && total !== 33) {
    const dd = String(total).split('').map(Number);
    const next = dd.reduce((a, b) => a + b, 0);
    steps.push(dd.join(' + ') + ' = ' + next);
    total = next;
  }
  return { number: total, steps };
}

const AN_PYTH = { A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,I:9,J:1,K:2,L:3,M:4,N:5,O:6,P:7,Q:8,R:9,S:1,T:2,U:3,V:4,W:5,X:6,Y:7,Z:8 };
function angelNumberByName(name) {
  const letters = name.toUpperCase().split('').filter(ch => AN_PYTH[ch]);
  if (!letters.length) return null;
  let total = letters.reduce((a, ch) => a + AN_PYTH[ch], 0);
  const steps = [letters.map(ch => ch + '=' + AN_PYTH[ch]).join('  ') + '  →  total ' + total];
  while (total > 9 && total !== 11 && total !== 22 && total !== 33) {
    const dd = String(total).split('').map(Number);
    const next = dd.reduce((a, b) => a + b, 0);
    steps.push(dd.join(' + ') + ' = ' + next);
    total = next;
  }
  return { number: total, steps, letters: letters.length };
}

(function () {
  const $ = id => document.getElementById(id);
  let mode = 'date';
  const setMode = md => {
    mode = md;
    $('an-mode-date').classList.toggle('active', md === 'date');
    $('an-mode-name').classList.toggle('active', md === 'name');
    $('an-mode-date').setAttribute('aria-pressed', md === 'date');
    $('an-mode-name').setAttribute('aria-pressed', md === 'name');
    $('an-date-wrap').classList.toggle('hidden', md !== 'date');
    $('an-name-wrap').classList.toggle('hidden', md !== 'name');
  };
  $('an-mode-date').addEventListener('click', () => setMode('date'));
  $('an-mode-name').addEventListener('click', () => setMode('name'));

  $('an-form').addEventListener('submit', e => {
    e.preventDefault();
    let r, working, note;
    if (mode === 'name') {
      r = angelNumberByName($('an-name').value.trim());
      if (!r) { alert('Please enter a name using letters A–Z.'); return; }
      working = 'Worked from your name, letter by letter (Pythagorean values): ' + r.steps.join('   ·   ') + '.';
      note = 'Method, stated plainly: every letter of your full name valued by the Pythagorean table (A=1 … Z=8), summed and reduced to 1–9 keeping master numbers 11, 22 and 33 — the same arithmetic as the destiny number, read here as your angel number. Other traditions use the birth date (try the toggle above) or repeating numbers you keep noticing. There is no single agreed method; this is ours, shown in full. Your name is processed only in your browser. For reflection and entertainment — no outcome is promised or implied.';
    } else {
      const v = $('an-date').value; if (!v) return;
      const [y, m, d] = v.split('-').map(Number);
      r = angelNumber(y, m, d);
      working = 'Worked from your birth date: ' + r.steps.join(' → ') + '.';
      note = 'Method, stated plainly: every digit of your birth date summed, reduced to 1–9 keeping master numbers 11, 22 and 33. Other traditions identify your angel number differently — some use the life path number, some your name (try the toggle above), others the repeating numbers you keep noticing (111, 444 and so on). There is no single agreed method; this is ours, shown in full. For reflection and entertainment — no outcome is promised or implied.';
    }
    $('an-number').textContent = r.number;
    $('an-title').textContent = r.number + ' — ' + AN_TEXT[r.number][0];
    $('an-text').textContent = AN_TEXT[r.number][1];
    $('an-working').textContent = working;
    $('an-note').textContent = note;
    const res = $('an-result');
    res.classList.remove('hidden');
    res.scrollIntoView({ behavior: 'smooth' });
  });
})();
