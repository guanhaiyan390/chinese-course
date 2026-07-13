/* ============================================================
   Mandarin Chinese Course — Lesson 2
   script.js
   ============================================================

   HOW TO ADD YOUR OWN RECORDINGS
   --------------------------------
   1. Record each word as an MP3 file.
   2. Name the files exactly as listed in AUDIO_FILES below.
   3. Place them inside the  audio/  folder next to this file.
   4. The buttons will automatically play your recordings.

   RECORDING LIST FOR LESSON 2 (11 files)
   ----------------------------------------
   -- Intro combo examples --
   audio/ma.mp3     →  妈  mā    (mother)
   audio/hao.mp3    →  好  hǎo   (good)
   audio/ni.mp3     →  你  nǐ    (you)

   -- Initials section --
   audio/ma.mp3     →  妈  mā    (initial: m)   ← same file as above
   audio/ni.mp3     →  你  nǐ    (initial: n)   ← same file as above
   audio/hao.mp3    →  好  hǎo   (initial: h)   ← same file as above
   audio/ba.mp3     →  爸  bà    (initial: b, father)
   audio/da.mp3     →  大  dà    (initial: d, big)
   audio/la.mp3     →  啦  la    (initial: l)
   audio/ge.mp3     →  哥  gē    (initial: g, older brother)
   audio/ta.mp3     →  他  tā    (initial: t, he)

   -- Finals section --
   audio/a.mp3      →  啊  a     (final: a)
   audio/o.mp3      →  哦  o     (final: o)
   audio/ne.mp3     →  呢  ne    (final: e)
   audio/ni.mp3     →  你  nǐ    (final: i)     ← same file as above
   audio/ku.mp3     →  哭  kū    (final: u, cry)
   audio/ai.mp3     →  爱  ài    (final: ai, love)
   audio/hao.mp3    →  好  hǎo   (final: ao)    ← same file as above
   audio/bang.mp3   →  帮  bāng  (final: ang, help)

   -- Combine & practice & repeat --
   audio/ma.mp3     →  妈  (m+a)
   audio/hao.mp3    →  好  (h+ao)
   audio/ni.mp3     →  你  (n+i)
   audio/da.mp3     →  大  (d+a)

   TOTAL UNIQUE FILES NEEDED: 11
   ma.mp3 / hao.mp3 / ni.mp3 / ba.mp3 / da.mp3
   la.mp3 / ge.mp3 / ta.mp3 / a.mp3 / o.mp3
   ne.mp3 / ku.mp3 / ai.mp3 / bang.mp3
   ============================================================ */

