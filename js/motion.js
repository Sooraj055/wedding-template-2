/* Scroll effects. One loop drives everything and sleeps when nothing is moving.
   - drift:   art slides at its own depth                       → DEPTH table below
   - swing:   garlands and hanging lamps lag behind the scroll  → SWING
   - words:   the verse and its meaning light up as they are read
   - thread:  lines that draw themselves (story moments, celebrations)
   - families: the two cards turn towards each other and a thread ties them
   - night:   the arched window that opens, lights its lamps and closes again
   Reveals that play once live in js/reveal.js + css. Reduced motion shows everything, still. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const inOut = (t) => t * t * (3 - 2 * t);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* [selector, x px, y px, scale change] across one pass through the screen */
  const DEPTH = [
    ['.scene-temple', 14, 0, 0],
    ['.scene-lotus', -16, 0, 0],
    ['.lotus-pond', 0, 16, .05],
    ['.families .strip', 18, 0, 0],
    ['.wedding .strip, .venue .strip', -18, 0, 0],
    ['.photo-view img', 0, 12, 0],
    ['.venue-view img', -12, 8, 0],
  ];
  const SWING = '.garland, .kd-garland, .kd-leaf, .hero-lamp, .venue-lamp';

  let vh = innerHeight, y = scrollY, lastY = y, raf = 0, angle = 0, spin = 0;
  let depth = [], swing = [], words = [], threads = [], family = null, night = null, endTop = Infinity;
  const follow = matchMedia('(pointer: coarse)').matches ? .45 : .16;   // wheel steps are smoothed, touch stays tight

  const box = (el) => { const r = el.getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; };
  const near = (b, m = 80) => b.top < y + vh + m && b.top + b.h > y - m;

  /* ---------- text ---------- */
  function splitLetters(el) {
    const text = el.textContent;
    el.setAttribute('aria-label', text);
    el.classList.add('letters');
    let i = 0;
    el.innerHTML = text.split(' ').map((w) =>
      `<span class="word" aria-hidden="true">${[...w].map((c) => `<i style="--c:${i++}"></i>`).join('')}</span>`).join(' ');
    const chars = text.replace(/ /g, '');
    $$('i', el).forEach((n, k) => { n.textContent = [...chars][k]; });
  }
  function splitWords(el) {
    [...el.childNodes].forEach((n) => {
      if (n.nodeType !== 3) return;
      const f = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((t) => {
        if (!t.trim()) { f.append(t); return; }
        const s = document.createElement('span'); s.className = 'lit'; s.textContent = t; f.append(s);
      });
      n.replaceWith(f);
    });
    el.classList.remove('reveal');
    return { el, spans: $$('.lit', el), last: -1 };
  }

  /* ---------- night window ---------- */
  const arch = (x, t, w, h) => {
    const P = (a, b) => `${(x + a * w).toFixed(1)} ${(t + b * h).toFixed(1)}`;
    return `M${P(0, 1)}V${(t + .3 * h).toFixed(1)}C${P(0, .22)} ${P(.06, .18)} ${P(.12, .17)}C${P(.16, .1)} ${P(.26, .07)} ${P(.34, .08)}` +
      `C${P(.4, .03)} ${P(.46, .02)} ${P(.5, 0)}C${P(.54, .02)} ${P(.6, .03)} ${P(.66, .08)}C${P(.74, .07)} ${P(.84, .1)} ${P(.88, .17)}` +
      `C${P(.94, .18)} ${P(1, .22)} ${P(1, .3)}V${(t + h).toFixed(1)}Z`;
  };
  function setupNight() {
    const el = $('#lamps');
    return el && {
      el, stage: $('.night-stage', el), win: $('.night-window', el), bg: $('.night-bg', el),
      line: $('.night-outline', el), path: $('.night-outline path', el),
      lamps: $$('.night-lamp', el), flames: $$('.night-lamp', el).map((l) => $$('.flame', l)),
      text: $$('.night-text > *', el), last: -1,
    };
  }
  function drawNight(p) {
    const n = night;
    if (p === n.last) return;
    n.last = p;
    const W = n.W, H = n.H;
    const open = inOut(seg(p, .02, .24)) * (1 - inOut(seg(p, .82, 1)));
    // from an arched card to an arch so large that its crown is off screen
    const mix = (a, b) => a + (b - a) * open;
    const d = arch(mix(.07 * W, -.04 * W), mix(.09 * H, -.52 * H), mix(.86 * W, 1.08 * W), mix(.83 * H, 1.6 * H));
    if (d !== n.d) { n.d = d; n.win.style.clipPath = `path("${d}")`; n.path.setAttribute('d', d); }
    n.line.style.opacity = 1 - seg(open, .5, .95);
    n.bg.style.transform = `scale(${(1.16 - .12 * seg(p, 0, 1)).toFixed(4)})`;
    n.lamps.forEach((l) => { l.style.transform = `translate3d(0,${(-(1 - open) * .085 * H).toFixed(1)}px,0)`; });
    n.flames.forEach((set) => set.forEach((f, i) => f.classList.toggle('is-lit', p > .15 + i * .05)));
    n.win.style.setProperty('--glow', seg(p, .13, .38).toFixed(3));
    n.text.forEach((t, i) => {
      const k = inOut(seg(p, .08 + i * .08, .2 + i * .08));
      t.style.opacity = k; t.style.transform = `translate3d(0,${((1 - k) * 22).toFixed(1)}px,0)`;
    });
    n.open = open;
  }

  /* ---------- measure ---------- */
  function measure() {
    vh = innerHeight;
    endTop = box($('#thanks')).top;
    depth.forEach((d) => Object.assign(d, box(d.el.parentElement)));
    swing.forEach((s) => Object.assign(s, box(s.el.parentElement)));
    words.forEach((w) => Object.assign(w, box(w.el), { last: -1 }));
    threads.forEach((t) => Object.assign(t, box(t.el), { p: -1, rows: t.items.map((i) => box(i).top) }));
    if (family) Object.assign(family, box(family.el), { p: -1 });
    if (night) {
      Object.assign(night, box(night.el), { W: night.stage.clientWidth, H: night.stage.clientHeight, last: -1 });
      night.line.setAttribute('viewBox', `0 0 ${night.W} ${night.H}`);
    }
    wake();
  }

  /* ---------- the loop ---------- */
  function frame() {
    raf = 0;
    const target = scrollY;
    if (Math.abs(target - y) > vh * 2.5) y = target;            // menu jumps: no long chase
    y += (target - y) * follow;
    if (Math.abs(target - y) < .3) y = target;
    const v = clamp(y - lastY, -60, 60);
    lastY = y;

    // a damped pendulum pushed by the scroll
    spin += (-angle * .035) + v * .012;
    spin *= .93;
    angle = clamp(angle + spin, -8, 8);
    const swinging = Math.abs(angle) > .02 || Math.abs(spin) > .02;
    if (!swinging) angle = spin = 0;
    swing.forEach((s) => {
      const a = (angle * s.k).toFixed(1);
      if (near(s) && s.a !== a) s.el.style.rotate = `${s.a = a}deg`;
    });

    depth.forEach((d) => {
      if (!near(d)) return;
      const t = clamp(((d.top + d.h / 2) - (y + vh / 2)) / ((vh + d.h) / 2), -1, 1);
      d.el.style.translate = `${(t * d.x).toFixed(1)}px ${(t * d.y).toFixed(1)}px`;
      if (d.s) d.el.style.scale = (1 - t * d.s).toFixed(4);
    });

    words.forEach((w) => {
      if (!near(w)) return;
      const p = clamp((y + vh * .86 - w.top) / (w.h + vh * .3));
      if (p === w.last) return;
      w.last = p;
      const n = w.spans.length, head = p * (n + 4);
      w.spans.forEach((s, i) => {
        const o = (.2 + .8 * clamp((head - i) / 4)).toFixed(2);
        if (s._o !== o) s.style.opacity = s._o = o;
      });
    });

    threads.forEach((t) => {
      if (!near(t, vh)) return;
      const p = t.across ? clamp((y + vh * .85 - t.top) / (vh * .35)) : clamp((y + vh * .68 - t.top) / t.h);
      if (p === t.p) return;
      t.p = p;
      t.el.style.setProperty('--drawn', p.toFixed(4));
      t.items.forEach((el, i) => el.classList.toggle('is-lit', t.across ? p > i / t.items.length : y + vh * .68 > t.rows[i] + 8));
    });

    if (family && near(family, vh)) {
      const p = clamp((y + vh * .86 - family.top) / (vh * .52));
      if (p !== family.p) {
        family.p = p;
        family.root.style.setProperty('--turn', inOut(seg(p, 0, .5)).toFixed(4));
        family.root.style.setProperty('--line', seg(p, .12, .68).toFixed(4));
        family.root.style.setProperty('--tie', seg(p, .62, .94).toFixed(4));
        family.root.classList.toggle('is-lit', p > .4);
        family.root.classList.toggle('is-tied', p > .92);
      }
    }

    if (night && near(night, vh)) drawNight(clamp((y - night.top) / Math.max(1, night.h - night.H)));
    mood();
    if (swinging || y !== target) wake();
  }
  function wake() { if (!raf) raf = requestAnimationFrame(frame); }

  /* ---------- what drifts in the air right now ---------- */
  const intro = $('#intro');
  function mood() {
    if (!window.Drift) return;
    const inDoorway = intro.classList.contains('is-open') && !intro.classList.contains('is-through');
    if (inDoorway) Drift.set('doorway');
    else if (night && night.open > .9 && near(night, 0)) Drift.set('night');
    else if (y > endTop - vh * .6) Drift.set('end');
    else Drift.set(null);
  }

  /* ---------- "keep scrolling" reminder when the guest pauses ---------- */
  function cue() {
    const el = $('#scrollCue');
    let t;
    const arm = () => {
      el.classList.remove('is-on');
      clearTimeout(t);
      t = setTimeout(() => {
        const left = document.documentElement.scrollHeight - innerHeight - scrollY;
        const busy = $('#menu').classList.contains('is-open');
        if (intro.classList.contains('is-gone') && left > vh * .6 && !busy) el.classList.add('is-on');
      }, 4000);
    };
    ['scroll', 'pointerdown', 'keydown'].forEach((e) => addEventListener(e, arm, { passive: true }));
  }

  window.initMotion = function () {
    night = setupNight();
    if (still) {                                    // everything visible, nothing moving
      if (night) {
        const fit = () => { night.W = night.stage.clientWidth; night.H = night.stage.clientHeight; night.last = -1;
          night.line.setAttribute('viewBox', `0 0 ${night.W} ${night.H}`); drawNight(1); };
        fit(); addEventListener('resize', fit);
      }
      $$('.event, .moments li').forEach((e) => e.classList.add('is-lit'));
      return;
    }
    document.documentElement.classList.add('has-motion');
    $$('.hero .name').forEach(splitLetters);
    words = $$('.verse, .quote').map(splitWords);
    depth = DEPTH.flatMap(([sel, x, yy, s]) => $$(sel).map((el) => ({ el, x, y: yy, s })));
    swing = $$(SWING).map((el, i) => ({ el, k: el.matches('.garland, .kd-garland') ? 1 : .7 + (i % 3) * .1 }));
    threads = [['#moments', 'li', true], ['#eventList', '.event', false]].flatMap(([id, item, across]) =>
      $(id) ? [{ el: $(id), items: $$(item, $(id)), across }] : []);

    family = { el: $('.family-grid'), root: $('#families') };
    addEventListener('scroll', wake, { passive: true });
    addEventListener('resize', measure);
    new ResizeObserver(measure).observe($('#page'));
    new MutationObserver(mood).observe(intro, { attributes: true, attributeFilter: ['class'] });
    // a finished reveal drops its mask, so scrolling past it costs nothing
    $('#page').addEventListener('transitionend', (e) => {
      if (/mask/.test(e.propertyName) && e.target.classList.contains('is-in')) e.target.classList.add('is-done');
    });
    cue();
    measure();
  };
})();
