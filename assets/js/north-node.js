/* ChartCraft North Node calculator (AST-KW-016 bundle).
   Method, stated on the page: TRUE node (osculating ascending node of the
   Moon's orbit), whole-sign house from the Ascendant, house shown only when
   birth time + place are given. South Node is always exactly opposite. */
'use strict';

const NODE_TEXT = [
  "North Node in Aries (South Node in Libra): your growth edge is self-direction — deciding, initiating and tolerating being disliked for it. The comfort zone is keeping the peace and waiting for permission; the practice is choosing yourself first, kindly.",
  "North Node in Taurus (South Node in Scorpio): your growth edge is simplicity and self-worth — building a calm, sensual, financially honest life. The comfort zone is intensity and crisis; the practice is steadiness, and enjoying what you have.",
  "North Node in Gemini (South Node in Sagittarius): your growth edge is curiosity and listening — asking questions, learning locally, changing your mind. The comfort zone is having the grand answer; the practice is staying interested in other people's facts.",
  "North Node in Cancer (South Node in Capricorn): your growth edge is emotional honesty and home — letting yourself need people, and building a private life that nourishes you. The comfort zone is achievement and control; the practice is softness without apology.",
  "North Node in Leo (South Node in Aquarius): your growth edge is being seen — creating, playing and taking up joyful space. The comfort zone is hiding in the group or the idea; the practice is letting your heart, not only your principles, lead.",
  "North Node in Virgo (South Node in Pisces): your growth edge is grounded routine — health, craft and useful daily order. The comfort zone is drifting, rescuing and vagueness; the practice is small systems that make life work.",
  "North Node in Libra (South Node in Aries): your growth edge is partnership — listening, negotiating and considering the other side before charging. The comfort zone is going it alone; the practice is letting 'we' be a strength, not a surrender.",
  "North Node in Scorpio (South Node in Taurus): your growth edge is depth and trust — intimacy, shared resources and honest transformation. The comfort zone is comfort and keeping everything as it is; the practice is letting go of what has finished.",
  "North Node in Sagittarius (South Node in Gemini): your growth edge is meaning — travel, study and committing to a philosophy you actually live. The comfort zone is endless information and keeping options open; the practice is choosing a direction and going.",
  "North Node in Capricorn (South Node in Cancer): your growth edge is building in public — career, structure and long-term responsibility. The comfort zone is staying home, small and safe; the practice is letting your work carry your name.",
  "North Node in Aquarius (South Node in Leo): your growth edge is community and the future — contributing to something bigger than personal recognition. The comfort zone is being the star; the practice is friendship, ideals and shared credit.",
  "North Node in Pisces (South Node in Virgo): your growth edge is surrender and compassion — rest, art, spirituality and trusting what cannot be measured. The comfort zone is control, worry and fixing; the practice is letting life be imperfect and still good."
];

(function () {
  const $ = id => document.getElementById(id);
  fillCitySelect($('nn-city'), $('nn-manual'));
  $('nn-unknown').addEventListener('change', e => { $('nn-time').disabled = e.target.checked; });
  const ORD = ['1st','2nd','3rd','4th','5th','6th','7th','8th','9th','10th','11th','12th'];

  $('nn-form').addEventListener('submit', e => {
    e.preventDefault();
    const d = parseDateInput('nn-date'); if (!d) return;
    const entered = parseTimeInput('nn-time');
    const unknown = $('nn-unknown').checked || !entered;
    const t = unknown ? { h: 12, mi: 0 } : entered;
    const place = readPlace('nn');
    if (isNaN(place.lat) || isNaN(place.lon)) { alert('Please enter valid coordinates for your birth place.'); return; }
    let utc;
    try { utc = zonedTimeToUTC(d.y, d.m, d.d, t.h, t.mi, place.tz); }
    catch (err) { alert('That timezone name was not recognised. Please use an IANA name such as Europe/London.'); return; }

    const lon = trueNodeLon(utc);
    const nn = signOf(lon);
    const sn = signOf(lon + 180);

    $('nn-sign').textContent = '☊ ' + nn.name;
    $('nn-pos').textContent = 'Your North Node (true node) was at ' + fmtDeg(nn.deg) + ' of ' + nn.name +
      ' (' + nn.element + ' sign) at your birth moment. Your South Node sits exactly opposite, at ' +
      fmtDeg(sn.deg) + ' of ' + sn.name + '.';
    $('nn-title').textContent = 'North Node in ' + nn.name + ' — your growth direction';
    $('nn-text').textContent = NODE_TEXT[nn.index];

    if (unknown) {
      $('nn-house').textContent = 'House: withheld — honestly. Which house your North Node falls in depends on your Ascendant, which changes sign roughly every two hours, so it cannot be worked out from your birth date alone. Add a birth time and place above and this calculator will show it (whole-sign houses). Your node sign itself is settled by your date in almost every case.';
    } else {
      const asc = signOf(ascendant(utc, place.lat, place.lon));
      const house = ((nn.index - asc.index) % 12 + 12) % 12 + 1;
      $('nn-house').textContent = 'House: your North Node falls in your ' + ORD[house - 1] +
        ' house (whole-sign houses, from your ' + asc.name + ' Ascendant for ' + place.name +
        '). In astrology the house shows the life area where this growth direction plays out most.';
    }

    let note = '';
    if (unknown) {
      const early = signOf(trueNodeLon(zonedTimeToUTC(d.y, d.m, d.d, 0, 30, place.tz)));
      const late = signOf(trueNodeLon(zonedTimeToUTC(d.y, d.m, d.d, 23, 30, place.tz)));
      note = (early.index !== late.index)
        ? 'Sign-change day: the North Node changed signs on your birth date, so without a birth time yours could be ' + early.name + ' or ' + late.name + '. A birth time settles it.'
        : 'The North Node stayed in ' + nn.name + ' for your whole birth date, so this sign is certain even without a birth time. Method: true node — the actual osculating node, which can differ from the mean node by up to about 1½ degrees.';
    } else if (nn.deg < 1 || nn.deg > 29) {
      note = 'Near a sign boundary: your North Node sits within one degree of changing sign, so a birth date out by a few weeks could move it into the neighbouring sign. The exact degree above is what decides it. Method: true node.';
    } else {
      note = 'Method: true node — the actual osculating node of the Moon\u2019s orbit, the modern default. It can differ from the mean node by up to about 1½ degrees, which matters only near sign boundaries.';
    }
    $('nn-note').textContent = note;

    const res = $('nn-result');
    res.classList.remove('hidden');
    res.scrollIntoView({ behavior: 'smooth' });
  });
})();
