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

(function () {
  const $ = id => document.getElementById(id);
  $('an-form').addEventListener('submit', e => {
    e.preventDefault();
    const v = $('an-date').value; if (!v) return;
    const [y, m, d] = v.split('-').map(Number);
    const r = angelNumber(y, m, d);
    $('an-number').textContent = r.number;
    $('an-title').textContent = r.number + ' — ' + AN_TEXT[r.number][0];
    $('an-text').textContent = AN_TEXT[r.number][1];
    $('an-working').textContent = 'Worked from your birth date: ' + r.steps.join(' → ') + '.';
    $('an-note').textContent = 'Method, stated plainly: every digit of your birth date summed, reduced to 1–9 keeping master numbers 11, 22 and 33. Other traditions identify your angel number differently — some use the life path number, others the repeating numbers you keep noticing (111, 444 and so on). There is no single agreed method; this is ours, shown in full. For reflection and entertainment — no outcome is promised or implied.';
    const res = $('an-result');
    res.classList.remove('hidden');
    res.scrollIntoView({ behavior: 'smooth' });
  });
})();
