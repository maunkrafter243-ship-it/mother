// ================= Музыка =================
const tracks = [
  { title: 'Поздравление для мамы', note: 'Тёплые слова вслух', src: 'audio/pozdravlenie.mp3' },
  { title: 'Мамин сон', note: 'Колыбельная', src: 'music/mama-son.wav' },
  { title: 'Тёплые руки', note: 'Нежный вальс', src: 'music/teplye-ruki.wav' },
  { title: 'Музыкальная шкатулка', note: 'Мелодия из шкатулки', src: 'music/shkatulka.wav' },
];

const audio = new Audio();
audio.volume = 0.8;
let idx = 0;
let seeking = false;

const playBtn = document.getElementById('playBtn');
const nowTitle = document.getElementById('nowTitle');
const nowNote = document.getElementById('nowNote');
const progressEl = document.getElementById('progress');
const curTimeEl = document.getElementById('curTime');
const durTimeEl = document.getElementById('durTime');
const volumeEl = document.getElementById('volume');
const playlistEl = document.getElementById('playlist');
const playerEl = document.querySelector('.player');

function fmt(t) {
  if (!isFinite(t) || t < 0) return '0:00';
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return m + ':' + String(s).padStart(2, '0');
}

function renderPlaylist() {
  playlistEl.innerHTML = tracks.map((t, i) => `
    <li data-i="${i}" class="${i === idx ? 'active' : ''}">
      <span class="pl-num">${i + 1}</span>
      <div>
        <p class="pl-title">${t.title}</p>
        <p class="pl-note">${t.note}</p>
      </div>
      <span class="pl-dur">♪</span>
    </li>`).join('');
}

function load(i, andPlay) {
  idx = (i + tracks.length) % tracks.length;
  audio.src = tracks[idx].src;
  nowTitle.textContent = tracks[idx].title;
  nowNote.textContent = tracks[idx].note;
  progressEl.value = 0;
  curTimeEl.textContent = '0:00';
  durTimeEl.textContent = '0:00';
  renderPlaylist();
  if (andPlay) audio.play().catch(() => {});
}

playBtn.addEventListener('click', () => {
  if (!audio.src) load(0, true);
  else if (audio.paused) audio.play().catch(() => {});
  else audio.pause();
});

audio.addEventListener('play', () => {
  playBtn.textContent = '❚❚';
  playerEl.classList.add('playing');
});
audio.addEventListener('pause', () => {
  playBtn.textContent = '▶';
  playerEl.classList.remove('playing');
});
audio.addEventListener('ended', () => load(idx + 1, true));
audio.addEventListener('timeupdate', () => {
  if (!seeking && audio.duration) {
    progressEl.value = (audio.currentTime / audio.duration) * 100;
  }
  curTimeEl.textContent = fmt(audio.currentTime);
});
audio.addEventListener('loadedmetadata', () => {
  durTimeEl.textContent = fmt(audio.duration);
});

progressEl.addEventListener('input', () => { seeking = true; });
progressEl.addEventListener('change', () => {
  if (audio.duration) audio.currentTime = (progressEl.value / 100) * audio.duration;
  seeking = false;
});
volumeEl.addEventListener('input', () => { audio.volume = volumeEl.value / 100; });

document.getElementById('prevBtn').addEventListener('click', () => load(idx - 1, true));
document.getElementById('nextBtn').addEventListener('click', () => load(idx + 1, true));
playlistEl.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (li) load(Number(li.dataset.i), true);
});

document.getElementById('heroPlay').addEventListener('click', () => {
  document.getElementById('music').scrollIntoView({ behavior: 'smooth' });
  if (!audio.src) load(0, true);
  else if (audio.paused) audio.play().catch(() => {});
});

load(0, false);

// ================= Сердечки =================
const HEART_CHARS = ['❤', '💗', '🩷', '💛', '🌸'];

function spawnHearts(container, count) {
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    s.className = 'heart';
    s.textContent = HEART_CHARS[Math.floor(Math.random() * HEART_CHARS.length)];
    s.style.left = Math.random() * 100 + '%';
    s.style.animationDuration = (7 + Math.random() * 9) + 's';
    s.style.animationDelay = (Math.random() * 7) + 's';
    s.style.fontSize = (12 + Math.random() * 22) + 'px';
    container.appendChild(s);
  }
}

document.querySelectorAll('.hero .hearts, .finale .hearts').forEach((c) => {
  spawnHearts(c, 16);
});

document.getElementById('heartBtn').addEventListener('click', () => {
  const c = document.querySelector('.finale .hearts');
  for (let i = 0; i < 10; i++) {
    const s = document.createElement('span');
    s.className = 'heart burst';
    s.textContent = ['❤', '💗', '🩷', '💛'][Math.floor(Math.random() * 4)];
    s.style.left = (15 + Math.random() * 70) + '%';
    s.style.bottom = (5 + Math.random() * 45) + '%';
    s.style.fontSize = (16 + Math.random() * 24) + 'px';
    s.style.animationDuration = (2.4 + Math.random() * 2) + 's';
    c.appendChild(s);
    setTimeout(() => s.remove(), 5000);
  }
});

// ================= Лайтбокс =================
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCap = document.getElementById('lbCap');

document.querySelectorAll('.shot img').forEach((img) => {
  img.addEventListener('click', () => {
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    const fig = img.closest('figure').querySelector('figcaption');
    lbCap.textContent = fig ? fig.textContent : '';
    lightbox.classList.add('open');
  });
});

function closeLightbox() { lightbox.classList.remove('open'); }
document.getElementById('lbClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target !== lbImg) closeLightbox(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

// ================= Появление при скролле ================= */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      en.target.classList.add('visible');
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
