/* ==========================================================================
   Driving licence learning test engine
   Draws random questions, runs the timed test, scores it and renders an answer review.
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------ config */

  const TEST_SIZE = 30;
  const QUESTION_SECONDS = 30;
  const TEST_SECONDS = TEST_SIZE * QUESTION_SECONDS;
  const BEST_KEY = 'quizcraft.best.v2';
  const PREVIOUS_BEST_KEY = 'quizcraft.best.v1';
  const PREVIOUS_TEST_SIZE = 40;
  const LETTERS = ['A', 'B', 'C', 'D'];
  const RING_CIRCUMFERENCE = 2 * Math.PI * 86; // r = 86 in the SVG
  const MALAYALAM_BY_ID = typeof MALAYALAM_QUESTIONS !== 'undefined' && Array.isArray(MALAYALAM_QUESTIONS)
    ? new Map(MALAYALAM_QUESTIONS.map(function (question) { return [question.id, question]; }))
    : new Map();

  /* ------------------------------------------------------------ helpers */

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffle(list) {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function formatClock(totalSeconds) {
    const safe = Math.max(0, Math.floor(totalSeconds));
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  }

  /* ------------------------------------------------------------ state */

  const state = {
    questions: [],
    answers: [],
    index: 0,
    remaining: QUESTION_SECONDS,
    timerId: null,
    testStartedAt: null,
    questionStartedAt: null,
    language: 'en',
    processed: [],
    correctCount: 0,
    mistakeCount: 0,
    submitted: false,
    result: null,
    best: 0
  };

  const els = {};
  let questionImageRequest = 0;

  function renderQuestionImage(imagePath, questionId) {
    const image = els.questionImage;
    const requestId = ++questionImageRequest;

    image.hidden = true;
    image.removeAttribute('src');
    image.alt = '';
    image.onload = null;
    image.onerror = null;

    if (typeof imagePath !== 'string' || imagePath.trim() === '') return;

    image.alt = 'Question image';
    image.onload = function () {
      if (requestId === questionImageRequest && image.naturalWidth > 0) {
        image.hidden = false;
      }
    };
    image.onerror = function () {
      if (requestId !== questionImageRequest) return;
      image.removeAttribute('src');
      image.alt = '';
      image.hidden = true;
      console.error('Unable to load image for question ' + questionId + ': ' + imagePath);
    };
    image.src = imagePath;
  }

  /* ------------------------------------------------------------ storage */

  function loadBest() {
    try {
      const raw = window.localStorage.getItem(BEST_KEY);
      const previousRaw = raw === null ? window.localStorage.getItem(PREVIOUS_BEST_KEY) : null;
      const previousBest = previousRaw === null ? 0 : parseInt(previousRaw, 10);
      const parsed = raw === null
        ? Math.round(Math.min(PREVIOUS_TEST_SIZE, Math.max(0, previousBest)) * TEST_SIZE / PREVIOUS_TEST_SIZE)
        : parseInt(raw, 10);
      state.best = Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, TEST_SIZE) : 0;
      if (raw === null && previousRaw !== null) {
        try {
          window.localStorage.setItem(BEST_KEY, String(state.best));
        } catch (err) {
          /* best score stays in-memory only */
        }
      }
    } catch (err) {
      state.best = 0;
    }
  }

  function saveBest(correct) {
    if (correct <= state.best) return;
    state.best = correct;
    try {
      window.localStorage.setItem(BEST_KEY, String(correct));
    } catch (err) {
      /* private mode / storage blocked — best score stays in-memory only */
    }
  }

  function renderBest() {
    if (!els.bestBox) return;
    if (state.best > 0) {
      els.bestBox.hidden = false;
      els.bestValue.textContent = String(state.best);
    } else {
      els.bestBox.hidden = true;
    }
  }

  /* ------------------------------------------------------------ screens */

  function showScreen(id) {
    $$('.screen').forEach(function (screen) {
      screen.classList.toggle('is-active', screen.id === id);
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  /* ------------------------------------------------------------ modal */

  let modalHandler = null;
  let infoModalOpener = null;

  function openModal(options) {
    els.modalTitle.textContent = options.title;
    els.modalText.textContent = options.text;
    els.modalConfirm.textContent = options.confirmLabel || 'Confirm';
    els.modalCancel.textContent = options.cancelLabel || 'Cancel';
    modalHandler = options.onConfirm || null;
    els.modal.hidden = false;
    document.body.classList.add('modal-open');
    els.modalConfirm.focus();
  }

  function closeModal() {
    els.modal.hidden = true;
    document.body.classList.remove('modal-open');
    modalHandler = null;
  }

  function openInfoModal(type) {
    const isNotice = type === 'notice';
    els.infoTitle.textContent = isNotice ? 'അറിയിപ്പ്' : 'Help';
    els.noticeContent.hidden = !isNotice;
    els.helpContent.hidden = isNotice;
    infoModalOpener = document.activeElement;
    els.infoModal.hidden = false;
    document.body.classList.add('modal-open');
    els.infoClose.focus();
  }

  function closeInfoModal() {
    els.infoModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (infoModalOpener && infoModalOpener.isConnected) infoModalOpener.focus();
    infoModalOpener = null;
  }

  function showLanguageSelection() {
    stopTimer();
    state.questions = [];
    state.answers = [];
    state.processed = [];
    state.correctCount = 0;
    state.mistakeCount = 0;
    state.index = 0;
    state.testStartedAt = null;
    state.submitted = false;
    state.result = null;
    closeModal();
    showScreen('screen-language');
  }

  function showStartNotice(language) {
    const isMalayalam = language === 'ml';
    openModal({
      title: isMalayalam ? 'മലയാളം ക്വിസ് ആരംഭിക്കുന്നു' : 'Quiz starting now',
      text: isMalayalam
        ? 'ഈ വെബ്സൈറ്റിലെ എല്ലാ ചോദ്യങ്ങളും സർക്കാർ നൽകിയിട്ടുള്ളവയാണ്. ലേണേഴ്സ് ടെസ്റ്റിൽ ചോദിക്കുന്ന ചോദ്യങ്ങളും ഓപ്ഷനുകളുമാണ് ഇവിടെ നൽകിയിരിക്കുന്നത്.'
        : 'All questions on this website are those provided by the Government. The questions and options given here are the ones asked in the Learner's Test.',
      confirmLabel: isMalayalam ? 'ക്വിസ് ആരംഭിക്കുക' : 'Start quiz',
      cancelLabel: isMalayalam ? 'പിന്നോട്ട്' : 'Go back',
      onConfirm: function () { startTest(language); }
    });
  }

  function getLocalizedQuestion(question) {
    if (state.language === 'ml') {
      const translated = MALAYALAM_BY_ID.get(question.id);
      if (!translated) {
        throw new Error('Malayalam question is missing for ID ' + question.id);
      }
      return translated;
    }
    return question;
  }

  function allQuestionsHandled() {
    return state.processed.every(function (processed) { return processed; });
  }

  function hasCompleteMalayalamBank() {
    return MALAYALAM_BY_ID.size === QUIZ_QUESTIONS.length && QUIZ_QUESTIONS.every(function (question) {
      const translated = MALAYALAM_BY_ID.get(question.id);
      return translated &&
        typeof translated.question === 'string' &&
        Array.isArray(translated.options) &&
        translated.options.length > 0 &&
        Number.isInteger(translated.answer) &&
        translated.answer >= 0 &&
        translated.answer < translated.options.length;
    });
  }

  function goHome() {
    if (!state.submitted && state.questions.length && answeredCount() > 0) {
      openModal({
        title: 'Leave the test?',
        text: 'Your current answers will be discarded and this attempt will not be scored.',
        confirmLabel: 'Leave test',
        cancelLabel: 'Keep going',
        onConfirm: function () {
          stopTimer();
          state.questions = [];
          state.answers = [];
          state.submitted = false;
          showScreen('screen-home');
        }
      });
      return;
    }
    stopTimer();
    state.questions = [];
    state.answers = [];
    state.submitted = false;
    showScreen('screen-home');
  }

  /* ------------------------------------------------------------ question bank browser */

  function renderBank() {
    if (els.bankLanguageButton) {
      const isMalayalam = state.language === 'ml';
      els.bankLanguageButton.textContent = isMalayalam ? 'English' : 'മലയാളം';
      els.bankLanguageButton.setAttribute('aria-pressed', String(isMalayalam));
    }

    els.bankList.innerHTML = QUIZ_QUESTIONS.map(function (sourceQuestion) {
      const q = getLocalizedQuestion(sourceQuestion);
      const correctText = q.options[q.answer];
      const isMalayalam = state.language === 'ml';
      const answerLabel = isMalayalam ? 'ഉത്തരം' : 'Answer';
      const correctLabel = isMalayalam ? 'ശരി' : 'Correct';
      const optionsLabel = isMalayalam ? 'ഓപ്ഷനുകൾ' : 'Options';
      const imagePath = sourceQuestion.image || q.image;
      const imageHtml = imagePath
        ? '<img class="bank-question-image" src="' + escapeHtml(imagePath) + '" alt="Question image" loading="lazy" onerror="this.hidden=true">'
        : '';
      return (
        '<article class="review-item is-correct">' +
          '<div class="review-top">' +
            '<span class="tag correct">' + answerLabel + ' ' + LETTERS[q.answer] + '</span>' +
          '</div>' +
          '<p class="review-q">' + escapeHtml(q.question) + '</p>' +
          imageHtml +
          '<dl class="review-answers">' +
            '<div><dt>' + correctLabel + '</dt><dd class="good">' + escapeHtml(correctText) + '</dd></div>' +
            '<div><dt>' + optionsLabel + '</dt><dd>' + q.options.map(escapeHtml).join(' &middot; ') + '</dd></div>' +
          '</dl>' +
        '</article>'
      );
    }).join('');
  }

  function updateBankLanguage(language) {
    state.language = language;
    document.documentElement.lang = language === 'ml' ? 'ml' : 'en';
    if (els.bankLanguageButton) {
      const isMalayalam = language === 'ml';
      els.bankLanguageButton.textContent = isMalayalam ? 'English' : 'മലയാളം';
      els.bankLanguageButton.setAttribute('aria-pressed', String(isMalayalam));
    }
    renderBank();
  }

  function openBank() {
    if (!state.submitted && state.questions.length && answeredCount() > 0) {
      openModal({
        title: 'Leave the test?',
        text: 'Your current answers will be discarded and this attempt will not be scored.',
        confirmLabel: 'Leave test',
        cancelLabel: 'Keep going',
        onConfirm: function () {
          stopTimer();
          state.questions = [];
          state.answers = [];
          state.submitted = false;
          showScreen('screen-bank');
          renderBank();
        }
      });
      return;
    }
    showScreen('screen-bank');
    renderBank();
  }

  /* ------------------------------------------------------------ test flow */

  function answeredCount() {
    return state.answers.filter(function (a) { return a !== null && a !== undefined; }).length;
  }

  function startTest(language) {
    state.language = language;
    document.documentElement.lang = language === 'ml' ? 'ml' : 'en';
    state.questions = shuffle(QUIZ_QUESTIONS).slice(0, TEST_SIZE);
    state.answers = new Array(state.questions.length).fill(null);
    state.processed = new Array(state.questions.length).fill(false);
    state.correctCount = 0;
    state.mistakeCount = 0;
    state.index = 0;
    state.remaining = QUESTION_SECONDS;
    state.testStartedAt = Date.now();
    state.questionStartedAt = null;
    state.submitted = false;
    state.result = null;

    closeModal();
    els.modal.hidden = true;
    document.body.classList.remove('modal-open');

    renderQuestion();
    updateProgress();
    updateTimerDisplay();
    startTimer();
    showScreen('screen-quiz');
    els.timer.classList.remove('is-low');
  }

  function startTimer() {
    stopTimer();
    state.questionStartedAt = Date.now();
    state.remaining = QUESTION_SECONDS;
    updateTimerDisplay();

    state.timerId = window.setInterval(function () {
      const now = Date.now();
      const testElapsed = now - state.testStartedAt;
      if (testElapsed >= TEST_SECONDS * 1000) {
        state.remaining = 0;
        updateTimerDisplay();
        if (state.answers[state.index] === null && !state.processed[state.index]) {
          gradeQuestion(state.index);
        }
        finishTest(true, allQuestionsHandled());
        return;
      }

      const questionElapsed = Math.floor((now - state.questionStartedAt) / 1000);
      state.remaining = Math.max(0, QUESTION_SECONDS - questionElapsed);
      updateTimerDisplay();

      if (state.remaining <= 0) {
        if (state.answers[state.index] === null) {
          stopTimer();
          if (gradeQuestion(state.index)) {
            finishTest(true, false);
            return;
          }
          advanceQuestion(true);
        }
      }
    }, 250);
  }

  function stopTimer() {
    if (state.timerId !== null) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateTimerDisplay() {
    els.timerText.textContent = formatClock(state.remaining);
    els.timer.classList.toggle('is-low', state.remaining <= 10);
  }

  function renderQuestion() {
    const sourceQuestion = state.questions[state.index];
    if (!sourceQuestion) return;
    const q = getLocalizedQuestion(sourceQuestion);

    const chosen = state.answers[state.index];

    els.qCurrent.textContent = String(state.index + 1);
    els.qTotal.textContent = String(state.questions.length);
    els.questionText.textContent = q.question;
    renderQuestionImage(sourceQuestion.image || q.image, sourceQuestion.id);

    els.options.innerHTML = q.options.map(function (opt, i) {
      const selected = chosen === i;
      return (
        '<button type="button" class="option' + (selected ? ' is-selected' : '') + '"' +
          ' role="radio" aria-checked="' + (selected ? 'true' : 'false') + '"' +
          ' data-option="' + i + '">' +
          '<span class="opt-key" aria-hidden="true">' + LETTERS[i] + '</span>' +
          '<span class="opt-text">' + escapeHtml(opt) + '</span>' +
        '</button>'
      );
    }).join('');

    els.nextBtn.textContent = state.index === state.questions.length - 1 ? 'Review & submit' : 'Next';
    if (state.index === state.questions.length - 1) {
      els.nextBtn.innerHTML = 'Review &amp; submit';
    } else {
      els.nextBtn.innerHTML = 'Next <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path></svg>';
    }

    updateProgress();
    updateLiveScore();
  }

  function updateLiveScore() {
    els.liveCorrectCount.textContent = String(state.correctCount);
    els.liveWrongCount.textContent = String(state.mistakeCount);
  }

  function selectOption(i) {
    if (state.submitted || state.processed[state.index]) return;
    state.answers[state.index] = i;
    renderQuestion();
  }

  function gradeQuestion(index) {
    if (state.processed[index]) return false;
    state.processed[index] = true;

    const answer = state.answers[index];
    if (answer !== null && answer === getLocalizedQuestion(state.questions[index]).answer) {
      state.correctCount += 1;
    } else {
      state.mistakeCount += 1;
    }

    updateLiveScore();
    return state.mistakeCount >= 3;
  }

  function advanceQuestion(autoAdvance) {
    if (state.index === state.questions.length - 1) {
      finishTest(!!autoAdvance, allQuestionsHandled());
      return;
    }

    state.index += 1;
    renderQuestion();
    startTimer();
  }

  function nextQuestion() {
    if (state.submitted) return;
    if (gradeQuestion(state.index)) {
      finishTest(false, false);
      return;
    }
    if (state.index === state.questions.length - 1) {
      finishTest(false, true);
      return;
    }
    advanceQuestion(false);
  }

  function updateProgress() {
    const total = state.questions.length || TEST_SIZE;
    const answered = answeredCount();
    const percent = Math.round((answered / total) * 100);

    els.answeredCount.textContent = String(answered);
    els.progressFill.style.width = percent + '%';
    els.questionCount.innerHTML = 'Answered <strong>' + answered + '</strong> of ' + total;
  }

  /* ------------------------------------------------------------ submit + results */

  function finishTest(auto, completed) {
    if (state.submitted) return;
    if (completed) {
      for (let i = 0; i < state.questions.length; i += 1) {
        if (!state.processed[i] && gradeQuestion(i)) break;
      }
    }
    stopTimer();
    state.submitted = true;

    const details = state.questions.map(function (q, i) {
      const given = state.processed[i] ? state.answers[i] : null;
      let status = 'blank';
      if (given !== null) {
        status = given === getLocalizedQuestion(q).answer ? 'correct' : 'wrong';
      }
      return { question: q, given: given, status: status };
    });

    const correct = details.filter(function (d) { return d.status === 'correct'; }).length;
    const wrong = details.filter(function (d) { return d.status === 'wrong'; }).length;
    const blank = details.filter(function (d) { return d.status === 'blank'; }).length;

    state.result = {
      details: details,
      correct: correct,
      wrong: wrong,
      blank: blank,
      total: details.length,
      timeUsed: Math.min(TEST_SECONDS, Math.floor((Date.now() - state.testStartedAt) / 1000)),
      autoSubmitted: !!auto,
      completed: allQuestionsHandled(),
      passed: allQuestionsHandled() && state.mistakeCount < 3,
      mistakes: state.mistakeCount
    };

    saveBest(correct);
    renderBest();
    renderResults();
    showScreen('screen-result');
  }

  function gradeFor(percent) {
    if (percent >= 90) return { label: 'Outstanding — near perfect', ring: 'var(--accent)' };
    if (percent >= 75) return { label: 'Excellent work', ring: 'var(--accent)' };
    if (percent >= 60) return { label: 'Good — a solid pass', ring: 'var(--violet)' };
    if (percent >= 40) return { label: 'Getting there — keep practising', ring: 'var(--amber)' };
    return { label: 'Keep practising', ring: 'var(--danger)' };
  }

  function renderResults() {
    const r = state.result;
    if (!r) return;

    const percent = Math.round((r.correct / r.total) * 100);
    const answered = r.correct + r.wrong;
    const accuracy = answered ? Math.round((r.correct / answered) * 100) : 0;
    const grade = gradeFor(percent);

    els.scorePercent.textContent = percent + '%';
    els.scoreFraction.textContent = r.correct + ' / ' + r.total;
    els.tileCorrect.textContent = String(r.correct);
    els.tileWrong.textContent = String(r.wrong);
    els.tileSkip.textContent = String(r.blank);
    els.resultTime.textContent = formatClock(r.timeUsed);
    els.resultAccuracy.textContent = accuracy + '%';
    els.scoreGrade.textContent = grade.label;
    els.scoreGrade.style.color = grade.ring;

    els.resultTitle.textContent = r.passed ? 'PASSED' : 'FAILED';
    els.resultVerdictPill.classList.toggle('is-failed', !r.passed);
    els.resultVerdictPill.innerHTML = '<span class="dot" aria-hidden="true"></span>' + (r.passed ? 'PASSED' : 'FAILED');
    els.resultSummary.textContent = r.passed
      ? 'You completed all ' + r.total + ' questions with ' + r.mistakes + ' mistakes.'
      : r.mistakes >= 3
        ? 'You reached 3 mistakes. The test ended.'
        : r.autoSubmitted
          ? 'The test time limit ended before all questions were completed.'
          : 'The test ended before all questions were completed.';

    // score ring
    const offset = RING_CIRCUMFERENCE * (1 - r.correct / r.total);
    els.ringFg.style.stroke = grade.ring;
    els.ringFg.style.strokeDasharray = String(RING_CIRCUMFERENCE);
    els.ringFg.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
    window.requestAnimationFrame(function () {
      els.ringFg.style.strokeDashoffset = String(offset);
    });

  }

  /* ------------------------------------------------------------ review */

  let reviewFilter = 'all';

  function renderReview() {
    const r = state.result;
    if (!r) return;

    const items = r.details.filter(function (d) {
      if (reviewFilter === 'all') return true;
      return d.status === reviewFilter;
    });

    els.reviewSummary.textContent = items.length === 0
      ? 'Nothing to show for this filter.'
      : items.length + ' question' + (items.length === 1 ? '' : 's') +
        ' · ' + r.correct + ' correct, ' + r.wrong + ' wrong, ' + r.blank + ' unanswered';

    if (items.length === 0) {
      els.reviewList.innerHTML = '<p class="muted">No questions match this filter — great sign!</p>';
      return;
    }

    els.reviewList.innerHTML = items.map(function (d) {
      const sourceQuestion = d.question;
      const q = getLocalizedQuestion(sourceQuestion);
      const position = state.questions.indexOf(sourceQuestion) + 1;
      const statusLabel = d.status === 'correct' ? 'Correct' : d.status === 'wrong' ? 'Wrong' : 'Unanswered';
      const givenText = d.given === null ? 'Not answered' : LETTERS[d.given] + '. ' + q.options[d.given];
      const correctText = LETTERS[q.answer] + '. ' + q.options[q.answer];

      return (
        '<article class="review-item is-' + d.status + '">' +
          '<div class="review-top">' +
            '<span class="review-index">Question ' + position + '</span>' +
            '<span class="tag ' + d.status + '">' + statusLabel + '</span>' +
          '</div>' +
          '<p class="review-q">' + escapeHtml(q.question) + '</p>' +
          '<dl class="review-answers">' +
            '<div><dt>Your answer</dt><dd class="' + (d.status === 'correct' ? 'good' : 'bad') + '">' + escapeHtml(givenText) + '</dd></div>' +
            '<div><dt>Correct</dt><dd class="good">' + escapeHtml(correctText) + '</dd></div>' +
          '</dl>' +
        '</article>'
      );
    }).join('');
  }

  /* ------------------------------------------------------------ wiring */

  function cacheElements() {
    els.languageMalayalamButton = $('#language-ml-btn');
    els.languageError = $('#language-error');
    els.bestBox = $('#best-score-box');
    els.bestValue = $('#best-score-value');

    els.qCurrent = $('#q-current');
    els.qTotal = $('#q-total');
    els.questionText = $('#question-text');
    els.questionImage = $('#question-image');
    els.questionImage.addEventListener('error', function () {
      els.questionImage.alt = 'Question image could not be loaded: ' + els.questionImage.getAttribute('src');
    });
    els.questionCount = $('#question-count');
    els.answeredCount = $('#answered-count');
    els.options = $('#options');
    els.progressFill = $('#progress-fill');
    els.timer = $('#timer');
    els.timerText = $('#timer-text');
    els.nextBtn = $('#next-btn');
    els.liveCorrectCount = $('#live-correct-count');
    els.liveWrongCount = $('#live-wrong-count');

    els.resultTitle = $('#result-title');
    els.scorePercent = $('#score-percent');
    els.scoreFraction = $('#score-fraction');
    els.tileCorrect = $('#tile-correct');
    els.tileWrong = $('#tile-wrong');
    els.tileSkip = $('#tile-skip');
    els.resultTime = $('#result-time');
    els.resultAccuracy = $('#result-accuracy');
    els.scoreGrade = $('#score-grade');
    els.resultSummary = $('#result-summary');
    els.resultVerdictPill = $('#result-verdict-pill');
    els.ringFg = $('#ring-fg');

    els.reviewList = $('#review-list');
    els.reviewSummary = $('#review-summary');

    els.bankList = $('#bank-list');
    els.bankLanguageButton = $('#bank-language-btn');

    els.modal = $('#modal');
    els.modalTitle = $('#modal-title');
    els.modalText = $('#modal-text');
    els.modalConfirm = $('#modal-confirm');
    els.modalCancel = $('#modal-cancel');

    els.infoModal = $('#info-modal');
    els.infoTitle = $('#info-title');
    els.infoClose = $('#info-close');
    els.noticeContent = $('#notice-content');
    els.helpContent = $('#help-content');
  }

  function bindEvents() {
    $('#notice-btn').addEventListener('click', function () { openInfoModal('notice'); });
    $('#help-btn').addEventListener('click', function () { openInfoModal('help'); });
    $('#start-test-btn').addEventListener('click', showLanguageSelection);
    $('#nav-start').addEventListener('click', showLanguageSelection);
    $('#retry-btn').addEventListener('click', showLanguageSelection);
    $('#review-retry-btn').addEventListener('click', showLanguageSelection);

    $('#browse-all-btn').addEventListener('click', openBank);
    $('#nav-browse-all').addEventListener('click', openBank);
    $('#bank-start-btn').addEventListener('click', showLanguageSelection);
    els.bankLanguageButton.addEventListener('click', function () {
      updateBankLanguage(state.language === 'ml' ? 'en' : 'ml');
    });
    $('#language-en-btn').addEventListener('click', function () { showStartNotice('en'); });
    els.languageMalayalamButton.addEventListener('click', function () { showStartNotice('ml'); });
    $('#language-back-btn').addEventListener('click', goHome);

    $$('[data-home]').forEach(function (btn) {
      btn.addEventListener('click', function (evt) {
        evt.preventDefault();
        goHome();
      });
    });

    $('#home-btn').addEventListener('click', goHome);

    // options (event delegation)
    els.options.addEventListener('click', function (evt) {
      const btn = evt.target.closest('.option');
      if (!btn) return;
      selectOption(Number(btn.dataset.option));
    });

    els.nextBtn.addEventListener('click', nextQuestion);

    $('#submit-btn').addEventListener('click', requestSubmit);

    $('#quit-btn').addEventListener('click', function () {
      openModal({
        title: 'Exit without submitting?',
        text: 'This attempt will not be scored or saved.',
        confirmLabel: 'Exit test',
        cancelLabel: 'Keep going',
        onConfirm: function () {
          stopTimer();
          state.questions = [];
          state.answers = [];
          showScreen('screen-home');
        }
      });
    });

    $('#review-btn').addEventListener('click', function () {
      reviewFilter = 'all';
      $$('#screen-review .chip').forEach(function (chip) {
        chip.classList.toggle('is-active', chip.dataset.filter === 'all');
      });
      renderReview();
      showScreen('screen-review');
    });

    $('#review-back-btn').addEventListener('click', function () {
      renderResults();
      showScreen('screen-result');
    });

    $$('#screen-review .chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        reviewFilter = chip.dataset.filter;
        $$('#screen-review .chip').forEach(function (c) {
          c.classList.toggle('is-active', c === chip);
        });
        renderReview();
      });
    });

    els.modalCancel.addEventListener('click', closeModal);
    els.modalConfirm.addEventListener('click', function () {
      const handler = modalHandler;
      closeModal();
      if (handler) handler();
    });
    els.modal.addEventListener('click', function (evt) {
      if (evt.target === els.modal) closeModal();
    });

    els.infoClose.addEventListener('click', closeInfoModal);
    els.infoModal.addEventListener('click', function (evt) {
      if (evt.target === els.infoModal) closeInfoModal();
    });

    document.addEventListener('keydown', function (evt) {
      if (!els.infoModal.hidden) {
        if (evt.key === 'Escape') closeInfoModal();
        return;
      }
      if (!els.modal.hidden) {
        if (evt.key === 'Escape') closeModal();
        return;
      }
      if (!document.getElementById('screen-quiz').classList.contains('is-active')) return;
      if (state.submitted) return;

      const tag = (evt.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;

      if (/^[1-4]$/.test(evt.key)) {
        evt.preventDefault();
        const index = Number(evt.key) - 1;
        if (index < getLocalizedQuestion(state.questions[state.index]).options.length) selectOption(index);
      }
    });
  }

  function requestSubmit() {
    const blank = state.questions.length - answeredCount();
    if (blank > 0) {
      openModal({
        title: 'Submit with ' + blank + ' unanswered?',
        text: 'Each unanswered question counts as a mistake if you submit now.',
        confirmLabel: 'Submit anyway',
        cancelLabel: 'Continue test',
        onConfirm: function () { finishTest(false, true); }
      });
    } else {
      openModal({
        title: 'Submit your test?',
        text: 'All ' + state.questions.length + ' questions are answered. You cannot change answers after submitting.',
        confirmLabel: 'Submit',
        cancelLabel: 'Keep going',
        onConfirm: function () { finishTest(false, true); }
      });
    }
  }

  /* ------------------------------------------------------------ init */

  function applyHash() {
    // Deep links: #quiz / #bank / #result / #home, or ?view=quiz for simple links
    let view = '';
    try {
      const params = new URLSearchParams(window.location.search);
      view = (params.get('view') || '').toLowerCase();
    } catch (err) {
      view = '';
    }
    if (!view) {
      view = (window.location.hash || '').replace('#', '').toLowerCase();
    }

    if (view === 'quiz') {
      showLanguageSelection();
    } else if (view === 'bank') {
      showScreen('screen-bank');
      renderBank();
    } else if (view === 'result' && state.result) {
      renderResults();
      showScreen('screen-result');
    } else if (view === 'home') {
      showScreen('screen-home');
    }
  }

  function init() {
    cacheElements();

    if (typeof QUIZ_QUESTIONS === 'undefined' || !Array.isArray(QUIZ_QUESTIONS) || QUIZ_QUESTIONS.length === 0) {
      els.questionText.textContent = 'Question bank failed to load.';
      return;
    }

    if (!hasCompleteMalayalamBank()) {
      els.languageMalayalamButton.disabled = true;
      els.bankLanguageButton.disabled = true;
      els.languageError.hidden = false;
      els.languageError.textContent = 'Malayalam questions could not be loaded. Please choose English.';
      console.error('Malayalam question bank is incomplete or invalid.');
    }

    loadBest();
    renderBest();
    bindEvents();
    applyHash();

    if (!document.querySelector('.screen.is-active')) {
      showScreen('screen-home');
    }

    window.addEventListener('hashchange', applyHash);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
