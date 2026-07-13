/* ============================================================
   Mandarin Chinese Course — Lesson 1
   script.js
   ============================================================

   HOW TO ADD YOUR OWN RECORDINGS
   --------------------------------
   1. Record each word as an MP3 file.
   2. Name the files exactly as listed in AUDIO_FILES below.
   3. Place them inside the  audio/  folder next to this file.
   4. The buttons will automatically play your recordings.

   RECORDING LIST FOR LESSON 1 (4 files)
   ----------------------------------------
   audio/ma1.mp3   →  妈  mā  (mother,  tone 1, high flat)
   audio/ma2.mp3   →  麻  má  (hemp,    tone 2, rising)
   audio/ma3.mp3   →  马  mǎ  (horse,   tone 3, dip-rise)
   audio/ma4.mp3   →  骂  mà  (scold,   tone 4, falling)
   ============================================================ */

const AUDIO_FILES = {
  ma1: 'audio/ma1.mp3',
  ma2: 'audio/ma2.mp3',
  ma3: 'audio/ma3.mp3',
  ma4: 'audio/ma4.mp3',
};

/* ── Audio playback ── */
let currentAudio = null;

function playAudio(key) {
  const path = AUDIO_FILES[key];
  if (!path) {
    console.warn('No audio file configured for key:', key);
    return;
  }
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  currentAudio = new Audio(path);
  currentAudio.play().catch(err => {
    console.warn('Audio play failed (file may not exist yet):', path, err);
  });
}

function makePlayBtn(key, label, color) {
  const btn = document.createElement('button');
  btn.className = 'play-btn';
  if (color) btn.style.setProperty('--tc-color', color);
  btn.innerHTML = `<i class="ti ti-player-play"></i> ${label || 'Play'}`;
  btn.addEventListener('click', () => {
    playAudio(key);
    btn.innerHTML = `<i class="ti ti-player-pause"></i> Playing…`;
    setTimeout(() => {
      btn.innerHTML = `<i class="ti ti-player-play"></i> ${label || 'Play'}`;
    }, 1500);
  });
  return btn;
}

/* ── Tone data ── */
const TONES = [
  {
    num: '1', hz: '妈', py: 'mā', en: 'mother',
    desc: 'High and flat — hold the note',
    color: '#185FA5', key: 'ma1',
    arc: 'M4,10 L52,10', cx: 52, cy: 10
  },
  {
    num: '2', hz: '麻', py: 'má', en: 'hemp',
    desc: 'Rising — like asking "huh?"',
    color: '#0F6E56', key: 'ma2',
    arc: 'M4,22 L52,6', cx: 52, cy: 6
  },
  {
    num: '3', hz: '马', py: 'mǎ', en: 'horse',
    desc: 'Dip then rise — the valley',
    color: '#993C1D', key: 'ma3',
    arc: 'M4,10 Q20,24 32,20 Q42,16 52,6', cx: 52, cy: 6
  },
  {
    num: '4', hz: '骂', py: 'mà', en: 'to scold',
    desc: 'Sharp fall — short and firm',
    color: '#993556', key: 'ma4',
    arc: 'M4,6 L52,22', cx: 52, cy: 22
  },
];

/* ── Build tone grid ── */
function buildToneGrid() {
  const grid = document.getElementById('tone-grid');
  TONES.forEach(t => {
    const card = document.createElement('div');
    card.className = 'tc';
    card.style.setProperty('--tc-color', t.color);
    card.innerHTML = `
      <div class="tn">Tone ${t.num}</div>
      <div class="hz">${t.hz}</div>
      <div class="py">${t.py}</div>
      <div class="en">${t.en}</div>
      <div class="tdesc">${t.desc}</div>
      <svg viewBox="0 0 56 28" width="56" height="28" fill="none">
        <path d="${t.arc}" stroke="${t.color}" stroke-width="2.5" stroke-linecap="round" fill="none"/>
        <circle cx="${t.cx}" cy="${t.cy}" r="3" fill="${t.color}"/>
      </svg>
    `;
    card.appendChild(makePlayBtn(t.key, `Play ${t.py}`, t.color));
    grid.appendChild(card);
  });
}

/* ── Build example row ── */
function buildExRow() {
  const row = document.getElementById('ex-row');
  TONES.forEach(t => {
    const card = document.createElement('div');
    card.className = 'ex-card';
    card.innerHTML = `
      <span class="ehz">${t.hz}</span>
      <div class="epy" style="color:${t.color}">${t.py}</div>
      <div class="een">${t.en}</div>
      <div class="eplay"><i class="ti ti-volume"></i> tap to play</div>
    `;
    card.addEventListener('click', () => playAudio(t.key));
    row.appendChild(card);
  });
}

/* ── Build repeat grid ── */
const repCounts = {};

function buildRepGrid() {
  const grid = document.getElementById('rep-grid');
  TONES.forEach((t, i) => {
    repCounts[i] = 0;
    const card = document.createElement('div');
    card.className = 'rep-card';
    card.innerHTML = `
      <div class="rep-hz">${t.hz}</div>
      <div class="rep-py">${t.py}</div>
    `;

    const playBtn = document.createElement('button');
    playBtn.className = 'rep-btn';
    playBtn.innerHTML = '<i class="ti ti-player-play"></i> Play';
    playBtn.addEventListener('click', () => playAudio(t.key));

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
    q: 'Which pinyin means "mother" (妈)?',
    opts: ['mā', 'má', 'mǎ', 'mà'],
    ans: 0
  },
  {
    q: 'How many main tones are there in Mandarin Chinese?',
    opts: ['Two', 'Three', 'Four', 'Five'],
    ans: 2
  },
  {
    q: 'Which tone is described as a rising tone — going up in pitch?',
    opts: ['First tone (mā)', 'Second tone (má)', 'Third tone (mǎ)', 'Fourth tone (mà)'],
    ans: 1
  },
  {
    q: 'Which tone is sharp and falling — starting high and dropping quickly?',
    opts: ['First tone (mā)', 'Second tone (má)', 'Third tone (mǎ)', 'Fourth tone (mà)'],
    ans: 3
  },
  {
    q: 'True or False: Tones in Mandarin do not change the meaning of a word.',
    opts: ['True', 'False'],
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

function nextQ() {
  qIdx++;
  loadQuestion();
}

function showScore() {
  document.getElementById('quiz-main').style.display = 'none';
  document.getElementById('score-area').style.display = 'block';
  document.getElementById('qpf').style.width = '100%';
  document.getElementById('sc-num').textContent = `${qScore} / ${QUESTIONS.length}`;
  const msgs = [
    'Review the tones above and try again — you\'ve got this!',
    'Keep going — a bit more practice and you\'ll nail it.',
    'Well done! You\'re picking up the tones nicely.',
    'Almost perfect — review the one you missed.',
    'Perfect score! You\'re ready for Lesson 2.',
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
const TOTAL_SECS = 10;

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
  const labels = ['Objectives','Intro','Lesson','Tones','Examples','Repeat','Mistakes','Quiz','Homework','Next'];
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
  buildToneGrid();
  buildExRow();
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
