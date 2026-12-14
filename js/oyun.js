// Bayrak oyunu: data.json'daki bağımsız ülkelerden 10 soruluk tur; en yüksek puan localStorage'da
const ROUND = 10;
const BEST_KEY = 'bayrakEnYuksek';
const $ = id => document.getElementById(id);
const statusEl = $('status'), playEl = $('play'), resultEl = $('result');
const optionsEl = $('options'), nextBtn = $('next');
let pool = [], questions = [], index = 0, score = 0, locked = false;

const shuffle = arr => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const bestScore = () => Number(localStorage.getItem(BEST_KEY)) || 0;

async function init() {
  try {
    const res = await fetch('data.json');
    if (!res.ok) throw new Error(res.status);
    pool = (await res.json()).filter(c => c.independent);
    statusEl.textContent = '';
    startRound();
  } catch (err) {
    statusEl.textContent = 'Ülke verisi yüklenemedi. Siteyi Live Server ile aç.';
    statusEl.classList.add('err');
  }
}

function startRound() {
  questions = shuffle(pool).slice(0, ROUND);
  index = 0; score = 0;
  resultEl.hidden = true; playEl.hidden = false;
  showQuestion();
}

function showQuestion() {
  const q = questions[index];
  locked = false; nextBtn.hidden = true; $('feedback').textContent = '';
  $('flagImg').src = q.flag;
  $('progress').textContent = `Soru ${index + 1} / ${ROUND}`;
  $('score').textContent = `Puan: ${score}`;
  $('best').textContent = `En yüksek: ${bestScore()}`;
  const choices = shuffle([q, ...shuffle(pool.filter(c => c.cca3 !== q.cca3)).slice(0, 3)]);
  optionsEl.replaceChildren(...choices.map(c => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'opt'; b.textContent = c.name.common;
    b.addEventListener('click', () => answer(b, c, q));
    return b;
  }));
}

function answer(btn, chosen, q) {
  if (locked) return;
  locked = true;
  const buttons = [...optionsEl.children];
  if (chosen.cca3 === q.cca3) {
    score++; btn.classList.add('right'); $('feedback').textContent = 'Doğru!';
  } else {
    btn.classList.add('wrong');
    buttons.find(b => b.textContent === q.name.common).classList.add('right');
    $('feedback').textContent = `Yanlış. Doğru cevap: ${q.name.common}`;
  }
  buttons.forEach(b => { b.disabled = true; });
  $('score').textContent = `Puan: ${score}`;
  nextBtn.textContent = index === ROUND - 1 ? 'Sonucu gör' : 'Sonraki soru';
  nextBtn.hidden = false; nextBtn.focus();
}

function finish() {
  const newBest = score > bestScore();
  if (newBest) localStorage.setItem(BEST_KEY, String(score));
  playEl.hidden = true; resultEl.hidden = false;
  $('resultTitle').textContent = `${ROUND} sorudan ${score} doğru`;
  $('resultText').textContent = newBest ? 'Yeni en yüksek puan!' : `En yüksek puanın: ${bestScore()}`;
}

nextBtn.addEventListener('click', () => {
  if (index === ROUND - 1) { finish(); return; }
  index++; showQuestion();
});
$('again').addEventListener('click', startRound);
init();
