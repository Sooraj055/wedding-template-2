/* Reusable decorative components.
   Place <div data-component="name" data-variant="..."></div> in the HTML and it is expanded here. */
(function () {
  const IMG = 'assets/images/decor/';
  const ARCH_D = 'M0,100 V30 C0,22 6,18 12,17 C16,10 26,7 34,8 C40,3 46,2 50,0 C54,2 60,3 66,8 C74,7 84,10 88,17 C94,18 100,22 100,30 V100 Z';
  const FRAME_D = 'M0,94 V24 C0,18 5,15 10,14 C14,8 24,6 32,7 C39,3 45,1.5 50,0 C55,1.5 61,3 68,7 C76,6 86,8 90,14 C95,15 100,18 100,24 V94 C100,97.5 97,100 94,100 H6 C3,100 0,97.5 0,94 Z';

  const T = {
    ornament: () =>
      '<span class="orn"><i></i><span class="orn-flower" data-icon="flower"></span><i></i></span>',
    'dot-divider': () =>
      '<span class="orn orn--dot"><i></i><b></b><i></i></span>',
    'heart-divider': () =>
      '<span class="orn orn--heart"><i></i><span data-icon="heart"></span><i></i></span>',
    wave: () =>
      '<svg class="wave" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30C60 6 120 6 200 22S340 36 400 14"/></svg>',
    'knot-divider': (el) => {
      const v = el.dataset.variant || '';
      let ends = '';
      if (v === 'leaves') ends = `<img class="kd-end kd-end--l kd-leaf" src="${IMG}leaf-sprig.webp" alt=""><img class="kd-end kd-end--r kd-leaf" src="${IMG}leaf-sprig.webp" alt="">`;
      if (v === 'garlands') ends = `<img class="kd-end kd-end--l kd-garland" src="${IMG}garland.webp" alt=""><img class="kd-end kd-end--r kd-garland" src="${IMG}garland.webp" alt="">`;
      return `<div class="knot-divider reveal">
        <svg viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34C70 30 130 10 200 14S330 30 400 34"/></svg>
        <span class="kd-knot" data-icon="knot"></span>${ends}</div>`;
    },
    scene: (el) => {
      const full = el.dataset.variant === 'full';
      return `<div class="scene ${full ? 'scene--full' : 'scene--hero'}">
        <img class="scene-temple" src="${IMG}temple-sketch.webp" alt="">
        <img class="scene-lamp" src="${IMG}lamp.webp" alt="">
        <img class="scene-uruli" src="${IMG}uruli.webp" alt="">
        ${full ? `<img class="scene-lotus" src="${IMG}lotus-cluster.webp" alt="">` : ''}
      </div>`;
    },
    // unlit brass lamp + five separate flames, lit one by one by js/motion.js
    'night-lamp': () => `<img src="${IMG}lamp-unlit.webp?v=3" alt="">` +
      [[52, 30.2], [25, 28.2], [73.4, 28], [2.8, 29.2], [97.4, 29]].map(([x, y]) =>
        `<span class="flame" style="left:${x}%;top:${y}%"><img src="${IMG}flame.webp?v=3" alt=""></span>`).join(''),
    'arch-card': () =>
      `<svg class="arch-outline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${ARCH_D}"/></svg>`,
    'frame-outline': () =>
      `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${FRAME_D}"/></svg>`,
  };

  window.renderComponents = function (root = document) {
    root.querySelectorAll('[data-component]').forEach((el) => {
      const fn = T[el.dataset.component];
      if (!fn || el.dataset.rendered) return;
      if (el.dataset.component === 'arch-card') el.insertAdjacentHTML('afterbegin', fn(el));
      else if (el.dataset.component === 'knot-divider') el.outerHTML = fn(el);
      else el.innerHTML = fn(el);
      el.dataset.rendered = '1';
    });
  };

  window.renderIcons = function (root = document) {
    root.querySelectorAll('[data-icon]').forEach((el) => {
      if (el.dataset.iconDone) return;
      const svg = window.ICONS[el.dataset.icon];
      if (svg) { el.innerHTML = svg; el.classList.add('ico'); el.dataset.iconDone = '1'; el.setAttribute('aria-hidden', 'true'); }
    });
  };
})();
