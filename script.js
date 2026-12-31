const openButton = document.getElementById('openLetter');
const letter = document.getElementById('letter');
const audio = document.getElementById('bgMusic');
const musicButton = document.getElementById('musicButton');
const musicLabel = document.getElementById('musicLabel');

openButton.addEventListener('click', () => {
  letter.classList.remove('hidden');
  openButton.textContent = 'رسالتكِ من قلبي ❤️';
  openButton.disabled = true;
  letter.scrollIntoView({behavior:'smooth', block:'start'});
  // Browsers require a user gesture before audio can play.
  audio.play().then(() => {
    musicButton.textContent = 'Ⅱ';
    musicLabel.textContent = 'الموسيقى تعمل الآن';
  }).catch(() => {});
});

musicButton.addEventListener('click', async () => {
  if (audio.paused) {
    try {
      await audio.play();
      musicButton.textContent = 'Ⅱ';
      musicLabel.textContent = 'الموسيقى تعمل الآن';
    } catch {
      musicLabel.textContent = 'أضيفي ملف الموسيقى أولاً إلى مجلد assets';
    }
  } else {
    audio.pause();
    musicButton.textContent = '♫';
    musicLabel.textContent = 'الموسيقى متوقفة';
  }
});
