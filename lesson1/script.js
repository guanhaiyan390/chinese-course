/* =========================================================================
   MANDARINPATH — LESSON TEMPLATE SCRIPT
   Generic, content-agnostic behavior shared by every lesson. Only the QUIZ
   array below is specific to this lesson — copy this file into any future
   lesson folder and just replace QUIZ (and the audio data-attributes in
   its HTML) to reuse everything else unchanged.
   ========================================================================= */

document.addEventListener('DOMContentLoaded', function () {
  initReadingProgress();
  initAudioButtons();
  initQuiz();
  initScrollReveal();
});

/* ---- Reading progress bar --------------------------------------------- */
function initReadingProgress() {
  var fill = document.getElementById('lesson-progress-fill');
  var label = document.getElementById('lesson-progress-label');
  if (!fill || !label) return;

  function update() {
    var scrollTop = window.scrollY;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var percent = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
    fill.style.width = percent + '%';
    label.textContent = percent + '%';
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

/* ---- Audio buttons ------------------------------------------------------
   Every audio button carries data-audio="" (empty for now). When a real
   file is added later, just fill in that attribute — no other code needs
   to change. Until then, clicking gives a quiet visual pulse instead of
   silently doing nothing. */
function initAudioButtons() {
  document.querySelectorAll('.audio-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var src = btn.getAttribute('data-audio');
      btn.classList.add('is-playing');
      setTimeout(function () { btn.classList.remove('is-playing'); }, 500);

      if (src) {
        new Audio(src).play().catch(function () {});
      } else {
        var label = btn.querySelector('.audio-label');
        if (label) {
          var original = label.textContent;
          label.textContent = 'Audio coming soon';
          setTimeout(function () { label.textContent = original; }, 1200);
        }
      }
    });
  });
}

/* ---- Quiz engine ----------------------------------------------------------
   Content for THIS lesson only — everything below QUIZ is generic. */
var QUIZ = [
  {
    question: 'Which tone does mā (mother) use?',
    options: ['First tone (¯)', 'Second tone (´)', 'Third tone (ˇ)', 'Fourth tone (`)'],
    correct: 0
  },
  {
    question: 'What does má mean?',
    options: ['Mother', 'Horse', 'Hemp', 'To scold'],
    correct: 2
  },
  {
    question: 'Changing the tone of a Chinese syllable...',
    options: [
      'Has no effect on meaning',
      'Only changes how formal it sounds',
      'Can completely change the word\'s meaning',
      'Only matters in writing, not speech'
    ],
    correct: 2
  },
  {
    question: 'Which word means "horse"?',
    options: ['mā', 'má', 'mǎ', 'mà'],
    correct: 2
  }
];

var quizState = { index: 0, score: 0, answered: false };

function initQuiz() {
  var root = document.getElementById('quiz-root');
  if (!root) return;
  renderQuestion(root);
}

function renderQuestion(root) {
  var q = QUIZ[quizState.index];
  quizState.answered = false;

  var optionsHtml = q.options.map(function (opt, i) {
    return '<button class="quiz-option" data-choice="' + i + '">' +
      '<span>' + escapeHtml(opt) + '</span>' +
      '<span class="mark"></span>' +
    '</button>';
  }).join('');

  root.innerHTML =
    '<p class="quiz-progress">Question ' + (quizState.index + 1) + ' of ' + QUIZ.length + '</p>' +
    '<p class="quiz-question">' + escapeHtml(q.question) + '</p>' +
    '<div class="quiz-options">' + optionsHtml + '</div>' +
    '<div class="quiz-footer">' +
      '<span class="quiz-feedback" id="quiz-feedback"></span>' +
      '<button class="btn btn-primary btn-sm" id="quiz-next" disabled>' +
        (quizState.index === QUIZ.length - 1 ? 'See results' : 'Next question') +
      '</button>' +
    '</div>';

  root.querySelectorAll('.quiz-option').forEach(function (btn) {
    btn.addEventListener('click', function () { handleAnswer(root, btn, q); });
  });

  var nextBtn = document.getElementById('quiz-next');
  nextBtn.addEventListener('click', function () {
    quizState.index++;
    if (quizState.index < QUIZ.length) {
      renderQuestion(root);
    } else {
      renderResult(root);
    }
  });
}

function handleAnswer(root, chosenBtn, question) {
  if (quizState.answered) return;
  quizState.answered = true;

  var choice = Number(chosenBtn.getAttribute('data-choice'));
  var isCorrect = choice === question.correct;
  if (isCorrect) quizState.score++;

  root.querySelectorAll('.quiz-option').forEach(function (btn, i) {
    btn.disabled = true;
    if (i === question.correct) {
      btn.classList.add('is-correct');
      btn.querySelector('.mark').textContent = '✓';
    } else if (btn === chosenBtn) {
      btn.classList.add('is-incorrect');
      btn.querySelector('.mark').textContent = '✕';
    }
  });

  var feedback = document.getElementById('quiz-feedback');
  if (feedback) feedback.textContent = isCorrect ? 'Correct!' : 'Not quite — the right answer is highlighted.';

  document.getElementById('quiz-next').disabled = false;
}

function renderResult(root) {
  var percent = Math.round((quizState.score / QUIZ.length) * 100);
  root.innerHTML =
    '<div class="quiz-result">' +
      '<p class="quiz-score">' + quizState.score + ' / ' + QUIZ.length + '</p>' +
      '<p class="quiz-score-label">' + percent + '% correct</p>' +
      '<button class="btn btn-outline btn-sm" id="quiz-retry">Try again</button>' +
    '</div>';

  document.getElementById('quiz-retry').addEventListener('click', function () {
    quizState = { index: 0, score: 0, answered: false };
    renderQuestion(root);
  });

  if (percent >= 70) {
    showCelebration(quizState.score, QUIZ.length);
  }
}

function showCelebration(score, total) {
  var overlay = document.createElement('div');
  overlay.className = 'celebration-overlay';
  overlay.innerHTML =
    '<div class="celebration-card">' +
      '<div class="celebration-emoji" aria-hidden="true">🎉</div>' +
      '<h3 class="section-title">Lesson complete!</h3>' +
      '<p class="section-subtitle" style="margin-left:auto;margin-right:auto;">You scored ' + score + ' out of ' + total + ' on the tones quiz. Great start.</p>' +
      '<button class="btn btn-primary" id="celebration-close">Continue</button>' +
    '</div>';
  document.body.appendChild(overlay);
  document.getElementById('celebration-close').addEventListener('click', function () {
    overlay.remove();
  });
}

function escapeHtml(str) {
  var div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ---- Scroll reveal --------------------------------------------------------- */
function initScrollReveal() {
  var targets = document.querySelectorAll('.tone-card, .lesson-card, .practice-card, .quiz-card, .next-lesson-card');
  targets.forEach(function (el) { el.classList.add('reveal'); });
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  targets.forEach(function (el) { observer.observe(el); });
}
