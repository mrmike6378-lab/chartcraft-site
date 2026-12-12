/* ChartCraft placement pages (AST-CNT-001/002) — one shared calculator for the
   Sun / Rising / Venus / Mars / Mercury landing pages. Page sets window.PLACEMENT
   = { body:'Sun'|'Venus'|'Mars'|'Mercury'|'Saturn'|'Jupiter'|'Rising', label:'Sun sign', glyph:'☉' }
   before loading this file. Sun readings reuse SUN_TEXT from interp.js.
   Texts are original, entertainment-framed. */
'use strict';

const PLACEMENT_TEXT = {
  Lilith: [
    "Lilith in Aries points to raw, unapologetic desire — the part of you that wants to act first and explain later. The practice is channelling that fire into chosen battles rather than reflexive ones.",
    "Lilith in Taurus is about appetite and the body — sensuality, comfort and ownership claimed without apology. The practice is enjoying what you have without needing to possess more.",
    "Lilith in Gemini is the unsayable thought — curiosity that breaks taboos and questions every story. The practice is speaking the sharp truth kindly enough to be heard.",
    "Lilith in Cancer guards the tender, private self — needs that were never meant to be negotiated away. The practice is letting yourself be cared for without armour.",
    "Lilith in Leo wants to be seen in full — creative, dramatic, unashamed. The practice is taking the stage for joy, not only for approval.",
    "Lilith in Virgo is the wild mind inside the orderly life — discernment that refuses to be tamed into mere service. The practice is letting good enough be good enough.",
    "Lilith in Libra exposes the cost of keeping the peace — desire and fairness claimed inside partnership. The practice is honest wanting, stated plainly.",
    "Lilith in Scorpio is intensity without flinching — intimacy, power and truth at full depth. The practice is trust: letting closeness be safe.",
    "Lilith in Sagittarius is the untamed seeker — belief and freedom that refuse small cages. The practice is adventure with a compass.",
    "Lilith in Capricorn is ambition without apology — authority claimed on your own terms. The practice is building power that does not require hardness.",
    "Lilith in Aquarius is the outsider's gift — originality that will not be normalised. The practice is belonging without surrendering the difference.",
    "Lilith in Pisces dissolves boundaries — longing, imagination and compassion without limits. The practice is dreaming deeply while keeping one foot on the shore."
  ],
  Jupiter: [
    "Jupiter in Aries grows through courage and first moves. Luck tends to meet you when you start things, lead, and back yourself publicly. The practice is pacing: expansion works best when you finish the last bold beginning.",
    "Jupiter in Taurus grows through building and enjoying. Luck tends to meet you through steady work, good taste and things that last. The practice is generosity — sharing the abundance instead of only storing it.",
    "Jupiter in Gemini grows through learning and connecting. Luck tends to meet you in conversation, study and knowing a little about everything. The practice is depth: one subject mastered beats ten skimmed.",
    "Jupiter in Cancer grows through care and belonging. Luck tends to meet you through home, family and being the person others feel safe with. The practice is receiving support as gracefully as you give it.",
    "Jupiter in Leo grows through visibility and play. Luck tends to meet you when you create, perform and let yourself be celebrated. The practice is sharing credit and keeping the ego in proportion to the work.",
    "Jupiter in Virgo grows through craft and usefulness. Luck tends to meet you in the details — skills refined, systems improved, health tended. The practice is trusting the big picture before every detail is perfect.",
    "Jupiter in Libra grows through partnership and fairness. Luck tends to meet you through allies, agreements and beautiful, balanced work. The practice is deciding without waiting for universal approval.",
    "Jupiter in Scorpio grows through depth and transformation. Luck tends to meet you when you go all in — research, intimacy, shared resources handled wisely. The practice is letting go before life forces the issue.",
    "Jupiter in Sagittarius is Jupiter at home: growth through travel, philosophy and big honest questions. Luck tends to meet you far from your comfort zone. The practice is follow-through on the inspiring plan.",
    "Jupiter in Capricorn grows through ambition and structure. Luck tends to meet you at work, over time, in proportion to effort. The practice is enjoying the climb, not only the summit.",
    "Jupiter in Aquarius grows through community and ideas ahead of their time. Luck tends to meet you through groups, networks and unconventional paths. The practice is staying connected to actual people, not only principles.",
    "Jupiter in Pisces grows through compassion and imagination. Luck tends to meet you through art, kindness and trusting your intuition. The practice is boundaries, so generosity does not become self-erasure."
  ],
  Saturn: [
    "Saturn in Aries learns discipline through action. Your work is to aim your drive, finish what you start, and earn confidence through kept promises to yourself. Impatience is the teacher; follow-through is the mastery.",
    "Saturn in Taurus builds security slowly and for real. Your discipline is practical — money, craft, the body — and you are learning that worth is built, not proved. Rigidity is the teacher; steady values are the mastery.",
    "Saturn in Gemini learns to focus a quick mind. Your discipline is mental: finishing the study, saying the precise thing, mastering one subject deeply. Scattered curiosity is the teacher; earned expertise is the mastery.",
    "Saturn in Cancer learns emotional self-reliance. Your discipline is about home and belonging — building safety you can carry with you. Fear of needing others is the teacher; a secure inner home is the mastery.",
    "Saturn in Leo learns to shine without applause. Your discipline is creative courage: making the work, taking the stage, risking being seen. Fear of judgement is the teacher; quiet self-expression is the mastery.",
    "Saturn in Virgo masters through craft and routine. Your discipline is precision in service of something useful, and your health habits are part of the work. Perfectionism is the teacher; skilled, calm competence is the mastery.",
    "Saturn in Libra learns commitment in partnership. Your discipline is fairness with boundaries — agreements kept, needs stated plainly. People-pleasing is the teacher; balanced, honest relating is the mastery.",
    "Saturn in Scorpio learns trust and shared power. Your discipline is depth: facing hard truths, handling shared resources wisely, letting go of control. Secrecy is the teacher; earned intimacy is the mastery.",
    "Saturn in Sagittarius learns to ground big beliefs. Your discipline is turning philosophy into practice — study, teaching, a life that matches your principles. Restlessness is the teacher; lived wisdom is the mastery.",
    "Saturn in Capricorn is Saturn at home: ambition, patience and the long game come naturally, if not easily. Your discipline is building a career and a name that last. Workaholism is the teacher; sustainable authority is the mastery.",
    "Saturn in Aquarius learns to build the future with others. Your discipline is community and systems — turning ideals into structures that serve people. Detachment is the teacher; principled belonging is the mastery.",
    "Saturn in Pisces learns to give form to compassion. Your discipline is boundaries around your sensitivity — art, service and rest with structure. Escapism is the teacher; grounded kindness is the mastery."
  ],
  Mercury: [
    "Mercury in Aries thinks out loud and decides at speed. Your mind goes straight to the point, enjoys a good argument, and learns best by doing. The practice is listening all the way to the end of someone else's sentence.",
    "Mercury in Taurus thinks slowly, practically and well. You trust what you can test, remember what matters, and speak in concrete terms. The practice is letting a new idea in before you have fully vetted it.",
    "Mercury in Gemini is the classic quicksilver mind: curious about everything, fluent in conversation, bored by repetition. You think by talking. The practice is finishing one thread before following the next bright one.",
    "Mercury in Cancer thinks in feelings and memories. Your intuition about what people mean (not just what they say) is sharp, and you learn best when you feel safe. The practice is saying the hard thing plainly instead of hinting.",
    "Mercury in Leo speaks with warmth and theatre. You tell stories well, think in big confident strokes, and persuade by enthusiasm. The practice is making room for quieter voices in the room.",
    "Mercury in Virgo is precise, analytical and quietly funny. You notice errors, systems and better ways of doing things, and you edit before you speak. The practice is not letting perfect wording delay an honest conversation.",
    "Mercury in Libra weighs every side and phrases things diplomatically. You think best in dialogue and have a real gift for fairness. The practice is stating your own position before you have heard everyone's.",
    "Mercury in Scorpio asks the questions nobody else dares to. Your mind is investigative and private; you would rather know the truth than be comfortable. The practice is trusting people with some of what you know.",
    "Mercury in Sagittarius thinks in big pictures and speaks frankly. Philosophy, travel and ideas with horizons feed your mind. The practice is checking the details before the announcement.",
    "Mercury in Capricorn is measured, strategic and economical with words. You think in plans and consequences, and people trust your judgement. The practice is allowing yourself to think out loud sometimes.",
    "Mercury in Aquarius thinks in systems and futures. Your ideas often arrive ahead of the room, and you reason from principles. The practice is translating the vision into terms people can act on today.",
    "Mercury in Pisces thinks in images, music and feeling. Your imagination is your intelligence, and you often know things before you can explain them. The practice is writing it down before it drifts."
  ],
  Venus: [
    "Venus in Aries loves boldly and directly. Attraction is instant or not at all, and you are drawn to honesty, energy and a partner who can keep up. The practice is staying interested after the chase is won.",
    "Venus in Taurus loves steadily and sensually. Loyalty, touch, good food and a beautiful, calm environment are your love language. The practice is loosening your grip when change is actually good for the relationship.",
    "Venus in Gemini falls for minds first. Conversation, playfulness and variety keep attraction alive for you; boredom is the real deal-breaker. The practice is depth: letting one person really know you.",
    "Venus in Cancer loves protectively and needs emotional safety above all. Home, tenderness and being truly known matter more than excitement. The practice is asking for reassurance directly instead of testing for it.",
    "Venus in Leo loves generously and romantically. You adore being adored, give grandly, and want a love that feels like a celebration. The practice is sharing the spotlight in love, not just in life.",
    "Venus in Virgo shows love through thoughtful acts of service. You notice what someone needs and quietly provide it; devotion looks like reliability. The practice is receiving care without immediately earning it back.",
    "Venus in Libra is the true romantic: harmony, beauty and partnership are essential, not optional. You love gracefully and hate discord. The practice is keeping your own preferences inside the 'we'.",
    "Venus in Scorpio loves intensely and privately — all or nothing. Surface connection does not interest you; trust and merging do. The practice is letting love be peaceful sometimes, not only profound.",
    "Venus in Sagittarius loves adventure and needs freedom inside closeness. Shared horizons, humour and honesty keep the spark alive. The practice is staying present for the ordinary Tuesdays too.",
    "Venus in Capricorn loves with commitment and respect. You are drawn to capability and earned success, and you show love by building a life. The practice is letting affection be soft, not only useful.",
    "Venus in Aquarius loves friends-first and unconventionally. Intellectual spark and space to be yourself are non-negotiable. The practice is letting someone close enough to see the unedited version.",
    "Venus in Pisces loves compassionately and romantically, with a fairy-tale streak. You are drawn to kindness, art and souls who need understanding. The practice is loving the person, not only their potential."
  ],
  Mars: [
    "Mars in Aries acts first and charges hard. Your drive is direct, competitive and quick to cool once the moment passes. The practice is aiming before firing on the things that matter most.",
    "Mars in Taurus is slow to start and unstoppable once moving. You work with stamina, build real things, and rarely quit. The practice is starting before conditions feel perfect.",
    "Mars in Gemini fights with words and wins through wit, speed and strategy. Your energy loves variety and mental challenge. The practice is finishing the project after the interesting part ends.",
    "Mars in Cancer protects fiercely and acts on emotional instinct. Your drive ignites when home or loved ones are at stake. The practice is stating what you need instead of defending in silence.",
    "Mars in Leo acts with pride and presence. You lead from the front, work best with an audience, and pour energy into creative goals. The practice is doing the unglamorous reps nobody applauds.",
    "Mars in Virgo works with precision and wins through preparation. Your drive is methodical, skilled and quietly relentless. The practice is shipping before it is flawless.",
    "Mars in Libra acts diplomatically and prefers a fair, negotiated win. Your energy flows best in partnership and beautiful surroundings. The practice is deciding alone when the decision is yours.",
    "Mars in Scorpio acts strategically and keeps its power in reserve. Your drive is intense, private and all-in once committed. The practice is letting go of the grudge that costs you energy.",
    "Mars in Sagittarius acts on principle and charges toward the horizon. Freedom, truth and a worthy quest fuel your energy. The practice is the follow-through after the inspiring start.",
    "Mars in Capricorn acts with discipline and plays the long game. Your drive is ambitious, patient and built for mastery. The practice is resting without treating it as falling behind.",
    "Mars in Aquarius acts for the cause and rebels against routine. Your energy sparks around ideas, community and change. The practice is working with people as they are, not only as they could be.",
    "Mars in Pisces acts on intuition and wins through timing and flow. Your drive is compassionate and creative, strongest when it serves something meaningful. The practice is boundaries around your energy."
  ]
};

