/* ChartCraft Moon Phase (AST-CNT-009): phase name, illumination % and
   approximate moon age for a birth date, plus tonight's phase. Phase angle
   and illumination from astronomy-engine (MIT). Age is derived from the
   phase angle over the mean synodic month and labelled approximate. */
'use strict';

const MP_NAMES = ['New Moon', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous',
                  'Full Moon', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent'];
const MP_TEXT = [
  'Born under a New Moon — the seed phase. Astrology reads this as a life that begins things from instinct, planting intentions before there is proof they will grow.',
  'Born under a Waxing Crescent — the first sliver of light. Read as momentum-building: hope, initiative, and learning to push past the first resistance.',
  'Born under a First Quarter Moon — the half-lit decision point. Read as action under tension: building through obstacles rather than around them.',
  'Born under a Waxing Gibbous Moon — nearly full, refining. Read as the perfectionist phase: adjusting, improving, preparing to be seen.',
  'Born under a Full Moon — fully illuminated. Read as a life lived in the open: relationships and visibility as mirrors, culmination as a recurring theme.',
  'Born under a Waning Gibbous Moon — light receding after fullness. Read as the teacher phase: sharing what experience taught, gratitude over striving.',
  'Born under a Last Quarter Moon — the half-lit turning inward. Read as reorientation: questioning inherited scripts and choosing your own.',
  'Born under a Waning Crescent Moon — the last sliver before dark. Read as the visionary phase: rest, surrender, and wisdom carried from an old cycle into a new one.'
];

function moonPhaseInfo(date) {
  const angle = Astronomy.MoonPhase(date);              /* 0 new, 90 first quarter, 180 full */
  const illum = Astronomy.Illumination(Astronomy.Body.Moon, date).phase_fraction * 100;
  const idx = Math.floor(((angle + 22.5) % 360) / 45);
  const age = angle / 360 * 29.53059;
  return { angle, illum, name: MP_NAMES[idx], text: MP_TEXT[idx], age };
}

(function () {
  const $ = id => document.getElementById(id);
  /* Tonight's phase, shown on load */
  const tonight = moonPhaseInfo(new Date());
  $('mp-tonight').textContent = 'Tonight the Moon is a ' + tonight.name + ', ' +
    tonight.illum.toFixed(0) + '% illuminated, about ' + tonight.age.toFixed(1) +
    ' days into its cycle.';

  $('mp-form').addEventListener('submit', e => {
    e.preventDefault();
    const v = $('mp-date').value; if (!v) return;
    const [y, m, d] = v.split('-').map(Number);
    const info = moonPhaseInfo(new Date(Date.UTC(y, m - 1, d, 12, 0)));
    $('mp-name').textContent = info.name;
    $('mp-detail').textContent = 'At midday on your birth date the Moon was ' +
      info.illum.toFixed(0) + '% illuminated, about ' + info.age.toFixed(1) +
      ' days into its 29.5-day cycle (phase angle ' + info.angle.toFixed(0) + '°).';
    $('mp-text').textContent = info.text;
    $('mp-note').textContent = 'Calculated for midday UTC on your birth date — the phase name can differ only if you were born within hours of a quarter or new/full boundary. Moon age is approximate, derived from the phase angle. Pair it with your Moon sign for the full picture. Entertainment and self-reflection only.';
    const res = $('mp-result');
    res.classList.remove('hidden');
    res.scrollIntoView({ behavior: 'smooth' });
  });
})();
