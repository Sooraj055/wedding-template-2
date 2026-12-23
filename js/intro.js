/* Opening experience
   1. Closed carved doors + "Tap to Open" (nothing moves until the guest taps).
   2. Tap → music starts, doors swing inward, the arch draws and the invitation text appears.
   3. Scrolling walks through the doorway: progress --p (0→1) over the first screen drives the
      zoom/fade of the opening while the invitation rises underneath. It is fully reversible.
   4. If the guest doesn't scroll, the same walk-through glides by itself after
      config.intro.autoEnterAfterMs. "Skip" opens and glides straight through. */
(function () {
  const intro = document.getElementById('intro');
  const tap = document.getElementById('tapToOpen');
  const skip = document.getElementById('skipIntro');
  const spacer = document.getElementById('introSpacer');
  let timer = null;
  let stage = 'closed';
  let heroPlayed = false;
  let glide = null;
  let ticking = false;
  let doorwayH = 0;                    // cached so the scroll handler never forces a layout
  let lastP = -1;                      // skip DOM work once the doorway is fully passed
  const measure = () => { doorwayH = spacer.offsetHeight || window.innerHeight; };

  const clamp = (v) => Math.max(0, Math.min(1, v));
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  /* ---------- scroll-linked progress ---------- */
  function update() {
    ticking = false;
    const p = clamp(window.scrollY / doorwayH);
    if (p === lastP) return;
    lastP = p;
    intro.style.setProperty('--p', p.toFixed(4));
    intro.classList.toggle('is-through', p > 0.9);
    intro.classList.toggle('is-gone', p >= 0.999);
    document.body.classList.toggle('is-entered', p > 0.6);
    if (p > 0.35 && !heroPlayed) { heroPlayed = true; window.playHero(); }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }

  /* ---------- smooth programmatic glide (auto-advance / skip) ---------- */
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const page = document.getElementById('page'), controls = document.getElementById('controls');
  function glideTo(target, duration = 1800) {
    cancelGlide();
    if (still) { window.scrollTo({ top: target, behavior: 'instant' }); return; }
    const start = window.scrollY;
    const t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / duration);
      window.scrollTo({ top: start + (target - start) * ease(t), behavior: 'instant' });
      if (t < 1) glide = requestAnimationFrame(step);
      else glide = null;
    };
    glide = requestAnimationFrame(step);
  }
  function cancelGlide() {
    if (glide) { cancelAnimationFrame(glide); glide = null; }
  }
  // the guest taking over (touch / wheel / keys) cancels any automatic movement
  ['wheel', 'touchstart', 'keydown'].forEach((ev) =>
    window.addEventListener(ev, () => { cancelGlide(); clearTimeout(timer); }, { passive: true })
  );

  function openDoors() {
    if (stage !== 'closed') return;
    stage = 'open';
    page.inert = controls.inert = false;
    Music.play();                       // the tap is a user gesture, so audio is allowed
    intro.classList.add('is-open');
    document.body.classList.remove('is-locked');   // scrolling now walks through the doorway
    timer = setTimeout(() => { if (window.scrollY < 4) glideTo(doorwayH, 2200); },
      window.WEDDING_CONFIG.intro.autoEnterAfterMs);
  }

  window.Intro = {
    init() {
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      window.scrollTo({ top: 0, behavior: 'instant' });
      intro.addEventListener('click', (e) => { if (!e.target.closest('#skipIntro')) openDoors(); });
      skip.addEventListener('click', (e) => {
        e.stopPropagation();
        const wasClosed = stage === 'closed';
        openDoors();
        clearTimeout(timer);
        setTimeout(() => glideTo(doorwayH, 1600), wasClosed ? 700 : 0);
      });
      document.addEventListener('keydown', (e) => {
        if (stage === 'closed' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openDoors(); }
      });
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', () => { measure(); onScroll(); });
      this.start();
    },
    start() {
      clearTimeout(timer);
      cancelGlide();
      stage = 'closed';
      page.inert = controls.inert = true;             // keyboard stays on the doors until they open
      heroPlayed = false;
      lastP = -1;
      intro.classList.remove('is-open', 'is-through', 'is-gone');
      document.body.classList.add('is-locked');
      measure();
      update();
    },
    replay() {
      Music.pause();
      Music.restart();
      window.scrollTo({ top: 0, behavior: 'instant' });
      window.resetReveal();
      // restart the CSS animations of the opening
      intro.style.display = 'none'; void intro.offsetHeight; intro.style.display = '';
      this.start();
    },
  };
})();
