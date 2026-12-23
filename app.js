// =========================================================
// 港日通 Kōnichi-Go! — 主程式邏輯 (app.js)
// =========================================================

const STORAGE_KEY = 'konichigo_hk_state_v1';
const AUTH_SESSION_KEY = 'konichigo_hk_authenticated_v1';
const PASSWORD_HASH = '0c0902428f07fd49a08684c62e34020e5c4f67b184fdc878aa4bf5c7082bf6da';

function initAuth() {
  const gate = document.getElementById('auth-gate');
  const form = document.getElementById('auth-form');
  const password = document.getElementById('auth-password');
  const toggle = document.getElementById('btn-auth-toggle-vis');
  const submit = document.getElementById('btn-auth-submit');
  const error = document.getElementById('auth-error');

  function showError(message) {
    error.textContent = message;
    error.hidden = false;
  }

  function setLocked(locked) {
    document.body.classList.toggle('auth-locked', locked);
    gate.hidden = !locked;
    password.value = '';
    password.type = 'password';
    toggle.setAttribute('aria-pressed', 'false');
    toggle.setAttribute('aria-label', '顯示密碼');
    error.hidden = true;
    if (locked) password.focus();
  }

  toggle.addEventListener('click', () => {
    const show = password.type === 'password';
    password.type = show ? 'text' : 'password';
    toggle.setAttribute('aria-pressed', String(show));
    toggle.setAttribute('aria-label', show ? '隱藏密碼' : '顯示密碼');
    password.focus();
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    error.hidden = true;
    if (!password.value) {
      showError('請輸入密碼。');
      password.focus();
      return;
    }

    submit.disabled = true;
    try {
      if (!window.crypto || !window.crypto.subtle) {
        showError('瀏覽器無法驗證密碼，請使用支援安全連線嘅瀏覽器。');
        return;
      }
      const bytes = new TextEncoder().encode(password.value);
      const digest = await window.crypto.subtle.digest('SHA-256', bytes);
      const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
      if (hash !== PASSWORD_HASH) {
        password.value = '';
        showError('密碼錯誤，請再試一次。');
        password.focus();
        return;
      }
      sessionStorage.setItem(AUTH_SESSION_KEY, '1');
      setLocked(false);
    } catch (e) {
      console.error('無法登入:', e);
      showError('無法驗證或儲存登入狀態，請檢查瀏覽器設定後再試。');
    } finally {
      submit.disabled = false;
    }
  });

  document.getElementById('btn-logout').addEventListener('click', () => {
    try {
      sessionStorage.removeItem(AUTH_SESSION_KEY);
      setLocked(true);
    } catch (e) {
      console.error('無法清除登入狀態:', e);
      setLocked(true);
      showError('無法清除登入狀態，請關閉分頁以完成登出。');
    }
  });

  try {
    setLocked(sessionStorage.getItem(AUTH_SESSION_KEY) !== '1');
  } catch (e) {
    console.error('無法讀取登入狀態:', e);
    setLocked(true);
    showError('無法讀取登入狀態，請檢查瀏覽器儲存設定。');
  }
}

const state = {
  activeTab: 'chart',
  chartType: 'seion',       // 'seion' | 'dakuon' | 'yoon' | 'confusing'
  scriptMode: 'both',       // 'both' | 'hira' | 'kata'
  showHkHint: true,
  chartSearch: '',

  slowSpeech: false,
  serifFont: false,
  theme: 'light',

  masteredIds: new Set(),
  savedVocabIds: new Set(),

  // Modal state
  modalList: [],
  modalIndex: 0,

  // Flashcards state
  fcDeckType: 'seion',
  fcFrontMode: 'hira',
  fcDeck: [],
  fcIndex: 0,
  fcFlipped: false,
  fcKnownSession: 0,
  fcReviewSession: 0,

  // Quiz state
  quizMode: 'kana-to-romaji', // 'kana-to-romaji' | 'romaji-to-kana' | 'audio-to-kana' | 'matching'
  quizScope: 'seion-all',
  quizScript: 'hira',
  quizCurrentQuestion: null,
  quizAnswered: false,
  quizStreak: 0,
  quizBestStreak: 0,
  quizTotal: 0,
  quizCorrect: 0,

  // Matching Game state
  matchCards: [],
  matchSelected: [],
  matchPairsLeft: 6,
  matchMoves: 0,
  matchStartTime: null,
  matchTimerId: null,

  // Vocab state
  vocabCategory: 'all',
  vocabSearch: ''
};

// 載入儲存進度
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.masteredIds)) {
      state.masteredIds = new Set(parsed.masteredIds);
    }
    if (Array.isArray(parsed.savedVocabIds)) {
      state.savedVocabIds = new Set(parsed.savedVocabIds);
    }
    if (parsed.theme === 'dark' || parsed.theme === 'light') {
      state.theme = parsed.theme;
    }
    if (typeof parsed.slowSpeech === 'boolean') {
      state.slowSpeech = parsed.slowSpeech;
    }
    if (typeof parsed.serifFont === 'boolean') {
      state.serifFont = parsed.serifFont;
    }
    if (typeof parsed.quizBestStreak === 'number') {
      state.quizBestStreak = parsed.quizBestStreak;
    }
  } catch (e) {
    console.warn('無法載入進度:', e);
  }
}

