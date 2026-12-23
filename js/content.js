/* Fills the page with text/images from config.js.
   data-text="path"        → textContent
   data-lines="path"       → array joined with <br>
   data-src="path"         → img src
   data-placeholder="path" → input placeholder */
(function () {
  const get = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), window.WEDDING_CONFIG);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  window.cfg = get;

  /* Shrinks text marked .fit until it fits on one line (long names stay elegant). */
  window.fitText = function () {
    document.querySelectorAll('.fit').forEach((el) => {
      el.style.fontSize = '';
      // measure the text's natural one-line width with an inline probe
      const probe = document.createElement('span');
      probe.style.cssText = 'white-space:nowrap;position:absolute;visibility:hidden;font:inherit;letter-spacing:inherit';
      probe.textContent = el.textContent;
      el.appendChild(probe);
      const max = el.parentElement.clientWidth * 0.86; // leave room for script-font swashes
      let size = parseFloat(getComputedStyle(el).fontSize);
      const min = size * 0.55;
      while (probe.offsetWidth > max && size > min) {
        size -= 0.5; el.style.fontSize = size + 'px';
      }
      probe.remove();
    });
  };
  let t;
  window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(window.fitText, 150); });
  if (document.fonts) document.fonts.ready.then(() => window.fitText());

  window.renderContent = function (root = document) {
    root.querySelectorAll('[data-text]').forEach((el) => {
      const v = get(el.dataset.text);
      if (v != null) el.textContent = v;
    });
    root.querySelectorAll('[data-lines]').forEach((el) => {
      const v = get(el.dataset.lines);
      if (Array.isArray(v)) el.innerHTML = v.map(esc).join('<br>');
    });
    root.querySelectorAll('[data-src]').forEach((el) => {
      const v = get(el.dataset.src);
      if (v) el.src = v;
    });
    root.querySelectorAll('[data-placeholder]').forEach((el) => {
      const v = get(el.dataset.placeholder);
      if (v) el.placeholder = v;
    });
    // lists
    const C = window.WEDDING_CONFIG;
    const fill = (id, list, tpl) => {
      const el = document.getElementById(id);
      if (!list || !list.length) el.remove(); else el.innerHTML = list.map(tpl).join('');
    };
    if (root === document) {
      fill('moments', C.story.moments, (m) => `<li class="reveal"><b>${esc(m.year)}</b><span>${esc(m.text)}</span></li>`);
      fill('eventList', C.events.list, (e) => `<li class="event"><span class="event-bud" aria-hidden="true">${window.ICONS.flower}</span><h3>${esc(e.name)}</h3><p class="event-when">${esc(e.when)}</p><p>${esc(e.where)}</p>${e.note ? `<p class="event-note">${esc(e.note)}</p>` : ''}</li>`);
      fill('travel', C.venue.travel, (t) => `<div><dt>${esc(t.label)}</dt><dd>${esc(t.text)}</dd></div>`);
      const b = document.getElementById('footerBrand');
      b.textContent = C.footer.brand; b.href = C.footer.link;
    }
    const c = window.WEDDING_CONFIG.couple;
    document.title = `${c.groomName} & ${c.brideName} · Wedding Invitation`;
  };
})();
