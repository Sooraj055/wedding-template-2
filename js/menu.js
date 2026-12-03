/* Hamburger menu – section navigation */
(function () {
  window.initMenu = function () {
    const menu = document.getElementById('menu');
    const btn = document.getElementById('menuToggle');
    const list = document.getElementById('menuList');
    window.WEDDING_CONFIG.menu.forEach((m, i) => {
      const li = document.createElement('li');
      li.style.setProperty('--i', i);
      li.innerHTML = `<a href="#${m.target}"></a>`;
      li.firstChild.textContent = m.label;
      list.appendChild(li);
    });
    const set = (open) => {
      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', String(!open));
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', () => set(!menu.classList.contains('is-open')));
    menu.addEventListener('click', (e) => {
      if (e.target.closest('[data-close]')) set(false);
      const a = e.target.closest('a');
      if (a) { e.preventDefault(); set(false); document.querySelector(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth' }); }
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  };
})();