function saveState() {
  try {
    const payload = {
      masteredIds: Array.from(state.masteredIds),
      savedVocabIds: Array.from(state.savedVocabIds),
      theme: state.theme,
      slowSpeech: state.slowSpeech,
      serifFont: state.serifFont,
      quizBestStreak: state.quizBestStreak
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch (e) {
    console.warn('無法儲存進度:', e);
    return false;
  }
}

function resetProgress() {
  if (!window.confirm('確定要重設所有學習進度、收藏詞彙同測驗紀錄？呢個操作無法復原。語速、字體同主題設定會保留。')) return;

  const previousMasteredIds = state.masteredIds;
  const previousSavedVocabIds = state.savedVocabIds;
  const previousBestStreak = state.quizBestStreak;
  state.masteredIds = new Set();
  state.savedVocabIds = new Set();
  state.quizBestStreak = 0;

  if (!saveState()) {
    state.masteredIds = previousMasteredIds;
    state.savedVocabIds = previousSavedVocabIds;
    state.quizBestStreak = previousBestStreak;
    window.alert('無法重設進度，原有紀錄已保留。請檢查瀏覽器儲存設定後再試。');
    return;
  }

  window.location.reload();
}

// ==================== 語音發音與音效引擎 ====================
let jpVoice = null;

function initVoices() {
  if (!('speechSynthesis' in window)) return;
  const pickVoice = () => {
    const voices = window.speechSynthesis.getVoices();
    jpVoice =
      voices.find(v => v.lang === 'ja-JP' && (v.name.includes('Nanami') || v.name.includes('Google') || v.name.includes('Kyoko') || v.name.includes('Haruka'))) ||
      voices.find(v => v.lang.startsWith('ja')) ||
      null;
  };
  pickVoice();
  window.speechSynthesis.onvoiceschanged = pickVoice;
}

function speakJapanese(text, forceSlow = null) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();

  // 清理括號補充字，確保只讀日文
  const cleanText = text.replace(/（.*?）|\(.*?\)/g, '').trim();
  const utter = new SpeechSynthesisUtterance(cleanText);
  utter.lang = 'ja-JP';
  if (jpVoice) utter.voice = jpVoice;

  const isSlow = forceSlow !== null ? forceSlow : state.slowSpeech;
  utter.rate = isSlow ? 0.62 : 0.95;
  utter.pitch = 1.02;
  window.speechSynthesis.speak(utter);
}

// 合成音效 (Web Audio API)
let audioCtx = null;
function playSfx(type) {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'correct') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.setValueAtTime(880, now + 0.08); // A5
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc.start(now);
      osc.stop(now + 0.26);
    } else if (type === 'wrong') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.setValueAtTime(165, now + 0.1);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.28);
    } else if (type === 'flip') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.start(now);
      osc.stop(now + 0.07);
    } else if (type === 'win') {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.connect(g);
        g.connect(audioCtx.destination);
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, now + idx * 0.08);
        g.gain.setValueAtTime(0.12, now + idx * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);
        o.start(now + idx * 0.08);
        o.stop(now + idx * 0.08 + 0.25);
      });
    }
  } catch (e) {
    // 忽略音效錯誤
  }
}

// ==================== 頂部狀態與進度更新 ====================
function updateHeaderControls() {
  // 清音掌握進度 (46音)
  let seionMasteredCount = 0;
  SEION_DATA.forEach(item => {
    if (state.masteredIds.has(item.id)) seionMasteredCount++;
  });
  document.getElementById('mastery-count-num').textContent = seionMasteredCount;
  const pct = Math.round((seionMasteredCount / SEION_DATA.length) * 100);
  document.getElementById('mastery-bar-fill').style.width = `${pct}%`;

  // 語速按鈕
  const rateBtn = document.getElementById('btn-speech-rate');
  document.getElementById('speech-rate-icon').textContent = state.slowSpeech ? '🐢' : '🐇';
  document.getElementById('speech-rate-label').textContent = state.slowSpeech ? '慢速聽清' : '正常語速';
  rateBtn.classList.toggle('active-toggle', state.slowSpeech);

  // 字體切換按鈕
  const fontBtn = document.getElementById('btn-font-style');
  document.getElementById('font-style-label').textContent = state.serifFont ? '手寫明朝體' : '印刷體';
  fontBtn.classList.toggle('active-toggle', state.serifFont);
  document.body.classList.toggle('font-serif-jp', state.serifFont);

  // 深淺色模式
  document.documentElement.setAttribute('data-theme', state.theme);
  document.getElementById('theme-icon').textContent = state.theme === 'dark' ? '☀️' : '🌙';

  // 收藏詞彙數量
  const savedBadge = document.getElementById('saved-vocab-count');
  if (savedBadge) savedBadge.textContent = state.savedVocabIds.size;
}

// ==================== 1. 五十音圖表渲染 ====================
function getActiveChartDataset() {
  if (state.chartType === 'seion') return SEION_DATA;
  if (state.chartType === 'dakuon') return DAKUON_DATA;
  if (state.chartType === 'yoon') return YOON_DATA;
  return [];
}

function renderChart() {
  const container = document.getElementById('kana-grid-container');
  const filterBar = document.getElementById('chart-filter-bar');

  if (state.chartType === 'confusing') {
    filterBar.style.display = 'none';
    renderConfusingGuide(container);
    return;
  }

  filterBar.style.display = 'flex';
  const dataset = getActiveChartDataset();
  const query = state.chartSearch.trim().toLowerCase();

  // 按行分組
  const rowsMap = new Map();
  dataset.forEach(item => {
    if (query) {
      const matchHira = item.hira.includes(query);
      const matchKata = item.kata.includes(query);
      const matchRomaji = item.romaji.toLowerCase().includes(query);
      const matchHk = (item.hkPron || '').toLowerCase().includes(query);
      const matchWord = (item.words || []).some(w => w.jp.includes(query) || w.hk.includes(query)) || (item.word || '').includes(query);
      if (!matchHira && !matchKata && !matchRomaji && !matchHk && !matchWord) return;
    }
    const rKey = item.rowName || item.row;
    if (!rowsMap.has(rKey)) rowsMap.set(rKey, []);
    rowsMap.get(rKey).push(item);
  });

  if (rowsMap.size === 0) {
    container.innerHTML = `<div class="card-panel" style="text-align:center;padding:2.5rem;color:var(--text-muted);">搵唔到符合「${state.chartSearch}」嘅假名喎，試下搜尋其他字啦！</div>`;
    return;
  }

  const isYoon = state.chartType === 'yoon';
  let html = '';

  rowsMap.forEach((items, rowTitle) => {
    const rowIds = items.map(i => i.id).join(',');
    html += `
      <div class="kana-row-block">
        <div class="kana-row-header">
          <div class="kana-row-title">
            <span>${rowTitle}</span>
          </div>
          <button class="btn-row-play" data-play-row="${rowIds}">🔊 整行連播</button>
        </div>
        <div class="kana-row-cells ${isYoon ? 'cols-3' : ''}">
          ${renderRowCells(items, isYoon, query.length > 0)}
        </div>
      </div>
    `;
  });

  container.innerHTML = html;

  // 綁定卡片點擊事件
  container.querySelectorAll('.kana-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-kana-id');
      const list = dataset;
      const idx = list.findIndex(k => k.id === id);
      if (idx !== -1) {
        speakJapanese(list[idx].hira);
        openKanaModal(list, idx);
      }
    });
  });

  // 綁定整行連播事件
  container.querySelectorAll('.btn-row-play').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const ids = btn.getAttribute('data-play-row').split(',');
      playRowSequence(ids, dataset);
    });
  });
}

