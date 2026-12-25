function setLang(lang) {
  document.body.classList.toggle('lang-pl', lang === 'pl');
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
  document.getElementById('btn-pl').classList.toggle('active', lang === 'pl');
  localStorage.setItem('spraay-lang', lang);
}

const savedLang = localStorage.getItem('spraay-lang');
if (savedLang === 'pl' || savedLang === 'en') {
  setLang(savedLang);
}

document.querySelectorAll('.spotlight-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  });
});

function playAlertTone(freq1, freq2, duration) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq1, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq2, ctx.currentTime + duration);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {}
}

function triggerBanner(text, duration = 2600) {
  const overlay = document.getElementById('alert-overlay');
  const banner = document.getElementById('alert-banner-text');
  banner.textContent = text;
  overlay.classList.add('active');
  setTimeout(() => {
    overlay.classList.remove('active');
  }, duration);
}

function deployKirov() {
  const isPl = document.body.classList.contains('lang-pl');
  const blimp = document.getElementById('kirov-blimp');
  blimp.classList.remove('fly');
  void blimp.offsetWidth;
  blimp.classList.add('fly');

  playAlertTone(180, 110, 0.7);
  triggerBanner(
    isPl
      ? 'KIROV REPORTING // ZRZUT CLEAN ARCHITECTURE NA LEGACY'
      : 'KIROV REPORTING // DROPPING CLEAN ARCHITECTURE PAYLOAD',
    3000
  );
  document.getElementById('footer-status').textContent =
    'KIROV AIRSHIP DEPLOYED // GENERIC REPOSITORY NEUTRALIZED';
}

function launchNuke() {
  const isPl = document.body.classList.contains('lang-pl');
  const container = document.getElementById('main-container');
  container.classList.remove('shake');
  document.body.classList.remove('nuke-flash');
  void container.offsetWidth;

  container.classList.add('shake');
  document.body.classList.add('nuke-flash');

  playAlertTone(520, 65, 0.9);
  triggerBanner(
    isPl
      ? 'WARNING: NUCLEAR LAUNCH DETECTED // SPAGHETTI OOP WYPAROWAŁO'
      : 'WARNING: NUCLEAR LAUNCH DETECTED // LEGACY BOILERPLATE VAPORIZED',
    3000
  );

  const legacyCards = document.querySelectorAll('.card.boil');
  legacyCards.forEach(c => c.classList.add('nuked'));
  setTimeout(() => {
    legacyCards.forEach(c => c.classList.remove('nuked'));
  }, 3500);
}