const AUDIO_FILES = {
  // full words
  ma:   'audio/ma.mp3',
  hao:  'audio/hao.mp3',
  ni:   'audio/ni.mp3',
  ba:   'audio/ba.mp3',
  da:   'audio/da.mp3',
  la:   'audio/la.mp3',
  ge:   'audio/ge.mp3',
  ta:   'audio/ta.mp3',
  // finals
  a:    'audio/a.mp3',
  o:    'audio/o.mp3',
  ne:   'audio/ne.mp3',
  ku:   'audio/ku.mp3',
  ai:   'audio/ai.mp3',
  bang: 'audio/bang.mp3',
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

function makePlayBtn(key, label) {
  const btn = document.createElement('button');
  btn.className = 'play-btn';
  btn.innerHTML = `<i class="ti ti-player-play"></i> ${label || 'Play'}`;
  btn.addEventListener('click', () => {
    playAudio(key);
    btn.innerHTML = `<i class="ti ti-player-pause"></i> Playing…`;
    setTimeout(() => { btn.innerHTML = `<i class="ti ti-player-play"></i> ${label || 'Play'}`; }, 1500);
  });
  return btn;
}

/* ── Data ── */

const INTRO_COMBOS = [
  { init: 'm', fin: 'a',  res: 'ma',  hz: '妈', en: 'mother', key: 'ma'  },
  { init: 'h', fin: 'ao', res: 'hao', hz: '好', en: 'good',   key: 'hao' },
  { init: 'n', fin: 'i',  res: 'ni',  hz: '你', en: 'you',    key: 'ni'  },
];

const INITIALS_PILLS = [
  { letter: 'm', hz: '妈', key: 'ma'  },
  { letter: 'n', hz: '你', key: 'ni'  },
  { letter: 'h', hz: '好', key: 'hao' },
  { letter: 'b', hz: '爸', key: 'ba'  },
  { letter: 'd', hz: '大', key: 'da'  },
  { letter: 'l', hz: '啦', key: 'la'  },
  { letter: 'g', hz: '哥', key: 'ge'  },
  { letter: 't', hz: '他', key: 'ta'  },
];

const INITIALS_WORDS = [
  { hz: '妈', py: 'mā',  init: 'm', en: 'mother', key: 'ma'  },
  { hz: '你', py: 'nǐ',  init: 'n', en: 'you',    key: 'ni'  },
  { hz: '好', py: 'hǎo', init: 'h', en: 'good',   key: 'hao' },
];

const FINALS_PILLS = [
  { fin: 'a',   hz: '啊', key: 'a'    },
  { fin: 'o',   hz: '哦', key: 'o'    },
  { fin: 'e',   hz: '呢', key: 'ne'   },
  { fin: 'i',   hz: '你', key: 'ni'   },
  { fin: 'u',   hz: '哭', key: 'ku'   },
  { fin: 'ai',  hz: '爱', key: 'ai'   },
  { fin: 'ao',  hz: '好', key: 'hao'  },
  { fin: 'ang', hz: '帮', key: 'bang' },
];

const FINALS_WORDS = [
  { py: 'ma',  fin: 'a',  hz: '妈', en: 'mother', key: 'ma'  },
  { py: 'hao', fin: 'ao', hz: '好', en: 'good',   key: 'hao' },
  { py: 'ni',  fin: 'i',  hz: '你', en: 'you',    key: 'ni'  },
];

const COMBOS = [
  { init: 'm', fin: 'a',  res: 'ma',  hz: '妈', en: 'mother', key: 'ma'  },
  { init: 'h', fin: 'ao', res: 'hao', hz: '好', en: 'good',   key: 'hao' },
  { init: 'n', fin: 'i',  res: 'ni',  hz: '你', en: 'you',    key: 'ni'  },
  { init: 'd', fin: 'a',  res: 'da',  hz: '大', en: 'big',    key: 'da'  },
];

const REPEAT_WORDS = [
  { py: 'mā',  hz: '妈', en: 'mother', key: 'ma'  },
  { py: 'nǐ',  hz: '你', en: 'you',    key: 'ni'  },
  { py: 'hǎo', hz: '好', en: 'good',   key: 'hao' },
  { py: 'dà',  hz: '大', en: 'big',    key: 'da'  },
];

/* ── Build: intro combos ── */
function buildIntroCombos() {
  const container = document.getElementById('intro-combos');
  INTRO_COMBOS.forEach(c => {
    const row = document.createElement('div');
    row.className = 'combo-row';
    row.innerHTML = `
      <span class="cb-init">${c.init}</span>
      <span class="cb-sym">+</span>
      <span class="cb-fin">${c.fin}</span>
      <span class="cb-sym">=</span>
      <span class="cb-res">${c.res}</span>
      <span class="cb-hz">${c.hz} · ${c.en}</span>
    `;
    const btn = makePlayBtn(c.key, '');
    btn.style.marginLeft = '6px';
    row.appendChild(btn);
    container.appendChild(row);
  });
}

/* ── Build: initials pills + table ── */
function buildInitials() {
  const pillGroup = document.getElementById('init-pills');
  INITIALS_PILLS.forEach(x => {
    const p = document.createElement('button');
    p.className = 'pill pill-i';
    p.innerHTML = `${x.letter} <span class="pill-hz">${x.hz}</span>`;
    p.title = `Tap to hear "${x.letter}"`;
    p.addEventListener('click', () => playAudio(x.key));
    pillGroup.appendChild(p);
  });

  const tbody = document.getElementById('init-table');
  INITIALS_WORDS.forEach(w => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><span class="hz-big">${w.hz}</span></td>
      <td>${w.py}</td>
      <td><span class="badge-i">${w.init}</span></td>
      <td>${w.en}</td>
      <td></td>
    `;
    tr.querySelector('td:last-child').appendChild(makePlayBtn(w.key, ''));
    tbody.appendChild(tr);
  });
}

/* ── Build: finals pills + table ── */
function buildFinals() {
  const pillGroup = document.getElementById('final-pills');
  FINALS_PILLS.forEach(x => {
    const p = document.createElement('button');
    p.className = 'pill pill-f';
    p.innerHTML = `${x.fin} <span class="pill-hz">${x.hz}</span>`;
    p.title = `Tap to hear "${x.fin}"`;
    p.addEventListener('click', () => playAudio(x.key));
    pillGroup.appendChild(p);
  });

  const tbody = document.getElementById('final-table');
  FINALS_WORDS.forEach(w => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${w.py}</td>
      <td><span class="badge-f">${w.fin}</span></td>
      <td>${w.en}</td>
      <td></td>
    `;
    tr.querySelector('td:last-child').appendChild(makePlayBtn(w.key, ''));
    tbody.appendChild(tr);
  });
}