function renderRowCells(items, isYoon, isSearching) {
  // 清音 や行 & わ行 對齊五段 (a, i, u, e, o) 位置
  if (!isYoon && !isSearching && items.length < 5 && state.chartType === 'seion') {
    const firstRow = items[0].row;
    if (firstRow === 'や行') {
      const ya = items.find(i => i.col === 'a');
      const yu = items.find(i => i.col === 'u');
      const yo = items.find(i => i.col === 'o');
      return [
        renderSingleKanaCard(ya),
        `<div class="kana-card-empty" aria-hidden="true">（い段空缺）</div>`,
        renderSingleKanaCard(yu),
        `<div class="kana-card-empty" aria-hidden="true">（え段空缺）</div>`,
        renderSingleKanaCard(yo)
      ].join('');
    }
    if (firstRow === 'わ行') {
      const wa = items.find(i => i.id === 'wa');
      const wo = items.find(i => i.id === 'wo');
      const n = items.find(i => i.id === 'n');
      return [
        renderSingleKanaCard(wa),
        `<div class="kana-card-empty" aria-hidden="true">（ゐ 古音）</div>`,
        `<div class="kana-card-empty" aria-hidden="true">（う段空缺）</div>`,
        renderSingleKanaCard(wo),
        renderSingleKanaCard(n)
      ].join('');
    }
  }
  return items.map(item => renderSingleKanaCard(item)).join('');
}

function renderSingleKanaCard(item) {
  if (!item) return '';
  const isMastered = state.masteredIds.has(item.id);
  let charsHtml = '';
  if (state.scriptMode === 'both') {
    charsHtml = `
      <span class="char-primary jp-font">${item.hira}</span>
      <span class="char-secondary jp-font">${item.kata}</span>
    `;
  } else if (state.scriptMode === 'hira') {
    charsHtml = `<span class="char-primary jp-font">${item.hira}</span>`;
  } else {
    charsHtml = `<span class="char-primary jp-font">${item.kata}</span>`;
  }

  const hkBadge = state.showHkHint && item.hkPron
    ? `<div class="kana-hk-hint">${item.hkPron}</div>`
    : '';

  const wordMini = item.word
    ? `<div class="kana-word-mini">${item.word}</div>`
    : '';

  return `
    <div class="kana-card ${isMastered ? 'mastered' : ''}" data-kana-id="${item.id}" role="button" tabindex="0">
      <span class="audio-mini-icon">🔊</span>
      ${isMastered ? '<span class="mastered-dot" title="已掌握">✓</span>' : ''}
      <div class="kana-chars-row">${charsHtml}</div>
      <div class="kana-romaji">${item.romaji}</div>
      ${hkBadge}
      ${wordMini}
    </div>
  `;
}

// 整行依序連播
let rowPlayTimeouts = [];
function playRowSequence(ids, dataset) {
  rowPlayTimeouts.forEach(t => clearTimeout(t));
  rowPlayTimeouts = [];
  document.querySelectorAll('.kana-card.playing').forEach(el => el.classList.remove('playing'));

  ids.forEach((id, idx) => {
    const t = setTimeout(() => {
      document.querySelectorAll('.kana-card.playing').forEach(el => el.classList.remove('playing'));
      const cardEl = document.querySelector(`.kana-card[data-kana-id="${id}"]`);
      if (cardEl) cardEl.classList.add('playing');
      const item = dataset.find(k => k.id === id);
      if (item) speakJapanese(item.hira);

      if (idx === ids.length - 1) {
        const endT = setTimeout(() => {
          if (cardEl) cardEl.classList.remove('playing');
        }, 850);
        rowPlayTimeouts.push(endT);
      }
    }, idx * 920);
    rowPlayTimeouts.push(t);
  });
}

// 易撈亂假名比較頁
function renderConfusingGuide(container) {
  let html = `<div class="confusing-grid">`;
  CONFUSING_KANA.forEach(group => {
    html += `
      <div class="confusing-group-card">
        <h3>${group.title}</h3>
        <p class="confusing-subtitle">${group.subtitle}</p>
        <div class="confusing-items-list">
          ${group.items.map(it => `
            <div class="confusing-item" data-speak="${it.kana}">
              <div class="confusing-big-kana jp-font">${it.kana}</div>
              <div class="confusing-item-info">
                <strong>${it.romaji} ${it.hira ? `（平假名：${it.hira}）` : `（片假名：${it.kata}）`} 🔊</strong>
                <p>${it.tip}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  });
  html += `</div>`;
  container.innerHTML = html;

  container.querySelectorAll('.confusing-item').forEach(el => {
    el.addEventListener('click', () => {
      speakJapanese(el.getAttribute('data-speak'));
    });
  });
}

// ==================== 假名詳細解說 Modal ====================
function openKanaModal(list, index) {
  state.modalList = list;
  state.modalIndex = index;
  updateModalContent();
  document.getElementById('kana-modal').hidden = false;
}

function closeKanaModal() {
  document.getElementById('kana-modal').hidden = true;
}

function updateModalContent() {
  const item = state.modalList[state.modalIndex];
  if (!item) return;

  document.getElementById('modal-row-name').textContent = item.rowName || item.row;
  document.getElementById('modal-hira').textContent = item.hira;
  document.getElementById('modal-kata').textContent = item.kata;
  document.getElementById('modal-romaji').textContent = item.romaji;
  document.getElementById('modal-hk-pron').textContent = item.hkPron || item.romaji;
  document.getElementById('modal-pron-tip').textContent = item.pronTip || '跟住語音自然發音就可以！';

  const originSection = document.getElementById('modal-origin-section');
  if (item.origin || item.mnemonic) {
    originSection.style.display = 'block';
    document.getElementById('modal-origin').textContent = item.origin ? `📜 字源：${item.origin}` : '';
    document.getElementById('modal-mnemonic').textContent = item.mnemonic ? `💡 口訣：${item.mnemonic}` : '';
  } else if (item.base) {
    originSection.style.display = 'block';
    document.getElementById('modal-origin').textContent = `📜 由清音「${item.base}」加上濁點／半濁點演變而成。`;
    document.getElementById('modal-mnemonic').textContent = '';
  } else {
    originSection.style.display = 'none';
  }

  // 代表單字
  const wordsContainer = document.getElementById('modal-words-list');
  const words = item.words || (item.word ? [{ jp: item.word.split(' ')[0], kanji: item.word, romaji: item.romaji, hk: '' }] : []);
  wordsContainer.innerHTML = words.map(w => `
    <div class="modal-word-item" data-word-jp="${w.jp}">
      <div>
        <strong class="jp-font" style="font-size:1.05rem;">${w.jp}</strong>
        ${w.kanji && w.kanji !== w.jp ? `<span style="color:var(--text-muted);font-size:0.86rem;">（${w.kanji}）</span>` : ''}
        <span style="color:var(--primary);font-size:0.82rem;margin-left:0.4rem;">${w.romaji}</span>
      </div>
      <div style="font-weight:700;font-size:0.88rem;">
        ${w.hk} 🔊
      </div>
    </div>
  `).join('');

  wordsContainer.querySelectorAll('.modal-word-item').forEach(el => {
    el.addEventListener('click', () => {
      speakJapanese(el.getAttribute('data-word-jp'));
    });
  });

  // 已掌握按鈕狀態
  const isMastered = state.masteredIds.has(item.id);
  const masterBtn = document.getElementById('btn-modal-master');
  masterBtn.classList.toggle('is-mastered', isMastered);
  document.getElementById('modal-master-icon').textContent = isMastered ? '✅' : '⭕';
  document.getElementById('modal-master-text').textContent = isMastered ? '已掌握！（撳此取消）' : '標記為「識咗」';

  // 上一個 / 下一個按鈕
  document.getElementById('btn-modal-prev').disabled = state.modalIndex <= 0;
  document.getElementById('btn-modal-next').disabled = state.modalIndex >= state.modalList.length - 1;
}

