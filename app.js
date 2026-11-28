const scene = document.querySelector('#scene');
const giftButton = document.querySelector('#gift-button');
const giftArea = document.querySelector('#gift-area');
const letterLayer = document.querySelector('#letter-layer');
const letter = document.querySelector('.letter');
const closeButton = document.querySelector('#close-letter');
const replayButton = document.querySelector('#replay');
const musicButton = document.querySelector('#music-toggle');
const musicLabel = document.querySelector('#music-label');
const music = document.querySelector('#music');
const audioStatus = document.querySelector('#audio-status');
let opening = false;
let openingTimer;

function openGift() {
  if (opening) return;
  opening = true;
  giftButton.disabled = true;
  scene.classList.add('opening');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  openingTimer = window.setTimeout(() => {
    letterLayer.hidden = false;
    giftArea.inert = true;
    letter.focus();
  }, reducedMotion ? 0 : 1800);
}

function closeLetter(replay = false) {
  window.clearTimeout(openingTimer);
  letterLayer.hidden = true;
  giftArea.inert = false;
  scene.classList.remove('opening');
  giftButton.disabled = false;
  opening = false;
  giftButton.focus();
  if (replay) window.setTimeout(openGift, 120);
}

giftButton.addEventListener('click', openGift);
document.querySelector('#gift-prompt').addEventListener('click', openGift);
closeButton.addEventListener('click', () => closeLetter());
replayButton.addEventListener('click', () => closeLetter(true));
letterLayer.addEventListener('click', event => {
  if (event.target === letterLayer) closeLetter();
});
document.addEventListener('keydown', event => {
  if (letterLayer.hidden) return;
  if (event.key === 'Escape') closeLetter();
  if (event.key === 'Tab') {
    if (event.shiftKey && (document.activeElement === closeButton || document.activeElement === letter)) {
      event.preventDefault();
      replayButton.focus();
    } else if (!event.shiftKey && document.activeElement === replayButton) {
      event.preventDefault();
      closeButton.focus();
    }
  }
});
musicButton.addEventListener('click', async () => {
  if (!music.paused) {
    music.pause();
    return;
  }
  try {
    await music.play();
    audioStatus.textContent = '';
  } catch {
    audioStatus.textContent = '音乐暂时无法播放，请稍后再试。';
  }
});
music.addEventListener('play', () => {
  musicButton.setAttribute('aria-pressed', 'true');
  musicLabel.textContent = '暂停音乐';
});
music.addEventListener('pause', () => {
  musicButton.setAttribute('aria-pressed', 'false');
  musicLabel.textContent = '播放音乐';
});
music.addEventListener('error', () => {
  audioStatus.textContent = '音乐暂时无法播放，请稍后再试。';
});
