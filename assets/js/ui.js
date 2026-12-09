/* ChartCraft UI layer v3 — motion, interactivity, Tonight's Moon.
   Pure vanilla JS. Never touches calculator logic (astro.js / interp.js).
   Everything degrades gracefully: no JS = full content, no motion. */
(function () {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window && !reduced) {
    document.documentElement.classList.add('reveal-on');
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); ro.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el, i) {
      el.style.setProperty('--d', (i % 4) * 70 + 'ms');
      ro.observe(el);
    });
  }

  /* ---------- Count-up numbers ---------- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduced || !('IntersectionObserver' in window)) { el.textContent = target + suffix; return; }
    var done = false;
    var co = new IntersectionObserver(function (entries) {
      if (done || !entries[0].isIntersecting) return;
      done = true; co.disconnect();
      var t0 = null, dur = 1300;
      function tick(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    co.observe(el);
  }
  document.querySelectorAll('.count-up').forEach(countUp);

  /* ---------- FAQ accordions ---------- */
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* ---------- Hero: starfield canvas + parallax ---------- */
  var hero = document.querySelector('.hero');
  var heroBg = hero ? hero.querySelector('.hero-bg') : null;
  if (hero && heroBg && !reduced) {
    var ticking = false;
    function parallax() {
      var r = hero.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) {
        heroBg.style.transform = 'translateY(' + Math.max(0, -r.top) * 0.22 + 'px)';
      }
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(parallax); }
    }, { passive: true });
    parallax();
  }

  var canvas = document.getElementById('starfield');
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var W = 0, H = 0, stars = [], meteor = null, nextMeteor = 0, raf = null, running = false;
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(W * H / 6500);
      stars = [];
      for (var i = 0; i < n; i++) {
        stars.push({
          x: Math.random() * W, y: Math.random() * H,
          r: Math.random() * 1.5 + 0.4,
          p: Math.random() * Math.PI * 2,
          s: 0.4 + Math.random() * 1.1,
          gold: Math.random() < 0.22
        });
      }
    }
    function drawStars(t) {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < stars.length; i++) {
        var st = stars[i];
        var a = 0.3 + 0.7 * Math.abs(Math.sin(t * 0.001 * st.s + st.p));
        ctx.globalAlpha = a;
        ctx.fillStyle = st.gold ? '#ffe9a8' : '#ffffff';
        ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2); ctx.fill();
        if (st.r > 1.25) { /* sparkle cross on the brightest stars */
          ctx.globalAlpha = a * 0.5;
          ctx.fillRect(st.x - st.r * 3, st.y - 0.5, st.r * 6, 1);
          ctx.fillRect(st.x - 0.5, st.y - st.r * 3, 1, st.r * 6);
        }
      }
      ctx.globalAlpha = 1;
    }
    function drawMeteor(t) {
      if (!meteor && t > nextMeteor) {
        meteor = { x: W * (0.25 + Math.random() * 0.65), y: H * Math.random() * 0.3, t0: t, life: 1100 };
      }
      if (meteor) {
        var p = (t - meteor.t0) / meteor.life;
        if (p >= 1) { meteor = null; nextMeteor = t + 3500 + Math.random() * 5000; }
        else {
          var mx = meteor.x + p * 190, my = meteor.y + p * 105;
          var grad = ctx.createLinearGradient(mx, my, mx - 95, my - 53);
          grad.addColorStop(0, 'rgba(255,244,200,' + (0.95 * (1 - p)) + ')');
          grad.addColorStop(1, 'rgba(255,244,200,0)');
          ctx.strokeStyle = grad; ctx.lineWidth = 2; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(mx - 95, my - 53); ctx.lineTo(mx, my); ctx.stroke();
          ctx.fillStyle = 'rgba(255,250,225,' + (1 - p) + ')';
          ctx.beginPath(); ctx.arc(mx, my, 2, 0, Math.PI * 2); ctx.fill();
        }
      }
    }
    function frame(t) {
      if (!running) return;
      drawStars(t); drawMeteor(t);
      raf = requestAnimationFrame(frame);
    }
    resize();
    window.addEventListener('resize', resize);
    if (reduced) {
      drawStars(1200); /* one static frame, no animation */
    } else if ('IntersectionObserver' in window) {
      nextMeteor = performance.now() + 1400;
      new IntersectionObserver(function (entries) {
        var vis = entries[0].isIntersecting;
        if (vis && !running) { running = true; raf = requestAnimationFrame(frame); }
        if (!vis && running) { running = false; if (raf) cancelAnimationFrame(raf); }
      }, { threshold: 0.02 }).observe(canvas);
    } else {
      running = true; raf = requestAnimationFrame(frame);
    }
  }

  /* ---------- Homepage Sun-sign widget ---------- */
  var sunDate = document.getElementById('sun-date');
  if (sunDate) {
    var SIGNS = [
      { name: 'Aries', glyph: '\u2648', el: 'Fire', trait: 'Bold, direct and first to act \u2014 you run on momentum.' },
      { name: 'Taurus', glyph: '\u2649', el: 'Earth', trait: 'Steady and sensual \u2014 you build comfort that lasts.' },
      { name: 'Gemini', glyph: '\u264A', el: 'Air', trait: 'Curious and quick \u2014 your mind is always two questions ahead.' },
      { name: 'Cancer', glyph: '\u264B', el: 'Water', trait: 'Protective and intuitive \u2014 home is your superpower.' },
      { name: 'Leo', glyph: '\u264C', el: 'Fire', trait: 'Radiant and generous \u2014 you were made to be seen.' },
      { name: 'Virgo', glyph: '\u264D', el: 'Earth', trait: 'Precise and quietly brilliant \u2014 you fix what others overlook.' },
      { name: 'Libra', glyph: '\u264E', el: 'Air', trait: 'Diplomatic and aesthetic \u2014 you turn friction into harmony.' },
      { name: 'Scorpio', glyph: '\u264F', el: 'Water', trait: 'Intense and private \u2014 you feel everything at full depth.' },
      { name: 'Sagittarius', glyph: '\u2650', el: 'Fire', trait: 'Honest and restless \u2014 you need a horizon to chase.' },
      { name: 'Capricorn', glyph: '\u2651', el: 'Earth', trait: 'Ambitious and patient \u2014 you play the long game, and win it.' },
      { name: 'Aquarius', glyph: '\u2652', el: 'Air', trait: 'Original and humane \u2014 you think a decade ahead of the room.' },
      { name: 'Pisces', glyph: '\u2653', el: 'Water', trait: 'Compassionate and dreamy \u2014 you feel the whole ocean at once.' }
    ];
    var RANGES = ['Mar 21 \u2013 Apr 19', 'Apr 20 \u2013 May 20', 'May 21 \u2013 Jun 20', 'Jun 21 \u2013 Jul 22',
      'Jul 23 \u2013 Aug 22', 'Aug 23 \u2013 Sep 22', 'Sep 23 \u2013 Oct 22', 'Oct 23 \u2013 Nov 21',
      'Nov 22 \u2013 Dec 21', 'Dec 22 \u2013 Jan 19', 'Jan 20 \u2013 Feb 18', 'Feb 19 \u2013 Mar 20'];
    /* first day (month, day) of each sign, Aries first */
    var STARTS = [[3, 21], [4, 20], [5, 21], [6, 21], [7, 23], [8, 23], [9, 23], [10, 23], [11, 22], [12, 22], [1, 20], [2, 19]];
    function sunSign(m, d) {
      for (var i = 0; i < 12; i++) {
        var s = STARTS[i], e = STARTS[(i + 1) % 12];
        var afterStart = (m > s[0]) || (m === s[0] && d >= s[1]);
        var beforeEnd = (m < e[0]) || (m === e[0] && d < e[1]);
        if (s[0] < e[0]) { if (afterStart && beforeEnd) return i; }
        else if (afterStart || beforeEnd) return i; /* Capricorn wraps the year */
      }
      return 9;
    }
    function showSun() {
      var v = sunDate.value; if (!v) return;
      var parts = v.split('-').map(Number);
      var s = SIGNS[sunSign(parts[1], parts[2])];
      document.getElementById('sun-glyph').textContent = s.glyph;
      document.getElementById('sun-name').textContent = s.name;
      document.getElementById('sun-dates').textContent = RANGES[SIGNS.indexOf(s)];
      document.getElementById('sun-element').textContent = s.el + ' sign';
      document.getElementById('sun-trait').textContent = s.trait;
      var ph = document.getElementById('sun-placeholder');
      if (ph) ph.classList.add('hidden');
      var res = document.getElementById('sun-result');
      res.classList.remove('hidden');
      res.classList.remove('pop'); void res.offsetWidth; res.classList.add('pop');
    }
    document.getElementById('sun-btn').addEventListener('click', showSun);
    sunDate.addEventListener('change', showSun);
  }

  /* ---------- Tonight's Moon (header chip) ---------- */
  var chip = document.getElementById('moon-chip');
  if (chip) {
    var now = new Date(), angle = null;
    if (window.Astronomy && Astronomy.MoonPhase) {
      angle = Astronomy.MoonPhase(now); /* 0 = new, 90 = first quarter, 180 = full */
    } else {
      var synodic = 29.530588853;
      var days = (now.getTime() - Date.UTC(2000, 0, 6, 18, 14)) / 86400000;
      angle = ((days % synodic) / synodic) * 360;
    }
    var illum = Math.round((1 - Math.cos(angle * Math.PI / 180)) / 2 * 100);
    var NAMES = ['New Moon', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous',
                 'Full Moon', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent'];
    var name = NAMES[Math.floor(((angle + 22.5) % 360) / 45)];
    document.getElementById('moon-text').textContent = 'Tonight\u2019s Moon: ' + name + ' \u00B7 ' + illum + '% lit';
    chip.hidden = false;
    var mc = document.getElementById('moon-canvas');
    if (mc && mc.getContext) {
      var g = mc.getContext('2d'), c = 15, r = 12.5;
      g.beginPath(); g.arc(c, c, r, 0, Math.PI * 2);
      g.fillStyle = '#241a44'; g.fill();
      g.strokeStyle = 'rgba(230,200,122,.75)'; g.lineWidth = 1; g.stroke();
      g.save();
      g.beginPath(); g.arc(c, c, r, 0, Math.PI * 2); g.clip();
      g.fillStyle = '#efdfae';
      var phase = angle / 360, cos = Math.cos(phase * Math.PI * 2), rx = Math.abs(cos) * r;
      g.beginPath();
      if (phase <= 0.5) { /* waxing: lit on the right */
        g.arc(c, c, r, -Math.PI / 2, Math.PI / 2, false);
        g.ellipse(c, c, rx, r, 0, Math.PI / 2, -Math.PI / 2, cos > 0);
      } else {            /* waning: lit on the left */
        g.arc(c, c, r, Math.PI / 2, Math.PI * 1.5, false);
        g.ellipse(c, c, rx, r, 0, -Math.PI / 2, Math.PI / 2, cos > 0);
      }
      g.fill(); g.restore();
    }
  }
})();