// ==================== 2. 閃卡溫習 (Flashcards) ====================
function getVocabAsDeckItems() {
  return VOCAB_DATA.map(v => ({
    id: v.id,
    isVocab: true,
    hira: v.furigana,
    kata: v.jp,
    speakText: v.jp.split('/')[0].trim(),
    romaji: v.hkMeaning,
    rawRomaji: v.romaji,
    hkPron: v.hkPron,
    pronTip: v.tip,
    row: v.category,
    rowName: v.catName,
    mnemonic: v.staffAsk ? `👂 店員可能會問：${v.staffAsk.jp}（${v.staffAsk.hk}）` : '',
    words: [{ jp: v.jp.split('/')[0].trim(), hk: v.romaji }]
  }));
}

function buildFlashcardDeck(shuffle = false) {
  let pool = [];
  if (state.fcDeckType === 'seion') {
    pool = [...SEION_DATA];
  } else if (state.fcDeckType === 'unmastered') {
    pool = SEION_DATA.filter(k => !state.masteredIds.has(k.id));
    if (pool.length === 0) {
      pool = [...SEION_DATA];
    }
  } else if (state.fcDeckType === 'dakuon') {
    pool = [...DAKUON_DATA];
  } else if (state.fcDeckType === 'yoon') {
    pool = [...YOON_DATA];
  } else if (state.fcDeckType === 'vocab') {
    pool = getVocabAsDeckItems();
  }

  if (shuffle) {
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
  }

  state.fcDeck = pool;
  state.fcIndex = 0;
  state.fcFlipped = false;
  state.fcKnownSession = 0;
  state.fcReviewSession = 0;
  renderFlashcard();
}

function renderFlashcard() {
  const cardEl = document.getElementById('flashcard-3d');
  cardEl.classList.toggle('is-flipped', state.fcFlipped);

  const item = state.fcDeck[state.fcIndex];
  if (!item) return;

  document.getElementById('fc-progress-text').textContent = `${state.fcIndex + 1} / ${state.fcDeck.length}`;
  document.getElementById('fc-known-count').textContent = state.fcKnownSession;
  document.getElementById('fc-review-count').textContent = state.fcReviewSession;

  // 正面
  document.getElementById('fc-front-row').textContent = item.rowName || item.row;
  const masteredTag = document.getElementById('fc-front-mastered');
  const isMastered = state.masteredIds.has(item.id);
  masteredTag.textContent = isMastered ? '✅ 已掌握' : '未掌握';
  masteredTag.classList.toggle('is-mastered', isMastered);

  const frontCharEl = document.getElementById('fc-front-char');
  frontCharEl.classList.toggle('is-vocab', Boolean(item.isVocab));
  if (state.fcFrontMode === 'hira') {
    frontCharEl.textContent = item.hira;
  } else if (state.fcFrontMode === 'kata') {
    frontCharEl.textContent = item.isVocab ? `🇭🇰 ${item.romaji}` : item.kata;
  } else {
    frontCharEl.textContent = '🎧';
  }

  // 背面
  document.getElementById('fc-back-hira').textContent = item.isVocab ? item.kata : item.hira;
  document.getElementById('fc-back-kata').textContent = item.isVocab ? '' : item.kata;
  document.getElementById('fc-back-romaji').textContent = item.isVocab ? `🇭🇰 ${item.romaji}` : item.romaji;
  document.getElementById('fc-back-hkpron').textContent = item.hkPron || item.romaji;
  document.getElementById('fc-back-prontip').textContent = item.pronTip || '';

  const mnemBox = document.getElementById('fc-back-mnemonic-box');
  if (item.mnemonic || item.origin) {
    mnemBox.style.display = 'block';
    document.getElementById('fc-back-mnemonic').textContent = `${item.mnemonic || ''} ${item.origin ? `（${item.origin}）` : ''}`;
  } else {
    mnemBox.style.display = 'none';
  }

  const wordsBox = document.getElementById('fc-back-words');
  const words = item.words || (item.word ? [{ jp: item.word.split(' ')[0], hk: item.word }] : []);
  wordsBox.innerHTML = words.map(w => `
    <span class="word-chip" data-chip-jp="${w.jp}">🔊 ${w.jp} ${w.hk ? `(${w.hk})` : ''}</span>
  `).join('');

  wordsBox.querySelectorAll('.word-chip').forEach(chip => {
    chip.addEventListener('click', e => {
      e.stopPropagation();
      speakJapanese(chip.getAttribute('data-chip-jp'));
    });
  });

  if (state.fcFrontMode === 'audio' && !state.fcFlipped && state.activeTab === 'flashcards') {
    speakJapanese(item.speakText || item.hira);
  }
}

function flipFlashcard() {
  state.fcFlipped = !state.fcFlipped;
  playSfx('flip');
  const cardEl = document.getElementById('flashcard-3d');
  cardEl.classList.toggle('is-flipped', state.fcFlipped);
  const item = state.fcDeck[state.fcIndex];
  if (state.fcFlipped && item) {
    speakJapanese(item.speakText || item.hira);
  }
}

function nextFlashcard(known) {
  const item = state.fcDeck[state.fcIndex];
  if (!item) return;

  if (known) {
    state.fcKnownSession++;
    state.masteredIds.add(item.id);
    saveState();
    updateHeaderControls();
    playSfx('correct');
  } else {
    state.fcReviewSession++;
    // 將未熟嘅卡插返去後面再溫
    if (state.fcDeck.length > 1) {
      const insertPos = Math.min(state.fcDeck.length, state.fcIndex + 4);
      state.fcDeck.splice(insertPos, 0, item);
    }
  }

  state.fcFlipped = false;
  if (state.fcIndex < state.fcDeck.length - 1) {
    state.fcIndex++;
  } else {
    state.fcIndex = 0;
  }
  renderFlashcard();
}

