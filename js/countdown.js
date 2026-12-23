/* Live countdown to wedding.startISO. Digits roll with NumberFlow (js/vendor/number-flow.js). */
(function () {
  window.initCountdown = function () {
    const target = new Date(window.WEDDING_CONFIG.wedding.startISO).getTime();
    const els = {};
    document.querySelectorAll('[data-cd]').forEach((el) => (els[el.dataset.cd] = el));
    for (const k in els) if (els[k].update) {
      els[k].trend = -1;                              // counting down: digits always roll the same way
      if (k !== 'days') els[k].format = { minimumIntegerDigits: 2 };
    }
    const pad = (n) => String(n).padStart(2, '0');
    function tick() {
      let diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 864e5); diff -= d * 864e5;
      const h = Math.floor(diff / 36e5); diff -= h * 36e5;
      const m = Math.floor(diff / 6e4); diff -= m * 6e4;
      const s = Math.floor(diff / 1e3);
      const vals = { days: d, hours: h, minutes: m, seconds: s };
      for (const k in vals) {
        const el = els[k];
        if (!el || el._v === vals[k]) continue;
        el._v = vals[k];
        if (el.update) el.update(vals[k]);            // <number-flow> rolls the digits
        else el.textContent = pad(vals[k]);
      }
    }
    tick();
    // only roll the digits while the countdown is on screen
    let seen = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((e) => { seen = e[0].isIntersecting; if (seen) tick(); }, { rootMargin: '80px' })
        .observe(document.getElementById('countdown'));
    }
    setInterval(() => { if (seen) tick(); }, 1000);
  };
})();