(function () {
  const cfg = window.PLACEMENT;
  if (!cfg) return;
  const $ = id => document.getElementById(id);
  fillCitySelect($('pl-city'), $('pl-manual'));
  $('pl-unknown').addEventListener('change', e => { $('pl-time').disabled = e.target.checked; });

  $('pl-form').addEventListener('submit', e => {
    e.preventDefault();
    const d = parseDateInput('pl-date'); if (!d) return;
    const enteredTime = parseTimeInput('pl-time');
    const unknown = $('pl-unknown').checked || !enteredTime;
    const t = unknown ? { h: 12, mi: 0 } : enteredTime;
    const place = readPlace('pl');
    if (isNaN(place.lat) || isNaN(place.lon)) { alert('Please enter valid coordinates for your birth place.'); return; }
    let utc;
    try { utc = zonedTimeToUTC(d.y, d.m, d.d, t.h, t.mi, place.tz); }
    catch (err) { alert('That timezone name was not recognised. Please use an IANA name such as Europe/London.'); return; }

    const res = $('pl-result');
    res.classList.remove('hidden');

    if (cfg.body === 'Rising' && unknown) {
      /* Honest refusal: the Ascendant changes sign roughly every two hours,
         so a date alone cannot determine it. Never guess. */
      $('pl-sign').textContent = 'Your Rising sign needs a birth time';
      $('pl-pos').textContent = 'The Rising sign is the sign on the eastern horizon at your birth moment, and it changes roughly every two hours — so it genuinely cannot be worked out from your birth date alone.';
      $('pl-title').textContent = 'How to find your birth time';
      $('pl-text').textContent = 'Check your birth certificate or hospital record, or ask family whether you were born in the morning, afternoon or evening — even a two-hour window often narrows it to one or two signs, and this calculator can then show you both. Your Sun, Moon, Mercury, Venus and Mars signs, meanwhile, can be calculated from your date alone on the full birth chart page.';
      $('pl-note').textContent = 'We would rather tell you this plainly than guess a sign for you.';
      res.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const pos = cfg.body === 'Rising'
      ? signOf(ascendant(utc, place.lat, place.lon))
      : signOf(cfg.body === 'Lilith' ? meanLilithLon(utc) : planetLon(cfg.body, utc));

    $('pl-sign').textContent = pos.glyph + ' ' + pos.name;
    $('pl-pos').textContent = cfg.body === 'Rising'
      ? 'Your Ascendant was at ' + fmtDeg(pos.deg) + ' of ' + pos.name + ' (' + pos.element + ' sign) for ' + place.name + ' at your birth moment.'
      : (cfg.body === 'Sun' ? 'The Sun' : cfg.body === 'Lilith' ? 'Mean Black Moon Lilith' : cfg.body) + ' was at ' + fmtDeg(pos.deg) + ' of ' + pos.name + ' (' + pos.element + ' sign) at your birth moment.';
    $('pl-title').textContent = cfg.body === 'Rising'
      ? pos.name + ' Rising — how the world first meets you'
      : cfg.body === 'Sun'
        ? pos.name + ' Sun — your core self'
        : cfg.body + ' in ' + pos.name;
    $('pl-text').textContent = cfg.body === 'Rising' ? RISING_TEXT[pos.index]
      : cfg.body === 'Sun' ? SUN_TEXT[pos.index]
      : PLACEMENT_TEXT[cfg.body][pos.index];

    let note = '';
    if (cfg.body === 'Rising' && (pos.deg < 2 || pos.deg > 28)) {
      note = 'Your Ascendant sits within two degrees of a sign boundary, so a birth time out by even 15–20 minutes could move it into the neighbouring sign. If your time is approximate, treat this result as likely rather than certain.';
    } else if (unknown) {
      const lonAt = dt => cfg.body === 'Lilith' ? meanLilithLon(dt) : planetLon(cfg.body, dt);
      const early = signOf(lonAt(zonedTimeToUTC(d.y, d.m, d.d, 0, 30, place.tz)));
      const late  = signOf(lonAt(zonedTimeToUTC(d.y, d.m, d.d, 23, 30, place.tz)));
      const subject = cfg.body === 'Sun' ? 'The Sun' : cfg.body;
      note = (early.index !== late.index)
        ? 'Cusp day: ' + subject + ' changed signs on your birth date, so without a birth time your ' + cfg.label + ' could be ' + early.name + ' or ' + late.name + '. Printed date tables are only approximate on cusp days — the exact degree decides, and a birth time settles it.'
        : subject + ' stayed in ' + pos.name + ' for your whole birth date, so this result is certain even without a birth time.';
    } else if (cfg.body !== 'Rising' && (pos.deg < 1 || pos.deg > 29)) {
      note = 'Cusp result: this placement sits within one degree of a sign boundary, so a birth time out by a day — or, on the cusp day itself, by hours — could move it into the neighbouring sign. The exact degree above is what decides it.';
    }
    if (cfg.body === 'Lilith') note += (note ? ' ' : '') + 'Method: Mean Black Moon Lilith — the Moon\'s mean apogee. True (osculating) Lilith can differ by several degrees; most chart software defaults to mean, as here.';
    $('pl-note').textContent = note;
    res.scrollIntoView({ behavior: 'smooth' });
  });
})();
