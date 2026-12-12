/* ChartCraft Chinese Zodiac (AST-CNT-010): animal, element and yin/yang
   from the full birth date with the Lunar New Year boundary computed
   astronomically (second new moon after the winter solstice, China time)
   and disclosed on the page. Validated against known Lunar New Year
   dates 1949–2027. */
'use strict';

const CZ_ANIMALS = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake',
                    'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];
const CZ_ELEMENTS = ['Wood', 'Wood', 'Fire', 'Fire', 'Earth', 'Earth',
                     'Metal', 'Metal', 'Water', 'Water'];
const CZ_TEXT = {
  Rat: 'quick-witted, resourceful and charming — the Rat is read as a survivor who spots opportunity early and adapts fast.',
  Ox: 'steady, patient and dependable — the Ox is read as quiet strength: methodical work that outlasts every shortcut.',
  Tiger: 'brave, magnetic and competitive — the Tiger is read as natural authority that would rather lead than follow.',
  Rabbit: 'gentle, diplomatic and intuitive — the Rabbit is read as grace under pressure and a gift for harmony.',
  Dragon: 'confident, ambitious and charismatic — the Dragon is read as the zodiac\'s powerhouse: big energy, big aims.',
  Snake: 'wise, private and intuitive — the Snake is read as depth over display, deciding carefully and striking rarely.',
  Horse: 'energetic, independent and warm — the Horse is read as freedom-loving momentum that needs room to run.',
  Goat: 'creative, kind and resilient — the Goat is read as gentle artistry with a stubborn core.',
  Monkey: 'inventive, playful and sharp — the Monkey is read as the problem-solver who turns obstacles into games.',
  Rooster: 'observant, precise and honest — the Rooster is read as high standards and a flair for being noticed.',
  Dog: 'loyal, sincere and protective — the Dog is read as the trustworthy friend who shows up, every time.',
  Pig: 'generous, sincere and easygoing — the Pig is read as abundance enjoyed and shared without fuss.'
};

function lunarNewYear(year) {
  const sol = Astronomy.SearchSunLongitude(270, new Date(Date.UTC(year - 1, 11, 15)), 10);
  let nm = Astronomy.SearchMoonPhase(0, sol.date, 40);
  nm = Astronomy.SearchMoonPhase(0, new Date(nm.date.getTime() + 86400000), 40);
  const china = new Date(nm.date.getTime() + 8 * 3600000);
  return { y: china.getUTCFullYear(), m: china.getUTCMonth() + 1, d: china.getUTCDate() };
}
function chineseZodiac(y, m, d) {
  const lny = lunarNewYear(y);
  const before = (m < lny.m) || (m === lny.m && d < lny.d);
  const lunarYear = before ? y - 1 : y;
  const animal = CZ_ANIMALS[((lunarYear - 4) % 12 + 12) % 12];
  const stem = ((lunarYear - 4) % 10 + 10) % 10;
  return { lunarYear, animal, element: CZ_ELEMENTS[stem],
           yinYang: stem % 2 === 0 ? 'Yang' : 'Yin', lny, before };
}

(function () {
  const $ = id => document.getElementById(id);
  $('cz-form').addEventListener('submit', e => {
    e.preventDefault();
    const v = $('cz-date').value; if (!v) return;
    const [y, m, d] = v.split('-').map(Number);
    const r = chineseZodiac(y, m, d);
    $('cz-sign').textContent = r.element + ' ' + r.animal;
    $('cz-detail').textContent = 'You were born in the Chinese zodiac year ' + r.lunarYear +
      ' — the year of the ' + r.yinYang + ' ' + r.element + ' ' + r.animal + '.' +
      (r.before
        ? ' Note the boundary: Lunar New Year in ' + y + ' fell on ' + r.lny.d + '/' + r.lny.m + '/' + y +
          ', after your birth date, so you belong to the previous zodiac year — not the ' +
          CZ_ANIMALS[((y - 4) % 12 + 12) % 12] + ' year a calendar-year table would give you.'
        : ' Lunar New Year in ' + y + ' fell on ' + r.lny.d + '/' + r.lny.m + '/' + y + ', before your birth date.');
    $('cz-text').textContent = 'The ' + r.animal + ' is ' + CZ_TEXT[r.animal] +
      ' The ' + r.element + ' element colours it: ' +
      { Wood: 'growth, flexibility and expansion.', Fire: 'passion, visibility and drive.',
        Earth: 'stability, patience and practicality.', Metal: 'precision, resolve and refinement.',
        Water: 'adaptability, intuition and flow.' }[r.element];
    $('cz-note').textContent = 'Boundary method: Lunar New Year computed astronomically (second new moon after the winter solstice, China time) and shown above — January and February births are decided by it, not by the calendar year. Entertainment and self-reflection only.';
    const res = $('cz-result');
    res.classList.remove('hidden');
    res.scrollIntoView({ behavior: 'smooth' });
  });
})();