// ==================== 3. 互動測驗道場 (Quiz & Matching) ====================
function getQuizPool() {
  const scope = state.quizScope;
  if (scope === 'seion-all') return [...SEION_DATA];
  if (scope === 'seion-first') return SEION_DATA.slice(0, 25); // あ〜な行
  if (scope === 'seion-second') return SEION_DATA.slice(25);   // は〜ん
  if (scope === 'confusing-focus') {
    const targetIds = new Set(['shi', 'tsu', 'so', 'n', 'ne', 're', 'wa', 'ru', 'ro', 'nu', 'me', 'ha', 'ho', 'ma', 'a', 'o', 'sa', 'chi']);
    return SEION_DATA.filter(k => targetIds.has(k.id));
  }
  if (scope === 'dakuon') return [...DAKUON_DATA];
  if (scope === 'yoon') return [...YOON_DATA];
  if (scope === 'vocab') return getVocabAsDeckItems();
  return [...SEION_DATA];
}

function generateQuestion() {
  const mcArena = document.getElementById('quiz-mc-arena');
  const matchArena = document.getElementById('quiz-match-arena');

  if (state.quizMode === 'matching') {
    mcArena.hidden = true;
    matchArena.hidden = false;
    startMatchingGame();
    return;
  }

  mcArena.hidden = false;
  matchArena.hidden = true;
  stopMatchingTimer();

  const pool = getQuizPool();
  const target = pool[Math.floor(Math.random() * pool.length)];

  // 決定顯示平假名定片假名
  let useKata = false;
  if (!target.isVocab) {
    if (state.quizScript === 'kata') useKata = true;
    else if (state.quizScript === 'mixed') useKata = Math.random() < 0.5;
    if (state.quizScope === 'confusing-focus' && ['shi', 'tsu', 'so', 'n'].includes(target.id)) {
      useKata = true; // シツソン必考片假名
    }
  }

  // 揀3個干擾項（優先揀同行或同分類）
  const distractors = pool
    .filter(k => k.id !== target.id && k.romaji !== target.romaji)
    .sort((a, b) => {
      const sameRowA = a.row === target.row ? -1 : 0;
      const sameRowB = b.row === target.row ? -1 : 0;
      return sameRowA - sameRowB + (Math.random() - 0.5);
    })
    .slice(0, 3);

  const options = [target, ...distractors].sort(() => Math.random() - 0.5);

  state.quizCurrentQuestion = { target, options, useKata };
  state.quizAnswered = false;

  renderQuizQuestion();
}

function renderQuizQuestion() {
  const { target, options, useKata } = state.quizCurrentQuestion;
  const isVocab = Boolean(target.isVocab);
  const displayChar = isVocab ? target.hira : (useKata ? target.kata : target.hira);
  const scriptLabel = isVocab ? '日文常用句' : (useKata ? '片假名' : '平假名');

  const badgeEl = document.getElementById('q-type-badge');
  const mainEl = document.getElementById('q-question-main');
  const subEl = document.getElementById('q-question-sub');
  const replayBtn = document.getElementById('btn-q-replay-audio');
  const feedbackBox = document.getElementById('q-feedback-box');
  feedbackBox.hidden = true;
  mainEl.classList.toggle('is-vocab', isVocab || state.quizMode === 'romaji-to-kana' && target.romaji.length > 5);

  if (state.quizMode === 'kana-to-romaji') {
    badgeEl.textContent = isVocab ? `${target.rowName} ➔ 廣東話意思` : `${scriptLabel} ➔ 讀音`;
    mainEl.textContent = displayChar;
    subEl.textContent = isVocab ? `呢句日文喺廣東話係咩意思？` : `呢個${scriptLabel}點讀？`;
    replayBtn.style.display = isVocab ? 'inline-flex' : 'none';
  } else if (state.quizMode === 'romaji-to-kana') {
    badgeEl.textContent = isVocab ? `廣東話意思 ➔ 日文` : `讀音 ➔ ${scriptLabel}`;
    mainEl.textContent = isVocab ? `🇭🇰 ${target.romaji}` : target.romaji;
    subEl.textContent = `廣東話諧音：「${target.hkPron || target.romaji}」— 對應邊個${scriptLabel}？`;
    replayBtn.style.display = 'none';
  } else if (state.quizMode === 'audio-to-kana') {
    badgeEl.textContent = `🎧 順風耳聽音揀${scriptLabel}`;
    mainEl.textContent = '🔊';
    subEl.textContent = isVocab ? '聽清楚店員／日本人講咩，揀返正確嘅日文句子！' : '聽清楚日文讀音，揀出正確嘅假名！';
    replayBtn.style.display = 'inline-flex';
    speakJapanese(target.speakText || target.hira);
  }

  const gridEl = document.getElementById('q-options-grid');
  gridEl.innerHTML = options.map(opt => {
    if (state.quizMode === 'kana-to-romaji') {
      return `
        <button class="q-option-btn" data-opt-id="${opt.id}" style="${isVocab ? 'font-size:1.05rem;' : ''}">
          <span>${opt.romaji}</span>
          <small>${opt.hkPron || ''}</small>
        </button>
      `;
    } else {
      const optChar = isVocab ? opt.hira : (useKata ? opt.kata : opt.hira);
      return `
        <button class="q-option-btn jp-font" data-opt-id="${opt.id}" style="${isVocab ? 'font-size:1.1rem;' : 'font-size:2.1rem;'}">
          <span>${optChar}</span>
          ${isVocab && state.quizMode === 'audio-to-kana' ? `<small>🇭🇰 ${opt.romaji}</small>` : ''}
        </button>
      `;
    }
  }).join('');

  gridEl.querySelectorAll('.q-option-btn').forEach(btn => {
    btn.addEventListener('click', () => handleQuizAnswer(btn.getAttribute('data-opt-id')));
  });
}

