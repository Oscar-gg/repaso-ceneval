/* ============================================================
   EGEL Plus ISOFT — Guía de Repaso · Quiz compartido
   ============================================================ */

// ── Score tracker ──
let _totalAnswered = 0;
let _totalCorrect = 0;

function initScoreTracker() {
  _totalAnswered = 0;
  _totalCorrect = 0;
  updateScore();
}

function updateScore() {
  const box = document.getElementById('quiz-score');
  if (!box) return;
  const pct = _totalAnswered === 0 ? 0 : Math.round((_totalCorrect / _totalAnswered) * 100);
  box.innerHTML =
    '<span class="score-label">Puntaje de práctica:</span>' +
    '<span class="score-value">' + _totalCorrect + ' / ' + _totalAnswered + ' (' + pct + '%)</span>' +
    '<button class="btn btn-secondary btn-sm" onclick="resetAll()">Reiniciar todo</button>';
}

// ── Answer a quiz question ──
function answer(btn, qid, result, explanation) {
  const card = document.getElementById(qid);
  if (!card) return;
  const allBtns = card.querySelectorAll('.option-btn');
  const fb = document.getElementById('fb-' + qid);
  allBtns.forEach(function(b) { b.disabled = true; });
  btn.classList.add(result === 'correct' ? 'correct' : 'incorrect');
  if (fb) {
    fb.textContent = (result === 'correct' ? '✓ ' : '✗ ') + explanation;
    fb.className = 'feedback-box ' + (result === 'correct' ? 'correct' : 'incorrect') + ' show';
  }
  _totalAnswered++;
  if (result === 'correct') _totalCorrect++;
  updateScore();
}

// ── Reset a single question ──
function resetQ(qid) {
  const card = document.getElementById(qid);
  if (!card) return;
  const allBtns = card.querySelectorAll('.option-btn');
  const fb = document.getElementById('fb-' + qid);
  allBtns.forEach(function(b) {
    b.disabled = false;
    b.classList.remove('correct', 'incorrect');
  });
  if (fb) { fb.className = 'feedback-box'; fb.textContent = ''; }
}

// ── Reset all questions on the page ──
function resetAll() {
  const cards = document.querySelectorAll('.quiz-card');
  cards.forEach(function(card) { resetQ(card.id); });
  initScoreTracker();
}

// ── Tabs ──
function showTab(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const parent = el.parentElement;
  parent.querySelectorAll('.tab-content').forEach(function(c) { c.classList.remove('active'); });
  parent.querySelectorAll('.tab-btn').forEach(function(b) { b.classList.remove('active'); });
  el.classList.add('active');
  if (event && event.target) event.target.classList.add('active');
}

// ── Nav highlight on scroll ──
function initNavScroll() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  if (!sections.length || !navLinks.length) return;
  window.addEventListener('scroll', function() {
    let current = '';
    sections.forEach(function(s) { if (window.scrollY >= s.offsetTop - 80) current = s.id; });
    navLinks.forEach(function(a) {
      a.classList.remove('active');
      if (a.getAttribute('href') === '#' + current) a.classList.add('active');
    });
  });
}

// ── Hamburger menu ──
function toggleMenu() {
  const menu = document.getElementById('navLinks');
  if (menu) menu.classList.toggle('open');
}

// ── Shuffle answer options on each quiz card ──
function shuffleOptions() {
  const labels = ['A', 'B', 'C', 'D'];
  document.querySelectorAll('.quiz-card .options').forEach(function(optionsDiv) {
    const btns = Array.from(optionsDiv.querySelectorAll('.option-btn'));
    for (let i = btns.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = btns[i]; btns[i] = btns[j]; btns[j] = tmp;
    }
    btns.forEach(function(b, i) {
      optionsDiv.appendChild(b);
      b.textContent = b.textContent.replace(/^[A-D]\)\s*/, labels[i] + ') ');
    });
  });
}

// ── Init on load ──
document.addEventListener('DOMContentLoaded', function() {
  initNavScroll();
  shuffleOptions();
  initScoreTracker();
});
