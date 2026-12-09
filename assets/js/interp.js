/* ChartCraft interpretation library — original text, entertainment/self-reflection framing. */
'use strict';

const SUN_TEXT = [
 "Aries Sun gives you a first-through-the-door spirit. You come alive when there is a challenge to meet head-on, and you would rather act and adjust than wait for permission. Your growth edge is patience: not every battle needs to be won today.",
 "Taurus Sun gives you a steady, sensual nature and a gift for building things that last. You value comfort, loyalty and tangible results, and you rarely rush a decision. Your growth edge is flexibility: sometimes the new path is worth more than the familiar one.",
 "Gemini Sun gives you a quick, curious mind that needs variety the way others need rest. You are a natural connector of people and ideas, and conversation is how you think. Your growth edge is depth: one subject followed all the way down can change everything.",
 "Cancer Sun gives you a protective heart and a memory like a tide — nothing emotional is ever truly lost. Home and chosen family anchor you, and your intuition about people is rarely wrong. Your growth edge is letting others carry their own feelings sometimes.",
 "Leo Sun gives you a warm, radiant presence and a need to create something unmistakably yours. You lead best by generosity, and you shine when your work is seen and appreciated. Your growth edge is sharing the stage: your light gets stronger, not weaker, when others shine too.",
 "Virgo Sun gives you a craftsman's eye: you notice what could be better and quietly set about improving it. Service and usefulness are your love language, and your standards are high — including for yourself. Your growth edge is kindness inward: done is often better than perfect.",
 "Libra Sun gives you a diplomat's instinct and an eye for beauty and balance. Relationships are your mirror and your teacher, and you do your best thinking in dialogue. Your growth edge is deciding without a committee: your own preference counts as a vote.",
 "Scorpio Sun gives you depth, intensity and an X-ray sense for what is really going on. You commit completely or not at all, and privacy is sacred to you. Your growth edge is trust: letting someone see the unedited version of you is its own kind of power.",
 "Sagittarius Sun gives you a horizon-seeking soul: travel, study and big questions feed you. Honesty is your default setting and optimism your fuel. Your growth edge is follow-through: the journey matters, but so does arriving.",
 "Capricorn Sun gives you a builder's patience and a private ambition that does not need applause. You respect time, craft and earned success, and people lean on your steadiness. Your growth edge is softness: achievement lands better when you let yourself enjoy it.",
 "Aquarius Sun gives you an original mind tuned slightly ahead of the room. You care about ideas, fairness and the future, and you resist being categorised. Your growth edge is intimacy: being known by one person matters as much as being understood by the crowd.",
 "Pisces Sun gives you a boundless imagination and a heart that feels the weather of every room. Art, music and water restore you, and compassion comes naturally. Your growth edge is boundaries: you can care deeply without carrying everything."
];

const MOON_TEXT = [
 "Moon in Aries: your feelings arrive fast and loud, and pass just as quickly. You recharge through action and independence, and you need the freedom to react honestly in the moment.",
 "Moon in Taurus: you need calm, comfort and predictability to feel safe. Good food, familiar places and unhurried evenings restore you, and your loyalty in a crisis is rock-solid.",
 "Moon in Gemini: you process feelings by talking and thinking them through. Your mood lifts with conversation, learning and change of scene; boredom is your real emotional enemy.",
 "Moon in Cancer: home is not a place for you, it is a feeling you carry and create. You are deeply tuned to the moods of loved ones and need a safe nest to retreat to when the world gets loud.",
 "Moon in Leo: you need warmth, play and to feel appreciated by your people. Creative self-expression is emotional maintenance for you, not a luxury.",
 "Moon in Virgo: you feel safest when life is organised and useful. Small rituals, tidy systems and being genuinely helpful to others settle your mind like nothing else.",
 "Moon in Libra: harmony is your emotional oxygen. Conflict unsettles you physically, and beautiful, peaceful surroundings plus one close confidant restore your balance.",
 "Moon in Scorpio: your inner life is intense and private. You need total honesty from the few people you let in, and solitude to metabolise big feelings before you share them.",
 "Moon in Sagittarius: you need space, movement and meaning to feel okay. Travel, humour and big-picture perspective are how you digest difficult emotions.",
 "Moon in Capricorn: you feel secure when you are capable and in control of your responsibilities. You may hide softness behind competence, but your devotion to your people runs deep.",
 "Moon in Aquarius: you need intellectual breathing room and friends who feel like fellow travellers. You process feelings a little from the outside in — ideas first, tears later, if at all.",
 "Moon in Pisces: you absorb atmospheres and other people's moods like music. Music, water, sleep and creative dreaming are essential maintenance for your emotional health."
];

