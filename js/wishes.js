/* Send Your Wishes form + Blessings & Wishes wall.
   Wishes are saved in the guest's browser (localStorage) and, if config.wishes.endpoint is set,
   POSTed as JSON {name, message, time} to that URL. */
(function () {
  const KEY = 'wedding-wishes-v1';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const save = (list) => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {} };

  function ago(ts) {
    const s = Math.max(1, Math.floor((Date.now() - ts) / 1000));
    if (s < 60) return 'just now';
    const m = Math.floor(s / 60); if (m < 60) return `${m} minute${m > 1 ? 's' : ''} ago`;
    const h = Math.floor(m / 60); if (h < 24) return `${h} hour${h > 1 ? 's' : ''} ago`;
    const d = Math.floor(h / 24); return `${d} day${d > 1 ? 's' : ''} ago`;
  }

  function card(w, isNew) {
    const li = document.createElement('li');
    li.className = 'wish' + (isNew ? ' wish--new' : ' reveal');
    li.innerHTML = `<span class="wish-avatar" data-icon="user"></span>
      <div class="wish-body"><div class="wish-head"><b></b><time></time></div><p></p></div>`;
    li.querySelector('b').textContent = w.name;
    li.querySelector('p').textContent = w.message;
    li.querySelector('time').textContent = ago(w.time);
    return li;
  }

  window.initWishes = function () {
    const C = window.WEDDING_CONFIG.wishes;
    const list = document.getElementById('wishList');
    const form = document.getElementById('wishForm');
    const msg = document.getElementById('formMsg');
    const seed = (C.seed || []).map((s) => ({ name: s.name, message: s.message, time: Date.now() - (s.hoursAgo || 1) * 36e5 }));
    const all = [...load(), ...seed];
    all.forEach((w) => list.appendChild(card(w)));
    renderIcons(list);

    const ta = form.querySelector('textarea');
    ta.addEventListener('input', () => { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const message = form.message.value.trim();
      form.querySelectorAll('.field').forEach((f) => f.classList.remove('is-error'));
      if (!name || !message) {
        if (!name) form.name.closest('.field').classList.add('is-error');
        if (!message) form.message.closest('.field').classList.add('is-error');
        msg.textContent = 'Please share your name and a few words.';
        msg.className = 'form-msg is-error';
        return;
      }
      const btn = form.querySelector('button');
      btn.disabled = true; btn.classList.add('is-loading');
      const wish = { name, message, time: Date.now() };
      if (C.endpoint) {
        try {
          await fetch(C.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(wish) });
        } catch {}
      } else {
        await new Promise((r) => setTimeout(r, 600));
      }
      save([wish, ...load()]);
      const li = card(wish, true);
      list.prepend(li); renderIcons(li);
      form.reset(); ta.style.height = '';
      btn.disabled = false; btn.classList.remove('is-loading');
      msg.textContent = '';
      showToast('Thank you for your lovely wishes ♡');
      setTimeout(() => document.getElementById('wall').scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
    });
  };

  window.showToast = function (text) {
    const t = document.getElementById('toast');
    t.textContent = text;
    t.classList.add('is-show');
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove('is-show'), 2800);
  };
})();
