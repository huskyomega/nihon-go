/**
 * past-exam.js — 考古題解析
 */

(function () {
  const LEVEL = getCurrentLevel();
  const STATE_KEY = `nihongo_past_exam_state_${LEVEL}`;

  let categories = [];
  let currentCatIndex = 0;
  let currentIndex = 0;

  const categoryTabs  = document.getElementById('category-tabs');
  const progressBar   = document.getElementById('progress-bar');
  const progressLabel = document.getElementById('progress-label');
  const cardScene     = document.getElementById('card-scene');
  const cardQnum      = document.getElementById('card-qnum');
  const cardSvg       = document.getElementById('card-svg');
  const btnPlayScript = document.getElementById('btn-play-script');
  const cardScript    = document.getElementById('card-script');
  const cardQuestion  = document.getElementById('card-question');
  const cardOptions   = document.getElementById('card-options');
  const cardAnalysis  = document.getElementById('card-analysis');
  const btnPrev       = document.getElementById('btn-prev');
  const btnNext       = document.getElementById('btn-next');
  const errorScreen   = document.getElementById('error-screen');

  // ── 多聲道 TTS (聴解用) ─────────────────────────────────
  const ROLE_PITCH = { narrator: 1.0, male: 0.7, female: 1.0, child: 1.55 };
  let _scriptQueue = [];
  let _keepAliveTimer = null;

  function _startKeepAlive() {
    _stopKeepAlive();
    _keepAliveTimer = setInterval(function () {
      if (!window.speechSynthesis) return;
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
        window.speechSynthesis.resume();
      } else {
        _stopKeepAlive();
      }
    }, 10000);
  }

  function _stopKeepAlive() {
    if (_keepAliveTimer !== null) { clearInterval(_keepAliveTimer); _keepAliveTimer = null; }
  }

  function _speakNext() {
    if (!_scriptQueue.length) { _stopKeepAlive(); return; }
    const part = _scriptQueue.shift();
    const pitch = ROLE_PITCH[part.role] !== undefined ? ROLE_PITCH[part.role] : 1.0;
    const utter = new SpeechSynthesisUtterance(part.text);
    utter.lang = 'ja-JP';
    utter.rate = 0.9;
    utter.pitch = pitch;
    const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    const jaVoice = voices.find(function (v) { return v.lang === 'ja-JP' && v.name.includes('Google'); }) ||
                    voices.find(function (v) { return v.lang === 'ja-JP'; }) ||
                    voices.find(function (v) { return v.lang.startsWith('ja'); });
    if (jaVoice) utter.voice = jaVoice;
    utter.onend = _speakNext;
    utter.onerror = _speakNext;
    window.speechSynthesis.speak(utter);
  }

  function speakScript(parts) {
    stopScript();
    _scriptQueue = parts.slice();
    _startKeepAlive();
    _speakNext();
  }

  function stopScript() {
    _scriptQueue = [];
    _stopKeepAlive();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }
  // ──────────────────────────────────────────────────────

  let currentQ = null;

  function currentCategory() {
    return categories[currentCatIndex];
  }

  function currentQuestions() {
    return currentCategory() ? currentCategory().questions : [];
  }

  function renderCard() {
    const qs = currentQuestions();
    const q = qs[currentIndex];
    if (!q) return;

    stopScript();
    currentQ = q;

    cardQnum.textContent = q.section ? `${q.section}  ${q.id}` : `問題 ${q.id}`;

    const hasSvg = typeof q.svg === 'string' && q.svg.length > 0;
    cardSvg.innerHTML = hasSvg ? q.svg : '';
    cardSvg.classList.toggle('hidden', !hasSvg);

    const hasScript = Array.isArray(q.script_parts) && q.script_parts.length > 0;
    btnPlayScript.classList.toggle('hidden', !hasScript);

    if (hasScript) {
      var ROLE_LABEL = { narrator: '（旁白）', male: '男：', female: '女：', child: '孩：' };
      cardScript.innerHTML = q.script_parts.map(function (p) {
        var label = ROLE_LABEL[p.role] || '';
        var cls = p.role === 'narrator' ? 'opacity-60 italic' : '';
        return '<p class="' + cls + '">' + label + p.text + '</p>';
      }).join('');
      cardScript.classList.remove('hidden');
    } else {
      cardScript.innerHTML = '';
      cardScript.classList.add('hidden');
    }

    cardQuestion.innerHTML = q.question.replace(/\n/g, '<br>');

    cardOptions.innerHTML = q.options.map(function (opt, i) {
      const num = i + 1;
      const isCorrect = num === q.answer;
      const baseClass = 'flex items-start gap-2 rounded-lg px-3 py-2 text-sm';
      const colorClass = isCorrect
        ? 'bg-success/20 text-primary-content font-bold'
        : 'opacity-60';
      return `<li class="${baseClass} ${colorClass}">
        <span class="shrink-0 w-5 text-center">${num}</span>
        <span>${opt}</span>
        ${isCorrect ? '<span class="ml-auto shrink-0">✓</span>' : ''}
      </li>`;
    }).join('');

    cardAnalysis.textContent = q.analysis;

    btnPrev.disabled = currentIndex === 0;
    btnNext.disabled = currentIndex === qs.length - 1;

    updateProgress();
    saveState();
  }

  function updateProgress() {
    const qs = currentQuestions();
    const total = qs.length;
    const pos = total > 0 ? currentIndex + 1 : 0;
    progressLabel.textContent = `${pos} / ${total}`;
    progressBar.max = Math.max(total - 1, 1);
    progressBar.value = currentIndex;
  }

  function switchCategory(idx, resetIndex) {
    currentCatIndex = idx;
    if (resetIndex !== false) currentIndex = 0;

    document.querySelectorAll('#category-tabs .cat-btn').forEach(function (tab, i) {
      tab.classList.toggle('btn-accent', i === idx);
      tab.classList.toggle('btn-outline', i !== idx);
    });

    renderCard();
  }

  function saveState() {
    const qs = currentQuestions();
    const q = qs[currentIndex];
    saveProgress(STATE_KEY, { cat: currentCatIndex, qId: q ? q.id : null });
  }

  function restoreState() {
    const saved = loadProgress(STATE_KEY);
    if (!saved) return;
    if (typeof saved.cat === 'number' && saved.cat < categories.length) {
      currentCatIndex = saved.cat;
    }
    if (saved.qId) {
      const idx = currentQuestions().findIndex(function (q) { return q.id === saved.qId; });
      if (idx !== -1) currentIndex = idx;
    }
  }

  function bindEvents() {
    document.querySelectorAll('#category-tabs .cat-btn').forEach(function (tab) {
      tab.addEventListener('click', function () {
        switchCategory(parseInt(tab.dataset.cat, 10));
      });
    });

    btnPlayScript.addEventListener('click', function () {
      if (currentQ && Array.isArray(currentQ.script_parts)) {
        speakScript(currentQ.script_parts);
      }
    });

    btnPrev.addEventListener('click', function () {
      if (currentIndex > 0) { currentIndex--; renderCard(); }
    });

    btnNext.addEventListener('click', function () {
      if (currentIndex < currentQuestions().length - 1) { currentIndex++; renderCard(); }
    });

    progressBar.addEventListener('input', function () {
      currentIndex = parseInt(progressBar.value, 10);
      renderCard();
    });

    document.addEventListener('keydown', function (e) {
      switch (e.key) {
        case 'ArrowLeft':
        case 'j':
          if (currentIndex > 0) { currentIndex--; renderCard(); }
          break;
        case 'ArrowRight':
        case 'k':
          if (currentIndex < currentQuestions().length - 1) { currentIndex++; renderCard(); }
          break;
      }
    });
  }

  function setupTheme() {
    const toggle = document.getElementById('theme-toggle');
    const html = document.documentElement;
    const saved = localStorage.getItem('nihongo_theme');
    if (saved === 'dark') { html.dataset.theme = 'dark'; toggle.checked = true; }
    toggle.addEventListener('change', function () {
      const theme = toggle.checked ? 'dark' : 'cupcake';
      html.dataset.theme = theme;
      localStorage.setItem('nihongo_theme', theme);
    });
  }

  async function init() {
    setupTheme();
    setupLevelBadge();

    try {
      const data = await fetchJSON(`data/${getLevelDataDir()}/past-exam.json`);
      categories = data.categories;
    } catch (e) {
      console.error('[past-exam] 無法載入資料', e);
      cardScene.style.display = 'none';
      document.getElementById('nav-btns').style.display = 'none';
      errorScreen.classList.remove('hidden');
      return;
    }

    restoreState();
    switchCategory(currentCatIndex, false);
    bindEvents();
  }

  init();
})();