const RISING_TEXT = [
 "Aries Rising: you meet the world head-first. People experience you as direct, energetic and brave, and first impressions of you tend to involve momentum.",
 "Taurus Rising: you meet the world calmly and deliberately. People experience you as grounded and reliable, with a taste for quality that shows before you say a word.",
 "Gemini Rising: you meet the world with curiosity and conversation. People experience you as quick, witty and youthful, always with a question ready.",
 "Cancer Rising: you meet the world gently and protectively. People experience you as warm and intuitive, though you open up in layers, not all at once.",
 "Leo Rising: you meet the world with warmth and presence. People notice your entrance, your hair, your laugh — you have a natural sense of occasion.",
 "Virgo Rising: you meet the world observantly and precisely. People experience you as capable and composed, the person who has already noticed the detail everyone missed.",
 "Libra Rising: you meet the world with grace and diplomacy. People experience you as charming and fair-minded, with an instinct for putting others at ease.",
 "Scorpio Rising: you meet the world with intensity and reserve. People sense depth and privacy in you immediately, and rarely guess everything that is going on.",
 "Sagittarius Rising: you meet the world with openness and humour. People experience you as adventurous and frank, always halfway to the next plan.",
 "Capricorn Rising: you meet the world with composure and ambition. People experience you as serious beyond your years and quietly in charge of yourself.",
 "Aquarius Rising: you meet the world on your own terms. People experience you as original and friendly-but-detached, with a style that is distinctly yours.",
 "Pisces Rising: you meet the world softly and imaginatively. People experience you as dreamy and empathetic, with an artistic way of moving through life."
];

const PLANET_SIGN_LINE = {
 Mercury: [
  "communicates in quick, direct bursts and decides fast.",
  "thinks practically and talks in concrete, useful terms.",
  "is endlessly curious and talks ideas into shape.",
  "thinks in feelings and memories, and speaks gently.",
  "speaks with warmth and flair, and loves an audience.",
  "analyses everything and edits before speaking.",
  "weighs every side and speaks to keep the balance.",
  "asks the questions nobody else dares to ask.",
  "thinks in big pictures and speaks with enthusiasm.",
  "is measured, strategic and economical with words.",
  "thinks in systems and speaks for the future.",
  "thinks in images and feelings, and speaks poetically."
 ],
 Venus: [
  "loves boldly and is drawn to excitement and honesty.",
  "loves steadily and shows it through touch, food and loyalty.",
  "falls for minds first and needs conversation and play.",
  "loves protectively and needs emotional safety above all.",
  "loves generously and romantically, and adores being adored.",
  "shows love through thoughtful acts of service.",
  "is a true romantic who loves harmony, beauty and partnership.",
  "loves intensely and privately, all or nothing.",
  "loves adventure and needs freedom inside closeness.",
  "loves with commitment and respects earned success.",
  "loves friends-first and needs an unconventional spark.",
  "loves compassionately and dreams in fairy-tale colours."
 ],
 Mars: [
  "acts first, charges hard and cools down quickly.",
  "is slow to start but unstoppable once moving.",
  "fights with words and wins through wit and speed.",
  "protects fiercely and acts on emotional instinct.",
  "acts with pride and drama, and leads from the front.",
  "works with precision and wins through preparation.",
  "acts diplomatically and prefers a fair, negotiated win.",
  "acts strategically and keeps its power in reserve.",
  "acts on principle and charges toward the horizon.",
  "acts with discipline and plays the long game.",
  "acts for the cause and rebels against routine.",
  "acts on intuition and wins through timing and flow."
 ]
};