/* ── Build: combine grid ── */
function buildCombineGrid() {
  const grid = document.getElementById('combine-grid');
  COMBOS.forEach(c => {
    const card = document.createElement('div');
    card.className = 'comb-card';
    card.innerHTML = `
      <div class="comb-eq">
        <span class="cb-init">${c.init}</span>
        <span class="cb-sym">+</span>
        <span class="cb-fin">${c.fin}</span>
        <span class="cb-sym">=</span>
        <span class="cb-res">${c.res}</span>
      </div>
      <div class="comb-result">${c.hz}</div>
      <div class="comb-hint">${c.en} — tap to hear</div>
    `;
    card.addEventListener('click', () => playAudio(c.key));
    grid.appendChild(card);
  });
}

/* ── Build: practice ── */
function buildPractice() {
  const area = document.getElementById('prac-area');
  COMBOS.forEach(c => {
    const item = document.createElement('div');
    item.className = 'prac-item';

    const q = document.createElement('div');
    q.className = 'prac-q';
    q.innerHTML = `
      <span class="pb" style="background:var(--init-bg);color:var(--init-text)">${c.init}</span>
      <span style="color:var(--text-ter)">+</span>
      <span class="pb" style="background:var(--fin-bg);color:var(--fin-text)">${c.fin}</span>
      <span style="color:var(--text-ter);margin-left:4px">= ?</span>
    `;

    const revealSection = document.createElement('div');
    revealSection.className = 'prac-reveal';
    revealSection.innerHTML = `
      <div class="prac-reveal-inner">
        <span class="cb-res">${c.res}</span>
        <span style="font-size:1.4rem;margin-left:4px">${c.hz}</span>
        <span style="font-size:13px;color:var(--text-sec);margin-left:4px">${c.en}</span>
      </div>
    `;
    revealSection.appendChild(makePlayBtn(c.key, 'Hear it'));

    const revealBtn = document.createElement('button');
    revealBtn.className = 'reveal-btn';
    revealBtn.textContent = 'Reveal answer';
    revealBtn.addEventListener('click', () => {
      revealSection.style.display = 'block';
      revealBtn.style.display = 'none';
      playAudio(c.key);
    });

    item.appendChild(q);
    item.appendChild(revealBtn);
    item.appendChild(revealSection);
    area.appendChild(item);
  });
}

/* ── Build: repeat grid ── */
const repCounts = {};

function buildRepeatGrid() {
  const grid = document.getElementById('rep-grid');
  REPEAT_WORDS.forEach((w, i) => {
    repCounts[i] = 0;
    const card = document.createElement('div');
    card.className = 'rep-card';
    card.innerHTML = `<div class="rep-hz">${w.hz}</div><div class="rep-py">${w.py}</div>`;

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
      if (repCounts[i] >= 3) { count.classList.add('rep-done'); count.textContent = 'Done!'; }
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
    q: 'What is an initial (声母) in Pinyin?',
    opts: ['The vowel sound at the end of a syllable', 'The consonant sound at the beginning of a syllable', 'The tone mark above a vowel', 'A silent letter'],
    ans: 1
  },
  {
    q: 'Which of these is a final (韵母)?',
    opts: ['m', 'n', 'ao', 'h'],
    ans: 2
  },
  {
    q: 'What does "m + a" combine to make?',
    opts: ['am', 'ma', 'mao', 'na'],
    ans: 1
  },
  {
    q: 'Which statement is correct?',
    opts: [
      'Every syllable must have an initial',
      'Some syllables have no initial — finals can stand alone',
      'Finals always come before initials',
      'Initials and finals are the same thing'
    ],
    ans: 1
  },
  {
    q: 'True or False: Pinyin letters are pronounced exactly the same way as in English.',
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
  if (qIdx < QUESTIONS.length - 1) document.getElementById('qnext').style.display = 'inline-flex';
  else setTimeout(showScore, 800);
  updateProgress();
}

function nextQ() { qIdx++; loadQuestion(); }

function showScore() {
  document.getElementById('quiz-main').style.display = 'none';
  document.getElementById('score-area').style.display = 'block';
  document.getElementById('qpf').style.width = '100%';
  document.getElementById('sc-num').textContent = `${qScore} / ${QUESTIONS.length}`;
  const msgs = [
    'Review the lesson above and try again!',
    'Keep going — you\'re getting there.',
    'Good effort! Review the ones you missed.',
    'Well done! Almost perfect.',
    'Perfect score! Ready for Lesson 3.',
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
const TOTAL_SECS = 11;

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
  const labels = ['Objectives','Intro','Initials','Finals','Combine','Practice','Repeat','Mistakes','Quiz','Homework','Next'];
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
  buildIntroCombos();
  buildInitials();
  buildFinals();
  buildCombineGrid();
  buildPractice();
  buildRepeatGrid();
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
