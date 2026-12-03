/* Live countdown to wedding.startISO */
(function () {
  window.initCountdown = function () {
    const target = new Date(window.WEDDING_CONFIG.wedding.startISO).getTime();
    const els = {};
    document.querySelectorAll('[data-cd]').forEach((el) => (els[el.dataset.cd] = el));
    const pad = (n) => String(n).padStart(2, '0');
    function tick() {
      let diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 864e5); diff -= d * 864e5;
      const h = Math.floor(diff / 36e5); diff -= h * 36e5;
      const m = Math.floor(diff / 6e4); diff -= m * 6e4;
      const s = Math.floor(diff / 1e3);
      const vals = { days: d, hours: h, minutes: m, seconds: s };
      for (const k in vals) {
        const v = k === 'days' ? String(vals[k]) : pad(vals[k]);
        if (els[k] && els[k].textContent !== v) {
          els[k].textContent = v;
          els[k].classList.remove('tick'); void els[k].offsetWidth; els[k].classList.add('tick');
        }
      }
    }
    tick();
    setInterval(tick, 1000);
  };
})();