const LIFE_PATHS = {
 1:  { title:'The Independent Leader', text:"Life Path 1 is the path of initiative. You are here to learn self-reliance, originality and the courage to go first. At your best you are a pioneer who turns ideas into beginnings; at your hardest you are learning that independence is not the same as doing everything alone." },
 2:  { title:'The Diplomat', text:"Life Path 2 is the path of connection. You are here to learn cooperation, patience and the quiet power of bringing people together. At your best you are the glue in every room; at your hardest you are learning that harmony should not cost you your own voice." },
 3:  { title:'The Creative Communicator', text:"Life Path 3 is the path of expression. You are here to learn joy, creativity and the honest use of words and feelings. At your best you lift every room you enter; at your hardest you are learning to stay with an idea past the fun part and finish it." },
 4:  { title:'The Builder', text:"Life Path 4 is the path of foundations. You are here to learn discipline, craft and the satisfaction of things done properly. At your best you are the person everyone trusts with what matters; at your hardest you are learning that rest is also part of the structure." },
 5:  { title:'The Freedom Seeker', text:"Life Path 5 is the path of change. You are here to learn freedom through experience — travel, variety and reinvention are your teachers. At your best you are electric and adaptable; at your hardest you are learning the difference between freedom and escape." },
 6:  { title:'The Nurturer', text:"Life Path 6 is the path of responsibility and love. You are here to learn care — of family, community and craft — without losing yourself in it. At your best you make every place feel like home; at your hardest you are learning that 'no' can also be an act of love." },
 7:  { title:'The Seeker', text:"Life Path 7 is the path of depth. You are here to learn through study, solitude and questioning everything. At your best you combine sharp analysis with real intuition; at your hardest you are learning to trust what cannot be proven yet." },
 8:  { title:'The Powerhouse', text:"Life Path 8 is the path of mastery in the material world: money, power and achievement handled with integrity. At your best you build things of real value and lift others with you; at your hardest you are learning that worth is not only measured in results." },
 9:  { title:'The Humanitarian', text:"Life Path 9 is the path of compassion. You are here to learn generosity, wisdom and the art of letting go. At your best you are an old soul who makes people feel understood; at your hardest you are learning that helping everyone starts with forgiving yourself." },
 11: { title:'The Illuminator (Master Number)', text:"Life Path 11 carries the sensitivity of 2 at a higher voltage. You are here to learn inspiration: intuition, insight and the ability to awaken something in others. Master numbers are considered demanding paths — the gift is real, and so is the nervous energy that comes with it. Grounding practices are not optional for you." },
 22: { title:'The Master Builder', text:"Life Path 22 combines the vision of 11 with the practicality of 4. You are here to turn large, idealistic ideas into things that actually exist and last. It is considered the most powerful of the master numbers — and the one that asks the most patience, because your projects tend to be bigger than a single season of your life." },
 33: { title:'The Master Teacher', text:"Life Path 33 carries the devotion of 6 at its highest expression. You are here to learn healing through love, teaching and service at scale. Master number paths are intense by reputation: your lesson is to give generously without martyrdom, and to let your own life be one of the things you nurture." }
};

/* Synastry helpers */
const PAIR_INFO = {
 Sun:  { label:'Sun × Sun — core selves & life direction', weight:0.30 },
 Moon: { label:'Moon × Moon — emotional rhythms & comfort', weight:0.30 },
 Venus:{ label:'Venus × Venus — love languages & affection', weight:0.25 },
 Mars: { label:'Mars × Mars — energy, drive & spark', weight:0.15 }
};
function pairScore(a, b){
  const d = Math.abs(a.index - b.index);
  const dist = Math.min(d, 12 - d);
  if (d === 0) return { score:95, tag:'Same sign', text:`You share the same sign here, so this part of you speaks the same language instinctively. The understanding is immediate — the work is avoiding each other's blind spots, which you also share.` };
  if (a.element === b.element) return { score:86, tag:'Same element (' + a.element + ')', text:`Same element, different sign: a natural harmony with enough difference to stay interesting. You tend to want the same things from this part of life, in slightly different styles.` };
  if (dist === 2 || dist === 4 && false) return { score:78, tag:'Supportive angle', text:`These signs sit at a supportive angle to each other — an easy flow with a light, friendly quality. This part of the connection rarely needs work.` };
  if (dist === 3) return { score:45, tag:'Square — creative friction', text:`These signs square each other: real friction lives here. It can become the most productive tension in the relationship if you treat differences as information rather than obstruction.` };
  if (dist === 6) return { score:58, tag:'Opposite signs — magnetic contrast', text:`Opposite signs: a magnetic, sometimes exasperating contrast. You each have what the other lacks, which is exactly the attraction — and exactly the argument. Balance is the skill this pairing teaches.` };
  return { score:64, tag:'Off-beat angle', text:`These signs meet at an off-beat angle — neither natural allies nor natural opponents. This part of the connection is built deliberately, through curiosity about a genuinely different style.` };
}
function overallVerdict(score){
  if (score >= 85) return 'A rare natural harmony — the chart comparison suggests two people who mostly make life easier for each other.';
  if (score >= 72) return 'A strong, workable harmony — plenty of natural flow, with a few productive differences to keep things alive.';
  if (score >= 58) return 'A mixed, interesting blend — real attraction and real friction in roughly equal measure. Communication decides which one wins.';
  return 'A challenging, growth-heavy pairing — the differences are the point. Pairs like this tend to change each other, for better when both people are willing.';
}
