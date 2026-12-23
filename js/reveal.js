/* Scroll-triggered reveal: elements with .reveal fade/blur/slide in when they enter the viewport.
   Consecutive reveals inside the same parent are staggered (timing in css/animations.css). */
(function () {
  let io;
  window.initReveal = function () {
    const items = document.querySelectorAll('#page .reveal');
    // stagger siblings
    const counters = new Map();
    items.forEach((el) => {
      const p = el.parentElement;
      const n = counters.get(p) || 0;
      counters.set(p, n + 1);
      el.style.setProperty('--i', Math.min(n, 8));
    });
    if (!('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('is-in')); return; }
    io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach((el) => { if (!el.closest('#hero')) io.observe(el); });
  };

  /* Hero reveals are played explicitly once the invitation opens */
  window.playHero = function () {
    document.querySelectorAll('#hero .reveal').forEach((el) => el.classList.add('is-in'));
  };

  window.resetReveal = function () {
    document.querySelectorAll('#page .reveal').forEach((el) => el.classList.remove('is-in', 'is-done'));
    if (io) document.querySelectorAll('#page .reveal').forEach((el) => { if (!el.closest('#hero')) io.observe(el); });
  };
})();
