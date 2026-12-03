/* Background music – user-controlled. Starts on "Tap to Open" (a user gesture, so browsers allow it). */
(function () {
  const audio = document.getElementById('bgMusic');
  const btn = document.getElementById('musicToggle');
  let wanted = false;

  function sync() {
    const on = !audio.paused;
    btn.classList.toggle('is-off', !on);
    btn.setAttribute('aria-pressed', String(on));
  }

  window.Music = {
    init() {
      audio.src = window.WEDDING_CONFIG.media.music;
      audio.volume = window.WEDDING_CONFIG.media.musicVolume ?? 0.6;
      btn.addEventListener('click', () => (audio.paused ? this.play() : this.pause()));
      audio.addEventListener('play', sync);
      audio.addEventListener('pause', sync);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) audio.pause();
        else if (wanted) audio.play().catch(() => {});
      });
      sync();
    },
    play() { wanted = true; return audio.play().catch(() => { wanted = false; sync(); }); },
    pause() { wanted = false; audio.pause(); },
    restart() { audio.currentTime = 0; },
  };
})();
