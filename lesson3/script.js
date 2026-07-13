/* ============================================================
   Mandarin Chinese Course — Lesson 3
   script.js
   ============================================================

   HOW TO ADD YOUR OWN RECORDINGS
   --------------------------------
   1. Record each word as an MP3 file.
   2. Name the files exactly as listed in AUDIO_FILES below.
   3. Place them inside the  audio/  folder next to this file.
   4. The play buttons will automatically use your recordings.

   RECORDING LIST FOR LESSON 3 (5 files)
   ----------------------------------------
   audio/ba.mp3    →  爸  bà   (father)       initial: b
   audio/pao.mp3   →  跑  pǎo  (to run)       initial: p
   audio/ma.mp3    →  妈  mā   (mother)       initial: m
   audio/fan.mp3   →  饭  fàn  (meal / rice)  initial: f
   audio/pa.mp3    →  怕  pà   (afraid)       compare b vs p only
   ============================================================ */

const AUDIO_FILES = {
  ba:  'audio/ba.mp3',
  pao: 'audio/pao.mp3',
  ma:  'audio/ma.mp3',
  fan: 'audio/fan.mp3',
  pa:  'audio/pa.mp3',
};

/* ── Audio playback ── */
let currentAudio = null;

function playAudio(key) {
  const path = AUDIO_FILES[key];
  if (!path) { console.warn('No audio configured for key:', key); return; }
  if (currentAudio) { currentAudio.pause(); currentAudio.currentTime = 0; }
  currentAudio = new Audio(path);
  currentAudio.play().catch(err => {
    console.warn('Audio play failed (file may not exist yet):', path, err);
  });
}

/* Attach playAudio to all .play-btn and .play-btn-sm elements in HTML */
function bindPlayButtons() {
  document.querySelectorAll('.play-btn[data-key], .play-btn-sm[data-key]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.key;
      playAudio(key);
      const icon = btn.querySelector('i');
      if (icon) {
        const original = icon.className;
        icon.className = 'ti ti-player-pause';
        setTimeout(() => { icon.className = original; }, 1400);
      }
    });
  });
}

/* ── Repeat After Me grid ── */
const REP_WORDS = [
  { hz: '爸', py: 'bà',  en: 'father', key: 'ba',  color: '#7B3FA0' },
  { hz: '跑', py: 'pǎo', en: 'to run', key: 'pao', color: '#1A5FA0' },
  { hz: '妈', py: 'mā',  en: 'mother', key: 'ma',  color: '#0F6E56' },
  { hz: '饭', py: 'fàn', en: 'meal',   key: 'fan', color: '#8A5C1A' },
];

const repCounts = {};

function buildRepGrid() {
  const grid = document.getElementById('rep-grid');
  REP_WORDS.forEach((w, i) => {
    repCounts[i] = 0;

    const card = document.createElement('div');
    card.className = 'rep-card';
    card.innerHTML = `
      <div class="rep-hz">${w.hz}</div>
      <div class="rep-py" style="color:${w.color}">${w.py}</div>
      <div class="rep-en">${w.en}</div>
    `;

    const playBtn = document.createElement('button');
    playBtn.className = 'rep-btn';
    playBtn.innerHTML = '<i class="ti ti-player-play"></i> Play';
    playBtn.addEventListener('click', () => playAudio(w.key));

    const repBtn = document.createElement('button');
    repBtn.className = 'rep-btn';
    repBtn.style.marginTop = '4px';
    repBtn.innerHTML = '<i class="ti ti-microphone"></i> I repeated';

    const count = document.createElement('div');
    count.className = 'rep-count';
    count.textContent = '0 / 3';

    repBtn.addEventListener('click', () => {
      repCounts[i] = Math.min(3, repCounts[i] + 1);
      count.textContent = `${repCounts[i]} / 3`;
      if (repCounts[i] >= 3) {
        count.classList.add('rep-done');
        count.textContent = 'Done!';
      }
      updateProgress();
    });

    card.appendChild(playBtn);
    card.appendChild(repBtn);
    card.appendChild(count);
    grid.appendChild(card);
  });
}

