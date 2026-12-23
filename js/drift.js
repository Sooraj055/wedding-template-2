/* A few jasmine petals or lamp sparks drifting over the invitation.
   Drift.set('doorway' | 'night' | 'end' | null). It always sits behind the lettering. The canvas sleeps when nothing is visible. */
(function () {
  const cv = document.getElementById('drift');
  if (!cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const g = cv.getContext('2d');
  const N = { doorway: 16, night: 22, end: 16 };
  const HOME = { doorway: '.intro-card-wrap', night: '.night-text', end: '#introSpacer' };   // placed just before these
  let mode = null, shown = null, alpha = 0, W = 0, H = 0, items = [], raf = 0, last = 0;

  // one soft jasmine petal, drawn once and reused
  const petal = document.createElement('canvas'); petal.width = petal.height = 48;
  const p = petal.getContext('2d');
  const shade = p.createLinearGradient(24, 4, 24, 44);
  shade.addColorStop(0, '#fffdf6'); shade.addColorStop(.7, '#fff6e6'); shade.addColorStop(1, '#e3dcb4');
  p.fillStyle = shade; p.beginPath(); p.moveTo(24, 44); p.bezierCurveTo(6, 30, 12, 8, 24, 4); p.bezierCurveTo(36, 8, 42, 30, 24, 44); p.fill();
  p.strokeStyle = 'rgba(160,130,90,.28)'; p.lineWidth = 1; p.beginPath(); p.moveTo(24, 42); p.quadraticCurveTo(22, 24, 24, 10); p.stroke();

  const rnd = (a, b) => a + Math.random() * (b - a);
  function size() {
    const d = Math.min(devicePixelRatio || 1, 1.5);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
  }
  function spawn() {
    items = Array.from({ length: N[shown] }, () => ({
      x: rnd(0, W), y: rnd(0, H), s: shown !== 'night' ? rnd(7, 13) : rnd(.7, 1.7),
      v: shown !== 'night' ? rnd(16, 34) : -rnd(8, 22), a: rnd(0, 6.3), w: rnd(.3, .9), t: rnd(0, 6.3),
    }));
  }
  function frame(now) {
    raf = 0;
    const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    alpha += ((mode === shown && mode ? 1 : 0) - alpha) * Math.min(1, dt * 2.6);
    if (mode !== shown && alpha < .02) {
      shown = mode; alpha = 0;
      if (!shown) { g.clearRect(0, 0, W, H); return; }
      const next = document.querySelector(HOME[shown]);
      next.parentNode.insertBefore(cv, next);
      cv.dataset.at = shown;
      size(); spawn();
    }
    g.clearRect(0, 0, W, H);
    for (const o of items) {
      o.t += dt * o.w; o.y += o.v * dt; o.x += Math.sin(o.t) * 12 * dt; o.a += o.w * dt * .8;
      if (o.y > H + 20) { o.y = -20; o.x = rnd(0, W); } else if (o.y < -20) { o.y = H + 20; o.x = rnd(0, W); }
      if (shown !== 'night') {
        g.save(); g.globalAlpha = alpha * .9; g.translate(o.x, o.y); g.rotate(o.a);
        g.scale(.45 + .55 * Math.abs(Math.cos(o.t * 1.7)), 1);        // turning over as it falls
        g.drawImage(petal, -o.s / 2, -o.s / 2, o.s, o.s); g.restore();
      } else {
        g.globalAlpha = alpha * (.35 + .55 * Math.abs(Math.sin(o.t * 2)));
        g.fillStyle = '#ffd89a'; g.beginPath(); g.arc(o.x, o.y, o.s, 0, 6.3); g.fill();
      }
    }
    g.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  }
  window.Drift = {
    set(m) {
      if (m === mode) return;
      mode = m;
      if (!raf) { size(); last = performance.now(); raf = requestAnimationFrame(frame); }
    },
  };
  addEventListener('resize', () => { if (raf) size(); });
})();
