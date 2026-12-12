/* ChartCraft Name Numerology calculator (AST-CNT-006).
   Destiny / Expression number from the full name. Two methods, stated on
   the page: Pythagorean (default) and Chaldean (toggle). Master numbers
   11, 22 and 33 are kept, with roots shown. The name is processed entirely
   in the browser: never uploaded, stored, or written to cookies. */
'use strict';

const PYTHAGOREAN = { A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,I:9,J:1,K:2,L:3,M:4,N:5,O:6,P:7,Q:8,R:9,S:1,T:2,U:3,V:4,W:5,X:6,Y:7,Z:8 };
const CHALDEAN    = { A:1,B:2,C:3,D:4,E:5,F:8,G:3,H:5,I:1,J:1,K:2,L:3,M:4,N:5,O:7,P:8,Q:1,R:2,S:3,T:4,U:6,V:6,W:6,X:5,Y:1,Z:7 };

const DESTINY_TEXT = {
  1: ['The pioneer', 'A destiny number 1 is read as a life direction of independence and leadership: originating things, standing on your own judgement, and learning to lead without needing permission.'],
  2: ['The diplomat', 'A destiny number 2 is read as a direction of partnership and sensitivity: mediation, patience, and strength that works through others rather than over them.'],
  3: ['The expressive', 'A destiny number 3 is read as a direction of creativity and communication: writing, speaking, performing, and bringing lightness and ideas into rooms.'],
  4: ['The builder', 'A destiny number 4 is read as a direction of building and order: practical work, systems, and foundations other people can rely on.'],
  5: ['The explorer', 'A destiny number 5 is read as a direction of change and freedom: variety, travel, adaptability, and learning through experience rather than routine.'],
  6: ['The nurturer', 'A destiny number 6 is read as a direction of care and responsibility: home, community, healing and beautiful, harmonious environments.'],
  7: ['The seeker', 'A destiny number 7 is read as a direction of analysis and inner life: study, research, spirituality, and understanding how things really work.'],
  8: ['The achiever', 'A destiny number 8 is read as a direction of ambition and material mastery: business, authority, and resources handled with integrity.'],
  9: ['The humanitarian', 'A destiny number 9 is read as a direction of compassion and completion: service, generosity, and work that benefits more than yourself.'],
  11: ['Master number 11 — the illuminator', 'A destiny number 11 carries the direction of 2 (partnership, sensitivity) at higher voltage: intuition, inspiration, and illuminating things for others. It is read as a calling to trust inner signals while staying practical.'],
  22: ['Master number 22 — the master builder', 'A destiny number 22 carries the direction of 4 (building, order) at larger scale: turning big visions into lasting structures that serve many people.'],
  33: ['Master number 33 — the master teacher', 'A destiny number 33 carries the direction of 6 (care, responsibility) at larger scale: teaching, healing and uplifting others through compassion in action.']
};

function destinyNumber(name, table) {
  const letters = name.toUpperCase().split('').filter(ch => table[ch]);
  if (!letters.length) return null;
  const parts = letters.map(ch => ch + '=' + table[ch]);
  let total = letters.reduce((a, ch) => a + table[ch], 0);
  const steps = [parts.join('  ') + '  →  total ' + total];
  while (total > 9 && total !== 11 && total !== 22 && total !== 33) {
    const d = String(total).split('').map(Number);
    const next = d.reduce((a, b) => a + b, 0);
    steps.push(d.join(' + ') + ' = ' + next);
    total = next;
  }
  const root = total === 11 ? 2 : total === 22 ? 4 : total === 33 ? 6 : total;
  return { number: total, root, steps, letters: letters.length };
}

const SOUL_TEXT = {
  1:'independence — to stand on your own and originate', 2:'harmony — peace, partnership and being truly met',
  3:'expression — joy, creativity and being heard', 4:'security — order, stability and solid ground',
  5:'freedom — variety, movement and experience', 6:'love and home — care given and received',
  7:'understanding — truth, study and inner quiet', 8:'achievement — mastery, recognition and resources',
  9:'compassion — service and a wider good',
  11:'master number — inspiration and spiritual insight (root 2)',
  22:'master number — building something lasting (root 4)',
  33:'master number — healing and teaching through love (root 6)'
};