function handleQuizAnswer(selectedId) {
  if (state.quizAnswered) return;
  state.quizAnswered = true;

  const { target, options } = state.quizCurrentQuestion;
  const isCorrect = selectedId === target.id;
  const chosenItem = options.find(o => o.id === selectedId);

  state.quizTotal++;
  if (isCorrect) {
    state.quizCorrect++;
    state.quizStreak++;
    if (state.quizStreak > state.quizBestStreak) {
      state.quizBestStreak = state.quizStreak;
    }
    state.masteredIds.add(target.id);
    saveState();
    updateHeaderControls();
    playSfx('correct');
  } else {
    state.quizStreak = 0;
    playSfx('wrong');
  }

  speakJapanese(target.speakText || target.hira);
  updateQuizScoreboard();

  // 標示選項顏色
  document.querySelectorAll('.q-option-btn').forEach(btn => {
    btn.disabled = true;
    const id = btn.getAttribute('data-opt-id');
    if (id === target.id) {
      btn.classList.add('correct');
    } else if (id === selectedId && !isCorrect) {
      btn.classList.add('wrong');
    }
  });

  // 顯示廣東話詳細解說
  const feedbackBox = document.getElementById('q-feedback-box');
  const fbTitle = document.getElementById('q-fb-title');
  const fbDetail = document.getElementById('q-fb-detail');

  const answerSummary = target.isVocab
    ? `${target.kata} — 🇭🇰 ${target.romaji}`
    : `${target.hira} / ${target.kata} (${target.romaji})`;

  if (isCorrect) {
    fbTitle.innerHTML = `✅ 勁呀！答啱咗：<strong>${answerSummary}</strong>`;
    fbTitle.style.color = 'var(--success)';
    fbDetail.textContent = target.pronTip || target.mnemonic || `廣東話諧音：${target.hkPron || target.romaji}`;
  } else {
    fbTitle.innerHTML = `❌ 差少少！正確答案係 <strong>${answerSummary}</strong>`;
    fbTitle.style.color = 'var(--danger)';
    const chosenDesc = chosenItem ? `你頭先揀咗「${chosenItem.isVocab ? chosenItem.romaji : `${chosenItem.hira}/${chosenItem.kata} (${chosenItem.romaji})`}」。` : '';
    fbDetail.textContent = `${chosenDesc}${target.pronTip || target.mnemonic || ''}`;
  }

  feedbackBox.hidden = false;
}

function updateQuizScoreboard() {
  document.getElementById('q-streak').textContent = state.quizStreak;
  document.getElementById('q-best-streak').textContent = state.quizBestStreak;
  const acc = state.quizTotal > 0 ? Math.round((state.quizCorrect / state.quizTotal) * 100) : 0;
  document.getElementById('q-accuracy').textContent = state.quizTotal > 0 ? `${acc}%` : '--%';
}

// ==================== 極速配對消消樂 ====================
function stopMatchingTimer() {
  if (state.matchTimerId) {
    clearInterval(state.matchTimerId);
    state.matchTimerId = null;
  }
}

function startMatchingGame() {
  stopMatchingTimer();
  const pool = [...getQuizPool()].sort(() => Math.random() - 0.5).slice(0, 6);

  const cards = [];
  pool.forEach(item => {
    const speakStr = item.speakText || item.hira;
    if (item.isVocab) {
      cards.push({
        uid: `${item.id}-a`,
        pairId: item.id,
        display: item.kata,
        sub: item.rawRomaji,
        speak: speakStr,
        isJp: true,
        isVocab: true
      });
      cards.push({
        uid: `${item.id}-b`,
        pairId: item.id,
        display: `🇭🇰 ${item.romaji}`,
        sub: item.hkPron,
        speak: speakStr,
        isJp: false,
        isVocab: true
      });
    } else {
      cards.push({
        uid: `${item.id}-a`,
        pairId: item.id,
        display: item.hira,
        sub: '平假名',
        speak: speakStr,
        isJp: true
      });
      cards.push({
        uid: `${item.id}-b`,
        pairId: item.id,
        display: state.quizScript === 'hira' ? item.romaji : item.kata,
        sub: state.quizScript === 'hira' ? (item.hkPron || '羅馬音') : `片假名 (${item.romaji})`,
        speak: speakStr,
        isJp: state.quizScript !== 'hira'
      });
    }
  });

  state.matchCards = cards.sort(() => Math.random() - 0.5);
  state.matchSelected = [];
  state.matchPairsLeft = 6;
  state.matchMoves = 0;
  state.matchStartTime = performance.now();

  document.getElementById('match-moves').textContent = '0';
  document.getElementById('match-remaining').textContent = '6';
  document.getElementById('match-timer').textContent = '0.0s';

  state.matchTimerId = setInterval(() => {
    const elapsed = ((performance.now() - state.matchStartTime) / 1000).toFixed(1);
    document.getElementById('match-timer').textContent = `${elapsed}s`;
  }, 100);

  renderMatchingGrid();
}

function renderMatchingGrid() {
  const gridEl = document.getElementById('match-grid');
  gridEl.innerHTML = state.matchCards.map(c => `
    <div class="match-card ${c.isJp ? 'jp-font' : ''}" data-uid="${c.uid}" style="${c.isVocab ? 'font-size:1rem;text-align:center;' : ''}">
      <span>${c.display}</span>
      <small>${c.sub}</small>
    </div>
  `).join('');

  gridEl.querySelectorAll('.match-card').forEach(cardEl => {
    cardEl.addEventListener('click', () => handleMatchCardClick(cardEl));
  });
}

function handleMatchCardClick(cardEl) {
  if (cardEl.classList.contains('matched') || cardEl.classList.contains('selected')) return;
  if (state.matchSelected.length >= 2) return;

  const uid = cardEl.getAttribute('data-uid');
  const cardObj = state.matchCards.find(c => c.uid === uid);
  if (!cardObj) return;

  speakJapanese(cardObj.speak);
  cardEl.classList.add('selected');
  state.matchSelected.push({ cardEl, cardObj });

  if (state.matchSelected.length === 2) {
    state.matchMoves++;
    document.getElementById('match-moves').textContent = state.matchMoves;

    const [first, second] = state.matchSelected;
    if (first.cardObj.pairId === second.cardObj.pairId) {
      playSfx('correct');
      first.cardEl.classList.remove('selected');
      second.cardEl.classList.remove('selected');
      first.cardEl.classList.add('matched');
      second.cardEl.classList.add('matched');
      state.matchSelected = [];
      state.matchPairsLeft--;
      document.getElementById('match-remaining').textContent = state.matchPairsLeft;

      if (state.matchPairsLeft === 0) {
        stopMatchingTimer();
        playSfx('win');
      }
    } else {
      playSfx('wrong');
      first.cardEl.classList.add('mismatch');
      second.cardEl.classList.add('mismatch');
      setTimeout(() => {
        first.cardEl.classList.remove('selected', 'mismatch');
        second.cardEl.classList.remove('selected', 'mismatch');
        state.matchSelected = [];
      }, 600);
    }
  }
}

// ==================== 4. 基礎詞彙及旅遊常用句 ====================
let currentZoomedVocab = null;

