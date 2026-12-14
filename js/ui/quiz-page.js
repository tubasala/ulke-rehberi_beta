// Flag quiz: one round of questions from core/quiz.js; the best score is kept in storage.
import { buildRound, isCorrect } from '../core/quiz.js';
import { byId, el } from './dom.js';
import { STORAGE_KEYS } from '../core/storage-keys.js';

/** @typedef {import('../core/quiz.js').Question} Question */
/** @typedef {import('../ports.js').CountryRepository} CountryRepository */
/** @typedef {import('../ports.js').KeyValueStore} KeyValueStore */
/** @typedef {import('../i18n/index.js').I18n} I18n */

const ROUND_SIZE = 10;
const BEST_SCORE_KEY = STORAGE_KEYS.quizBestScore;

/**
 * @param {{ repository: CountryRepository, store: KeyValueStore, i18n: I18n }} deps
 */
export async function mountQuizPage({ repository, store, i18n }) {
  const { t } = i18n;
  const statusEl = byId('quizStatus');
  const playEl = byId('quizPlay');
  const resultEl = byId('quizResult');
  const optionsEl = byId('quizOptions');
  const nextBtn = byId('quizNext');
  const feedbackEl = byId('quizFeedback');
  const flagImg = byId('quizFlag');
  /** @type {import('../core/types.js').Country[]} */
  let pool = [];
  /** @type {Question[]} */
  let questions = [];
  let index = 0;
  let score = 0;

  const bestScore = () => Number(store.get(BEST_SCORE_KEY)) || 0;
  const isLast = () => index === questions.length - 1;

  function updateScoreBar() {
    byId('quizProgress').textContent = t('quiz.progress', { current: index + 1, total: questions.length });
    byId('quizScore').textContent = t('quiz.score', { score });
    byId('quizBest').textContent = t('quiz.best', { best: bestScore() });
  }

  function showQuestion() {
    const question = questions[index];
    nextBtn.hidden = true;
    feedbackEl.textContent = '';
    flagImg.src = question.answer.flag;
    updateScoreBar();
    optionsEl.replaceChildren(...question.options.map(option => {
      const button = el('button', i18n.countryName(option), 'opt');
      button.type = 'button';
      button.dataset.code = option.cca3;
      button.addEventListener('click', () => answer(button, question));
      return button;
    }));
  }

  /** @param {HTMLButtonElement} chosen @param {Question} question */
  function answer(chosen, question) {
    const buttons = /** @type {HTMLButtonElement[]} */ ([...optionsEl.children]);
    if (buttons.some(button => button.disabled)) return;
    if (isCorrect(question, chosen.dataset.code ?? '')) {
      score++;
      chosen.classList.add('right');
      feedbackEl.textContent = t('quiz.correct');
    } else {
      chosen.classList.add('wrong');
      buttons.find(button => button.dataset.code === question.answer.cca3)?.classList.add('right');
      feedbackEl.textContent = t('quiz.wrong', { answer: i18n.countryName(question.answer) });
    }
    buttons.forEach(button => { button.disabled = true; });
    updateScoreBar();
    nextBtn.textContent = isLast() ? t('quiz.seeResult') : t('quiz.next');
    nextBtn.hidden = false;
    nextBtn.focus();
  }

  function finish() {
    const isNewBest = score > bestScore();
    if (isNewBest) store.set(BEST_SCORE_KEY, String(score));
    playEl.hidden = true;
    resultEl.hidden = false;
    byId('quizResultTitle').textContent = t('quiz.resultTitle', { score, total: questions.length });
    byId('quizResultText').textContent = isNewBest ? t('quiz.newBest') : t('quiz.bestWas', { best: bestScore() });
    byId('quizAgain').focus();
  }

  function startRound() {
    questions = buildRound(pool, ROUND_SIZE);
    index = 0;
    score = 0;
    resultEl.hidden = true;
    playEl.hidden = false;
    showQuestion();
    optionsEl.querySelector('button')?.focus();
  }

  nextBtn.addEventListener('click', () => {
    if (isLast()) { finish(); return; }
    index++;
    showQuestion();
    optionsEl.querySelector('button')?.focus();
  });
  byId('quizAgain').addEventListener('click', startRound);

  try {
    pool = (await repository.getAll()).filter(country => country.independent);
    statusEl.textContent = '';
    questions = buildRound(pool, ROUND_SIZE);
    playEl.hidden = false;
    showQuestion();
  } catch {
    statusEl.textContent = t('common.loadError');
    statusEl.classList.add('err');
  }
}