/* ── Quiz ── */
const QUESTIONS = [
  {
    q: 'Which initial requires a strong burst of air (aspiration)?',
    opts: ['b', 'p', 'm', 'f'],
    ans: 1
  },
  {
    q: 'Which word uses the initial "m"?',
    opts: ['爸 bà (father)', '跑 pǎo (to run)', '妈 mā (mother)', '饭 fàn (meal)'],
    ans: 2
  },
  {
    q: 'True or False: Mandarin b and English b are exactly the same.',
    opts: ['True', 'False — Mandarin b is softer and unaspirated'],
    ans: 1
  },
  {
    q: 'Which tip helps you feel the difference between b and p?',
    opts: [
      'Listen to music while practicing',
      'Hold a piece of paper in front of your mouth',
      'Close your eyes and concentrate',
      'Speak as loudly as possible'
    ],
    ans: 1
  },
  {
    q: 'What is the correct pronunciation tip for the initial "f"?',
    opts: [
      'Lips together, release gently',
      'Top teeth on bottom lip, push air through',
      'Tongue on roof of mouth',
      'Hum through the nose'
    ],
    ans: 1
  },
];

let qIdx = 0, qScore = 0, qAnswered = false;

function loadQuestion() {
  qAnswered = false;
  const q = QUESTIONS[qIdx];
  document.getElementById('ql').textContent = `Question ${qIdx + 1} of ${QUESTIONS.length}`;
  document.getElementById('qpf').style.width = `${(qIdx / QUESTIONS.length) * 100}%`;
  document.getElementById('qfb').textContent = '';
  document.getElementById('qnext').style.display = 'none';
  document.getElementById('qq').textContent = q.q;

  const optsEl = document.getElementById('qopts');
  optsEl.innerHTML = '';
  q.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'qopt';
    btn.textContent = String.fromCharCode(65 + i) + '. ' + opt;
    btn.addEventListener('click', () => checkAnswer(i, btn));
    optsEl.appendChild(btn);
  });
}

function checkAnswer(i, btn) {
  if (qAnswered) return;
  qAnswered = true;
  const q = QUESTIONS[qIdx];
  document.querySelectorAll('.qopt').forEach(b => (b.disabled = true));

  if (i === q.ans) {
    btn.classList.add('correct');
    document.getElementById('qfb').textContent = '✓ Correct!';
    qScore++;
  } else {
    btn.classList.add('wrong');
    document.querySelectorAll('.qopt')[q.ans].classList.add('correct');
    document.getElementById('qfb').textContent = '✗ Not quite — the correct answer is highlighted.';
  }

  document.getElementById('qscore').textContent = `${qScore} / ${QUESTIONS.length}`;

  if (qIdx < QUESTIONS.length - 1) {
    document.getElementById('qnext').style.display = 'inline-flex';
  } else {
    setTimeout(showScore, 800);
  }
  updateProgress();
}

function nextQ() { qIdx++; loadQuestion(); }

function showScore() {
  document.getElementById('quiz-main').style.display = 'none';
  document.getElementById('score-area').style.display = 'block';
  document.getElementById('qpf').style.width = '100%';
  document.getElementById('sc-num').textContent = `${qScore} / ${QUESTIONS.length}`;
  const msgs = [
    'Review the lesson and try again — you can do it!',
    'Keep going — a bit more practice and you\'ll nail it.',
    'Good effort! Review the ones you missed.',
    'Well done! Almost perfect.',
    'Perfect score! You\'re ready for Lesson 4.',
  ];
  document.getElementById('sc-msg').textContent = msgs[Math.min(qScore, 4)];
  updateProgress();
}

function restartQ() {
  qIdx = 0; qScore = 0; qAnswered = false;
  document.getElementById('quiz-main').style.display = 'block';
  document.getElementById('score-area').style.display = 'none';
  document.getElementById('qscore').textContent = '0 / 5';
  loadQuestion();
}

/* ── Progress tracker ── */
const completedSecs = new Set();
const TOTAL_SECS = 12;

function updateProgress() {
  const pct = Math.round((completedSecs.size / TOTAL_SECS) * 100);
  document.getElementById('prog-fill').style.width = pct + '%';
  document.getElementById('prog-pct').textContent = pct + '%';
  document.querySelectorAll('.sdot').forEach((dot, i) => {
    dot.classList.toggle('done', completedSecs.has(i));
  });
}

function initDots() {
  const container = document.getElementById('sdots');
  const labels = [
    'Objectives', 'Intro', 'b', 'p', 'm', 'f',
    'Compare', 'Repeat', 'Mistakes', 'Quiz', 'Homework', 'Next'
  ];
  labels.forEach((label, i) => {
    const dot = document.createElement('div');
    dot.className = 'sdot';
    dot.title = label;
    container.appendChild(dot);
  });
}

/* ── Init ── */
window.addEventListener('DOMContentLoaded', () => {
  initDots();
  bindPlayButtons();
  buildRepGrid();
  loadQuestion();

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        completedSecs.add(parseInt(e.target.dataset.sec));
        updateProgress();
      }
    });
  }, { threshold: 0.25 });

  document.querySelectorAll('.sec').forEach(s => observer.observe(s));
});
