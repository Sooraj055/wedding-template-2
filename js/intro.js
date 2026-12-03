/* Opening experience:
   1. Closed carved doors with a "Tap to Open" button (nothing moves until the guest taps)
   2. Tap → music starts, doors swing inward while the backwater scene settles (zoom-out)
   3. Arch outline draws itself, lotus + invitation text appear line by line
   4. After config.intro.autoEnterAfterMs the screen fades to blush and the invitation page plays in
   "Skip" jumps straight to the invitation page. */
(function () {
  const intro = document.getElementById('intro');
  const tap = document.getElementById('tapToOpen');
  const skip = document.getElementById('skipIntro');
  let timer = null;
  let stage = 'closed';

  function openDoors() {
    if (stage !== 'closed') return;
    stage = 'opening';
    Music.play();                       // the tap is a user gesture, so audio is allowed
    intro.classList.add('is-open');
    timer = setTimeout(enter, window.WEDDING_CONFIG.intro.autoEnterAfterMs);
  }

  function enter({ instant = false } = {}) {
    if (stage === 'entered') return;
    stage = 'entered';
    clearTimeout(timer);
    Music.play();
    intro.classList.add('is-leaving');
    document.body.classList.remove('is-locked');
    setTimeout(() => {
      intro.classList.add('is-gone');
      window.playHero();
    }, instant ? 250 : 900);
  }

  window.Intro = {
    init() {
      // tapping the button or anywhere on the closed doors opens them
      intro.addEventListener('click', (e) => {
        if (e.target.closest('#skipIntro')) return;
        openDoors();
      });
      skip.addEventListener('click', (e) => { e.stopPropagation(); enter({ instant: true }); });
      document.addEventListener('keydown', (e) => {
        if (intro.classList.contains('is-gone')) return;
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDoors(); }
      });
      this.start();
    },
    start() {
      clearTimeout(timer);
      stage = 'closed';
      intro.classList.remove('is-open', 'is-leaving', 'is-gone');
      document.body.classList.add('is-locked');
    },
    replay() {
      Music.pause();
      Music.restart();
      window.scrollTo({ top: 0, behavior: 'instant' });
      window.resetReveal();
      // force the CSS animations to restart
      intro.style.display = 'none'; void intro.offsetHeight; intro.style.display = '';
      this.start();
    },
  };
})();