function openVocabZoomModal(vocabId) {
  const v = VOCAB_DATA.find(item => item.id === vocabId);
  if (!v) return;
  currentZoomedVocab = v;

  document.getElementById('zoom-jp-text').textContent = v.jp.split('/')[0].trim();
  document.getElementById('zoom-romaji-text').textContent = `${v.furigana} (${v.romaji})`;
  document.getElementById('zoom-hk-meaning').textContent = `🇭🇰 ${v.hkMeaning}`;
  document.getElementById('zoom-hk-pron').textContent = `🗣️ 廣東話諧音：${v.hkPron}`;

  document.getElementById('vocab-zoom-modal').hidden = false;
  speakJapanese(v.jp.split('/')[0].trim(), false);
}

function closeVocabZoomModal() {
  document.getElementById('vocab-zoom-modal').hidden = true;
}

function renderVocab() {
  const grid = document.getElementById('vocab-grid');
  const query = state.vocabSearch.trim().toLowerCase();

  const filtered = VOCAB_DATA.filter(item => {
    if (state.vocabCategory === 'saved' && !state.savedVocabIds.has(item.id)) return false;
    if (state.vocabCategory !== 'all' && state.vocabCategory !== 'saved' && item.category !== state.vocabCategory) return false;

    if (query) {
      const inJp = item.jp.toLowerCase().includes(query) || item.furigana.toLowerCase().includes(query);
      const inRomaji = item.romaji.toLowerCase().includes(query);
      const inHk = item.hkMeaning.toLowerCase().includes(query) || item.hkPron.toLowerCase().includes(query) || item.tip.toLowerCase().includes(query);
      const inStaff = item.staffAsk && (item.staffAsk.jp.toLowerCase().includes(query) || item.staffAsk.hk.toLowerCase().includes(query));
      return inJp || inRomaji || inHk || inStaff;
    }
    return true;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card-panel" style="grid-column:1/-1;text-align:center;padding:2.5rem;color:var(--text-muted);">
      ${state.vocabCategory === 'saved' ? '你仲未收藏任何常用句喎！撳卡片右上角嘅 ⭐ 就可以收藏方便去日本旅行隨時睇。' : '搵唔到符合條件嘅詞彙，試下搜尋其他字眼啦！'}
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map(v => {
    const isStarred = state.savedVocabIds.has(v.id);
    const cleanSpeakJp = v.jp.split('/')[0].trim();
    const staffAskHtml = v.staffAsk
      ? `
        <div class="staff-ask-box">
          <div class="staff-ask-header">
            <span>👂 店員可能會先問你：</span>
            <button class="btn-staff-audio" data-speak-vocab="${v.staffAsk.jp.split('/')[0].trim()}" data-slow="0">🔊 聽店員點問</button>
          </div>
          <div class="staff-ask-jp jp-font">${v.staffAsk.jp}</div>
          <div class="staff-ask-hk">意思：${v.staffAsk.hk}</div>
        </div>
      `
      : '';

    return `
      <div class="vocab-card">
        <div>
          <div class="vocab-card-top">
            <span class="vocab-cat-tag">${v.catName}</span>
            <button class="btn-star-vocab ${isStarred ? 'starred' : ''}" data-star-id="${v.id}" title="收藏呢句">
              ${isStarred ? '⭐' : '☆'}
            </button>
          </div>
          <div class="vocab-jp-main jp-font" style="margin-top:0.45rem;">${v.furigana}</div>
          <div class="vocab-romaji">${v.romaji}</div>
          <div class="vocab-hk-meaning" style="margin-top:0.35rem;">🇭🇰 ${v.hkMeaning}</div>
        </div>

        <div style="display:flex;flex-direction:column;gap:0.55rem;">
          <div class="vocab-hk-pron-box">
            <strong>🗣️ 廣東話諧音速記：</strong>${v.hkPron}
          </div>
          ${staffAskHtml}
          <div class="vocab-tip-text">
            ${v.tip}
          </div>
          <div class="vocab-card-actions">
            <button class="btn btn-primary" data-speak-vocab="${cleanSpeakJp}" data-slow="0">🔊 正常朗讀</button>
            <button class="btn btn-secondary" data-speak-vocab="${cleanSpeakJp}" data-slow="1">🐢 慢速跟讀</button>
            <button class="btn btn-zoom-vocab" data-zoom-id="${v.id}" title="全螢幕放大俾店員或司機睇">📱 放大指俾店員睇</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('[data-speak-vocab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-speak-vocab');
      const isSlow = btn.getAttribute('data-slow') === '1';
      speakJapanese(text, isSlow);
    });
  });

  grid.querySelectorAll('[data-zoom-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      openVocabZoomModal(btn.getAttribute('data-zoom-id'));
    });
  });

  grid.querySelectorAll('[data-star-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-star-id');
      if (state.savedVocabIds.has(id)) {
        state.savedVocabIds.delete(id);
      } else {
        state.savedVocabIds.add(id);
      }
      saveState();
      updateHeaderControls();
      renderVocab();
    });
  });
}

// ==================== 事件綁定與初始化 ====================
function initApp() {
  loadState();
  initVoices();
  updateHeaderControls();

  // 頂部控制掣
  document.getElementById('btn-reset-progress').addEventListener('click', resetProgress);

  document.getElementById('btn-speech-rate').addEventListener('click', () => {
    state.slowSpeech = !state.slowSpeech;
    saveState();
    updateHeaderControls();
  });

  document.getElementById('btn-font-style').addEventListener('click', () => {
    state.serifFont = !state.serifFont;
    saveState();
    updateHeaderControls();
  });

  document.getElementById('btn-theme').addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    saveState();
    updateHeaderControls();
  });

  // 主導航切換
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTab = tab.getAttribute('data-tab');
      state.activeTab = targetTab;
      document.querySelectorAll('.nav-tab').forEach(t => t.classList.toggle('active', t === tab));
      document.querySelectorAll('.view-section').forEach(sec => {
        sec.classList.toggle('active', sec.id === `view-${targetTab}`);
      });

      if (targetTab === 'chart') renderChart();
      if (targetTab === 'flashcards') renderFlashcard();
      if (targetTab === 'quiz' && !state.quizCurrentQuestion) generateQuestion();
      if (targetTab === 'vocab') renderVocab();
    });
  });

  // 1. 圖表分頁控制
  document.querySelectorAll('[data-chart-type]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.chartType = btn.getAttribute('data-chart-type');
      document.querySelectorAll('[data-chart-type]').forEach(b => b.classList.toggle('active', b === btn));
      renderChart();
    });
  });

  document.querySelectorAll('[data-script-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.scriptMode = btn.getAttribute('data-script-mode');
      document.querySelectorAll('[data-script-mode]').forEach(b => b.classList.toggle('active', b === btn));
      renderChart();
    });
  });

  document.getElementById('chk-show-hk').addEventListener('change', e => {
    state.showHkHint = e.target.checked;
    renderChart();
  });

  document.getElementById('chart-search').addEventListener('input', e => {
    state.chartSearch = e.target.value;
    renderChart();
  });

  // Modal 事件
  document.getElementById('btn-modal-close').addEventListener('click', closeKanaModal);
  document.getElementById('kana-modal').addEventListener('click', e => {
    if (e.target.id === 'kana-modal') closeKanaModal();
  });

  document.getElementById('btn-modal-speak-normal').addEventListener('click', () => {
    const item = state.modalList[state.modalIndex];
    if (item) speakJapanese(item.hira, false);
  });

  document.getElementById('btn-modal-speak-slow').addEventListener('click', () => {
    const item = state.modalList[state.modalIndex];
    if (item) speakJapanese(item.hira, true);
  });

  document.getElementById('btn-modal-master').addEventListener('click', () => {
    const item = state.modalList[state.modalIndex];
    if (!item) return;
    if (state.masteredIds.has(item.id)) {
      state.masteredIds.delete(item.id);
    } else {
      state.masteredIds.add(item.id);
      playSfx('correct');
    }
    saveState();
    updateHeaderControls();
    updateModalContent();
    renderChart();
  });

  document.getElementById('btn-modal-prev').addEventListener('click', () => {
    if (state.modalIndex > 0) {
      state.modalIndex--;
      updateModalContent();
      speakJapanese(state.modalList[state.modalIndex].hira);
    }
  });

  document.getElementById('btn-modal-next').addEventListener('click', () => {
    if (state.modalIndex < state.modalList.length - 1) {
      state.modalIndex++;
      updateModalContent();
      speakJapanese(state.modalList[state.modalIndex].hira);
    }
  });

  // 2. 閃卡控制
  document.getElementById('fc-deck-select').addEventListener('change', e => {
    state.fcDeckType = e.target.value;
    buildFlashcardDeck(false);
  });

  document.getElementById('fc-front-mode').addEventListener('change', e => {
    state.fcFrontMode = e.target.value;
    state.fcFlipped = false;
    renderFlashcard();
  });

  document.getElementById('btn-fc-shuffle').addEventListener('click', () => buildFlashcardDeck(true));
  document.getElementById('btn-fc-reset').addEventListener('click', () => buildFlashcardDeck(false));
  document.getElementById('flashcard-3d').addEventListener('click', flipFlashcard);
  document.getElementById('btn-fc-flip').addEventListener('click', flipFlashcard);
  document.getElementById('btn-fc-again').addEventListener('click', () => nextFlashcard(false));
  document.getElementById('btn-fc-know').addEventListener('click', () => nextFlashcard(true));

  document.getElementById('btn-fc-front-audio').addEventListener('click', e => {
    e.stopPropagation();
    const item = state.fcDeck[state.fcIndex];
    if (item) speakJapanese(item.speakText || item.hira);
  });

  document.getElementById('btn-fc-back-audio').addEventListener('click', e => {
    e.stopPropagation();
    const item = state.fcDeck[state.fcIndex];
    if (item) speakJapanese(item.speakText || item.hira);
  });

  // 3. 測驗道場控制
  document.querySelectorAll('.quiz-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.quizMode = btn.getAttribute('data-qmode');
      document.querySelectorAll('.quiz-mode-btn').forEach(b => b.classList.toggle('active', b === btn));
      generateQuestion();
    });
  });

  document.getElementById('quiz-scope').addEventListener('change', e => {
    state.quizScope = e.target.value;
    generateQuestion();
  });

  document.getElementById('quiz-script').addEventListener('change', e => {
    state.quizScript = e.target.value;
    generateQuestion();
  });

  document.getElementById('btn-q-next').addEventListener('click', generateQuestion);
  document.getElementById('btn-q-replay-audio').addEventListener('click', () => {
    if (state.quizCurrentQuestion) {
      const t = state.quizCurrentQuestion.target;
      speakJapanese(t.speakText || t.hira);
    }
  });
  document.getElementById('btn-match-restart').addEventListener('click', startMatchingGame);

  // 4. 詞彙控制
  document.querySelectorAll('[data-vcat]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.vocabCategory = btn.getAttribute('data-vcat');
      document.querySelectorAll('[data-vcat]').forEach(b => b.classList.toggle('active', b === btn));
      renderVocab();
    });
  });

  document.getElementById('vocab-search').addEventListener('input', e => {
    state.vocabSearch = e.target.value;
    renderVocab();
  });

  // 旅行手指指溝通卡 Modal 控制
  document.getElementById('btn-zoom-close').addEventListener('click', closeVocabZoomModal);
  document.getElementById('vocab-zoom-modal').addEventListener('click', e => {
    if (e.target.id === 'vocab-zoom-modal') closeVocabZoomModal();
  });
  document.getElementById('btn-zoom-speak-normal').addEventListener('click', () => {
    if (currentZoomedVocab) speakJapanese(currentZoomedVocab.jp.split('/')[0].trim(), false);
  });
  document.getElementById('btn-zoom-speak-slow').addEventListener('click', () => {
    if (currentZoomedVocab) speakJapanese(currentZoomedVocab.jp.split('/')[0].trim(), true);
  });

  // 全域鍵盤快捷鍵
  window.addEventListener('keydown', e => {
    if (document.body.classList.contains('auth-locked')) return;
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

    const zoomModalOpen = !document.getElementById('vocab-zoom-modal').hidden;
    if (zoomModalOpen) {
      if (e.key === 'Escape') closeVocabZoomModal();
      return;
    }

    const modalOpen = !document.getElementById('kana-modal').hidden;
    if (modalOpen) {
      if (e.key === 'Escape') closeKanaModal();
      if (e.key === 'ArrowLeft') document.getElementById('btn-modal-prev').click();
      if (e.key === 'ArrowRight') document.getElementById('btn-modal-next').click();
      return;
    }

    if (state.activeTab === 'flashcards') {
      if (e.code === 'Space') {
        e.preventDefault();
        flipFlashcard();
      } else if (e.key === 'ArrowLeft') {
        nextFlashcard(false);
      } else if (e.key === 'ArrowRight') {
        nextFlashcard(true);
      } else if (e.key === 'r' || e.key === 'R') {
        const item = state.fcDeck[state.fcIndex];
        if (item) speakJapanese(item.speakText || item.hira);
      }
    }
  });

  // 初始渲染
  renderChart();
  buildFlashcardDeck(false);
  updateQuizScoreboard();
  renderVocab();
}

document.addEventListener('DOMContentLoaded', () => {
  initAuth();
  initApp();
});