/* Soul urge (heart's desire): vowels only. Y-rule disclosed on page:
   Y counts as a vowel only when the name contains no A/E/I/O/U. */
function soulUrgeNumber(name, table) {
  const letters = name.toUpperCase().split('').filter(ch => table[ch]);
  const hasVowel = letters.some(ch => 'AEIOU'.indexOf(ch) !== -1);
  const vowels = letters.filter(ch => 'AEIOU'.indexOf(ch) !== -1 || (!hasVowel && ch === 'Y'));
  if (!vowels.length) return null;
  let total = vowels.reduce((a, ch) => a + table[ch], 0);
  const steps = [vowels.map(ch => ch + '=' + table[ch]).join('  ') + '  →  total ' + total];
  while (total > 9 && total !== 11 && total !== 22 && total !== 33) {
    const d = String(total).split('').map(Number);
    const next = d.reduce((a, b) => a + b, 0);
    steps.push(d.join(' + ') + ' = ' + next);
    total = next;
  }
  return { number: total, steps, yUsed: !hasVowel && vowels.indexOf('Y') !== -1 };
}

(function () {
  const $ = id => document.getElementById(id);
  let method = 'pythagorean';
  const setMethod = m => {
    method = m;
    $('nn-method-pyth').classList.toggle('active', m === 'pythagorean');
    $('nn-method-chal').classList.toggle('active', m === 'chaldean');
    $('nn-method-pyth').setAttribute('aria-pressed', m === 'pythagorean');
    $('nn-method-chal').setAttribute('aria-pressed', m === 'chaldean');
  };
  $('nn-method-pyth').addEventListener('click', () => setMethod('pythagorean'));
  $('nn-method-chal').addEventListener('click', () => setMethod('chaldean'));

  $('name-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('name-input').value.trim();
    const table = method === 'pythagorean' ? PYTHAGOREAN : CHALDEAN;
    const r = destinyNumber(name, table);
    if (!r) { alert('Please enter a name using letters A–Z.'); return; }
    const methodName = method === 'pythagorean' ? 'Pythagorean' : 'Chaldean';
    $('name-number').textContent = r.number;
    $('name-pos').textContent = 'Your destiny (expression) number is ' + r.number +
      (r.number > 9 ? ' (master number, root ' + r.root + ')' : '') +
      ' by the ' + methodName + ' method, from ' + r.letters + ' letters.';
    $('name-title').textContent = r.number + ' — ' + DESTINY_TEXT[r.number][0];
    $('name-text').textContent = DESTINY_TEXT[r.number][1];
    $('name-working').textContent = r.steps.join('   ·   ');
    const su = soulUrgeNumber(name, table);
    $('name-soul').textContent = su
      ? 'Your soul urge (heart\'s desire) number is ' + su.number + ' by the ' + methodName +
        ' method — read as an inner longing for ' + SOUL_TEXT[su.number] + '. Vowels only: ' +
        su.steps.join('   ·   ') + '.' +
        (su.yUsed ? ' Y was counted as a vowel because the name contains no A, E, I, O or U.' : '')
      : 'No vowels found, so no soul urge number can be worked out for this name.';
    $('name-note').textContent = 'Method: ' + methodName + ' letter values summed across your full name as entered, reduced to 1–9 keeping master numbers 11, 22 and 33. ' +
      (method === 'pythagorean'
        ? 'Pythagorean assigns 1–9 in alphabetical order. Try the Chaldean toggle above to compare — Chaldean uses sound-based values and no letter is worth 9.'
        : 'Chaldean assigns values by letter sound, and no letter is worth 9. Try the Pythagorean toggle above to compare.') +
      ' Use the full name you were given at birth for the traditional reading; a changed name is read as an added influence. Your name is processed only in your browser and is never uploaded or stored.';
    const res = $('name-result');
    res.classList.remove('hidden');
    res.scrollIntoView({ behavior: 'smooth' });
  });
})();
