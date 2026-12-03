/* Boot order: components → icons → content → features */
(function () {
  renderComponents();
  renderIcons();
  renderContent();
  fitText();
  Music.init();
  initWishes();      // before initReveal so the wish cards get observed
  initReveal();
  initCountdown();
  initCalendar();
  initMenu();
  Intro.init();

  // smooth in-page anchors (hero arrow etc.)
  document.querySelectorAll('#page a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
    })
  );
  document.getElementById('replayBtn').addEventListener('click', () => Intro.replay());
})();
