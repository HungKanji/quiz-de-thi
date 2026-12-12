/**
 * QuizForge Main Application Controller (app.js)
 */

(function () {
  'use strict';

  const STORAGE_KEYS = {
    DECKS: 'quizforge_decks_v1',
    PRESET_VER: 'quizforge_preset_ver',
    STATS: 'quizforge_stats_v1',
    THEME: 'quizforge_theme_v1',
    AI_KEY: 'quizforge_gemini_key_v1',
    AI_MODEL: 'quizforge_gemini_model_v1'
  };

  const CURRENT_PRESET_VERSION = 'v6_verified_clean_sync';

  const state = {
    decks: [],
    stats: {}, // deckId -> { attempts, bestScore10, wrongIds: [] }
    selectedDeckId: null,
    subjectFilter: 'all', // 'all' | 'nls' | 'pldc' | 'triet' | 'ktvm' | 'custom'
    activeView: 'deck', // 'import' | 'deck' | 'quiz' | 'result' | 'study'
    showQuestionEditor: true,
    editorShowAll: false,
    allowPresetAnswerEdit: false, // Prevents accidental 1-click overwriting of verified preset answers

    // Clean Study Reader state (Question + Correct Answer only)
    study: {
      subject: 'all', // 'all' | 'nls' | 'pldc' | 'triet' | 'ktvm' | 'custom'
      deckMode: 'grouped', // 'grouped' | 'epu_focus' | 'all_codes' | specific deck.id
      search: '',
      showExp: true,
      maskAnswer: false,
      allExpanded: true
    },

    // Active quiz session
    quiz: null,
    timerInterval: null,
    autoNextTimer: null,
    reviewFilter: 'all',

    // Hands-free Vietnamese Voice Control (Web Speech API + Web Audio DSP Noise Filter & Whisper Booster)
    voice: {
      enabled: false,
      status: 'off', // 'off' | 'starting' | 'listening' | 'error' | 'dictation'
      listening: false,
      sensitivity: localStorage.getItem('qf_voice_sensitivity') || 'boost', // 'whisper' | 'boost' | 'normal' | 'raw'
      startSeq: 0,
      dspTrackUnsupported: false,
      errorMsgHtml: '',
      lastErrorView: '',
      setupTestActive: false,
      recognition: null,
      restartTimer: null,
      startWatchdogTimer: null,
      bareSettleTimer: null,
      dictationSettleTimer: null,
      networkRetryCount: 0,
      abortRetryCount: 0,
      useContinuous: true,
      cooldownUntil: 0,
      handledCounts: new Map(),
      dsp: {
        rawStream: null,
        audioCtx: null,
        highpass: null,
        lowpass: null,
        presence: null,
        analyser: null,
        gateGain: null,
        preGain: null,
        compressor: null,
        destination: null,
        processedTrack: null,
        meterTimer: null,
        noiseFloor: 0.0025,
        holdUntil: 0
      }
    }
  };

  // ==========================================================================
  // Utilities & Formatting
  // ==========================================================================

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Smart mathematical superscript formatter (turns 2X2 + 3Y2 -> 2X² + 3Y², K0,7L0,4 -> K⁰·⁷L⁰·⁴ safely)
   * without touching curve labels like D2, P2, Q2 in "P2 và Q2".
   */
  function formatMathHtml(rawText) {
    let html = escapeHtml(rawText);
    // Exponents with decimal like K0,7 or L0,5
    html = html.replace(/\b([KLXYQ])(0[\,\.]\d+)/g, '$1<sup>$2</sup>');
    // 8x103sp -> 8×10³ sp
    html = html.replace(/(\d+)\s*[xX]\s*103\s*(sp)/g, '$1×10<sup>3</sup> $2');
    // Algebraic squares: 2X2, 3Y2, 0,5Q2
    html = html.replace(/(\d[\,\.]?\d*\s*)([XYQKL])2\b/g, '$1$2<sup>2</sup>');
    // Squares adjacent to +, -, =
    html = html.replace(/([\=\+\-]\s*)([XYQKL])2\b/g, '$1$2<sup>2</sup>');
    html = html.replace(/\b([XYQKL])2(\s*[\+\-\=])/g, '$1<sup>2</sup>$2');
    return html;
  }

  function showToast(msg) {
    const container = $('toastContainer');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      setTimeout(() => el.remove(), 220);
    }, 3000);
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /**
   * Smart option shuffler that protects positional & letter-referenced choices:
   * - Never scrambles questions that reference specific letters/positions ("Cả a và b", "Cả a và c", "Cả 2 phương án trên", "Phương án 1 và 3", or meta options sitting at A/B/C).
   * - For questions whose last option (D) is "Tất cả các đáp án đều đúng / Không phải phương án nào trên / Tất cả đều sai",
   *   shuffles ONLY the substantive options A, B, C and keeps D anchored at the bottom!
   */
  function smartShuffleOptions(opts) {
    if (!Array.isArray(opts) || opts.length <= 1) return opts;

    const fixedOrderMetaRe = /^(?:(?:có\s+thể\s+)?cả\s+(?:2|hai)\s+(?:phương\s+án|đáp\s+án|ý)\s+(?:trên|nêu\s+trên)|(?:cả|bao\s*gồm|gồm|phương\s*án|đáp\s*án|ý)\s+[a-d1-4]\s*(?:,|và|&)\s*[a-d1-4]|(?:bao\s+gồm\s+cả|cả)\s*a\s*,\s*b\s*(?:,|và)?\s*c|không\s+nhất\s+thiết\s+phải\s+như\s+a\s*,\s*b\s*,\s*c)/i;
    const tailAnchorMetaRe = /^(?:(?:tất\s+cả|tất\s+các|các)(?:\s+các)?(?:\s+(?:đáp\s*án|đáp\s+trên|đáp|phương\s*án|ý|chức\s*năng))?(?:\s+(?:trên|nêu\s+trên))?(?:\s+(?:đều\s+)?(?:đúng|sai|không\s+đúng|chưa\s+đúng))?\.?$|cả\s+(?:3|ba)\s+(?:(?:phương|đáp)\s+án\s+(?:trên|đều\s+đúng|đều\s+sai|trên\s+đều\s+sai)|\S+(?:\s+\S+)?\s+trên)|bao\s+gồm\s+các\s+(?:đáp|phương)\s+án|không\s+(?:phải|có|câu)?\s*(?:các\s+)?(?:phương|đáp|câu|ý)?\s*(?:án\s+)?nào(?:\s+(?:nói\s+)?trên)?(?:\s+(?:đúng|sai))?|không\s+phải\s+các\s+(?:phương|đáp)\s+án\s+trên)/i;

    const isMetaText = (raw) => {
      const t = String(raw || '').trim();
      if (t.length > 68) return false;
      return fixedOrderMetaRe.test(t) || tailAnchorMetaRe.test(t);
    };

    // 1. If any option explicitly references letters/numbers or "2 options above", keep exact original order
    if (opts.some(o => String(o.text || '').trim().length <= 68 && fixedOrderMetaRe.test(String(o.text || '').trim()))) {
      return opts;
    }

    // 2. If any non-last option (A/B/C) is a meta-option (e.g. PL2 Câu 232-234), keep exact original order
    const headOpts = opts.slice(0, -1);
    const lastOpt = opts[opts.length - 1];
    if (headOpts.some(o => isMetaText(o.text))) {
      return opts;
    }

    // 3. If the last option (D) is "All of the above / None of the above", shuffle only A..C and keep D anchored!
    if (isMetaText(lastOpt.text)) {
      return [...shuffleArray(headOpts), lastOpt];
    }

    // 4. All options are independent statements -> safe to shuffle all!
    return shuffleArray(opts);
  }

  /**
   * Synchronizes an intentional answer update across all sibling decks (e.g. Chapter deck <-> Full 605/270/200/450 bank)
   * so identical questions never have conflicting answers across decks in localStorage!
   */
  function syncQuestionAnswerAcrossDecks(sourceQ, newOrigLabel) {
    if (!sourceQ || !newOrigLabel || !window.QuizParser) return 0;
    const chosenOpt = (sourceQ.options || []).find(o => o.label === newOrigLabel);
    if (!chosenOpt) return 0;

    const cleanStem = (sourceQ.text || '').replace(/^\[[^\]]+\]\s*/, '');
    const targetStemFp = window.QuizParser.normalizeFingerprint(cleanStem);
    const targetOptSig = (sourceQ.options || [])
      .map(o => window.QuizParser.normalizeOptionText(o.text))
      .sort()
      .join('|');
    const chosenNorm = window.QuizParser.normalizeOptionText(chosenOpt.text);

    let syncedDecks = 0;
    state.decks.forEach(d => {
      (d.questions || []).forEach(q => {
        if (q === sourceQ) return;
        const qCleanStem = (q.text || '').replace(/^\[[^\]]+\]\s*/, '');
        if (window.QuizParser.normalizeFingerprint(qCleanStem) !== targetStemFp) return;
        const qOptSig = (q.options || [])
          .map(o => window.QuizParser.normalizeOptionText(o.text))
          .sort()
          .join('|');
        if (qOptSig !== targetOptSig) return;

        const matchingOpt = (q.options || []).find(
          o => window.QuizParser.normalizeOptionText(o.text) === chosenNorm
        );
        if (matchingOpt && q.answer !== matchingOpt.label) {
          q.answer = matchingOpt.label;
          syncedDecks++;
        }
      });
    });
    return syncedDecks;
  }

  function formatSeconds(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  // ==========================================================================
  // Storage & Initialization
  // ==========================================================================

  function saveDecks() {
    try {
      localStorage.setItem(STORAGE_KEYS.DECKS, JSON.stringify(state.decks));
    } catch (err) {
      console.warn('Lưu localStorage quá dung lượng:', err);
      showToast('⚠️ Bộ nhớ trình duyệt gần đầy, hãy xuất JSON để sao lưu!');
    }
  }

  function saveStats() {
    try {
      localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(state.stats));
    } catch (e) {}
  }

  function getDeckStats(deckId) {
    if (!state.stats[deckId]) {
      state.stats[deckId] = { attempts: 0, bestScore10: null, wrongIds: [] };
    }
    return state.stats[deckId];
  }

  function buildAllPresetDecks() {
    // 1. Build Kinh tế vi mô first so window.QUIZ_KB is created
    const ktvmDecks = typeof window.buildPresetDecksAndKB === 'function'
      ? window.buildPresetDecksAndKB()
      : [];
    // 2. Build Triết học Mác - Lênin (450 câu) & register into window.QUIZ_KB
    const trietDecks = typeof window.buildTrietDecks === 'function'
      ? window.buildTrietDecks()
      : [];
    // 3. Build Pháp luật đại cương (605 câu: 335 câu ĐH + 160 câu PL1 EPU + 110 câu PL2 EPU) & register into window.QUIZ_KB
    const pldcDecks = typeof window.buildPldcDecks === 'function'
      ? window.buildPldcDecks()
      : [];
    // 4. Build Năng lực số (004547 - EPU, 200 câu 5 chương) & register into window.QUIZ_KB
    const nlsDecks = typeof window.buildNlsDecks === 'function'
      ? window.buildNlsDecks()
      : [];
    return [...nlsDecks, ...pldcDecks, ...trietDecks, ...ktvmDecks];
  }

  function loadInitialData() {
    const presets = buildAllPresetDecks();

    try {
      const savedStats = localStorage.getItem(STORAGE_KEYS.STATS);
      if (savedStats) state.stats = JSON.parse(savedStats);
    } catch (e) {}

    try {
      const savedVer = localStorage.getItem(STORAGE_KEYS.PRESET_VER);
      const savedDecks = localStorage.getItem(STORAGE_KEYS.DECKS);
      if (savedDecks) {
        const parsed = JSON.parse(savedDecks);
        if (Array.isArray(parsed) && parsed.length > 0) {
          if (savedVer !== CURRENT_PRESET_VERSION) {
            // Upgrade built-in presets cleanly while preserving any custom user-imported decks!
            const customDecks = parsed.filter(d => !d.isPreset);
            state.decks = [...presets, ...customDecks];
            localStorage.setItem(STORAGE_KEYS.PRESET_VER, CURRENT_PRESET_VERSION);
            saveDecks();
            state.selectedDeckId = presets[0]?.id || state.decks[0]?.id || null;
            return;
          }

          const existingPresetIds = new Set(parsed.map(d => d.presetId).filter(Boolean));
          const existingTitles = new Set(parsed.map(d => d.title));
          const newPresets = presets.filter(
            p => !existingPresetIds.has(p.presetId) && !existingTitles.has(p.title)
          );

          if (newPresets.length > 0) {
            state.decks = [...newPresets, ...parsed];
            localStorage.setItem(STORAGE_KEYS.PRESET_VER, CURRENT_PRESET_VERSION);
            saveDecks();
            state.selectedDeckId = newPresets[0].id;
          } else {
            state.decks = parsed;
            state.selectedDeckId = state.decks[0].id;
          }
          return;
        }
      }
    } catch (e) {}

    state.decks = presets;
    localStorage.setItem(STORAGE_KEYS.PRESET_VER, CURRENT_PRESET_VERSION);
    saveDecks();
    if (state.decks.length > 0) {
      state.selectedDeckId = state.decks[0].id;
    }
  }

  function resetPresetDecks() {
    const presets = buildAllPresetDecks();
    // Keep non-preset user decks, replace preset ones
    const customDecks = state.decks.filter(d => !d.isPreset);
    state.decks = [...customDecks, ...presets];
    localStorage.setItem(STORAGE_KEYS.PRESET_VER, CURRENT_PRESET_VERSION);
    saveDecks();
    state.selectedDeckId = presets[0]?.id || state.decks[0]?.id || null;
    renderSidebar();
    switchView('deck');
    showToast('✅ Đã khôi phục trọn bộ đề gốc (200 câu Năng lực số + 605 câu Pháp luật + 450 câu Triết học + 5 mã đề KT Vi mô)!');
  }

  // ==========================================================================
  // Theme Management
  // ==========================================================================

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
    applyTheme(saved);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    const btn = $('btnThemeToggle');
    if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  // ==========================================================================
  // View Navigation & Sidebar
  // ==========================================================================

  function stopQuizTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    if (state.autoNextTimer) {
      clearTimeout(state.autoNextTimer);
      state.autoNextTimer = null;
    }
  }

  function switchView(viewName, { keepVoice = false } = {}) {
    if (viewName !== 'quiz') {
      stopQuizTimer();
      if (!keepVoice) {
        stopVoiceControl({ silent: true, clearError: true });
      }
    }
    state.activeView = viewName;

    const views = {
      import: $('viewImport'),
      deck: $('viewDeck'),
      quiz: $('viewQuiz'),
      result: $('viewResult'),
      study: $('viewStudy')
    };

    Object.entries(views).forEach(([k, el]) => {
      if (!el) return;
      el.classList.toggle('hidden', k !== viewName);
    });

    $('btnOpenStudy')?.classList.toggle('active-nav', viewName === 'study');

    if (viewName === 'deck') {
      renderDeckDashboard();
    } else if (viewName === 'import') {
      updateLiveImportPreview();
    } else if (viewName === 'study') {
      renderStudyView();
    }
    renderSidebar();
  }

  function getSelectedDeck() {
    return state.decks.find(d => d.id === state.selectedDeckId) || state.decks[0] || null;
  }

  function matchesSubjectFilter(deck, subjFilter) {
    if (subjFilter === 'all') return true;
    const s = `${deck.subject || ''} ${deck.title || ''}`.toLowerCase();
    if (subjFilter === 'nls') return s.includes('năng lực số');
    if (subjFilter === 'pldc') return s.includes('pháp luật');
    if (subjFilter === 'triet') return s.includes('triết');
    if (subjFilter === 'ktvm') return s.includes('kinh tế vi mô');
    if (subjFilter === 'custom') return !deck.isPreset;
    return true;
  }

  function renderSidebar() {
    const listEl = $('deckList');
    const badgeEl = $('deckCountBadge');
    const query = ($('deckSearchInput')?.value || '').trim().toLowerCase();

    const filtered = state.decks.filter(d => {
      if (!matchesSubjectFilter(d, state.subjectFilter)) return false;
      if (!query) return true;
      return (
        d.title.toLowerCase().includes(query) ||
        (d.code && d.code.toLowerCase().includes(query)) ||
        (d.subject && d.subject.toLowerCase().includes(query))
      );
    });

    if (badgeEl) badgeEl.textContent = filtered.length;
    if (!listEl) return;

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="muted small" style="padding:14px;text-align:center">Không tìm thấy bộ đề nào trong mục này.</div>`;
      return;
    }

    listEl.innerHTML = filtered.map(deck => {
      const total = deck.questions.length;
      const withKey = deck.questions.filter(q => !!q.answer).length;
      const st = getDeckStats(deck.id);
      const isActive = state.activeView !== 'import' && deck.id === state.selectedDeckId;
      const scoreTag = st.bestScore10 !== null ? `🏆 ${st.bestScore10.toFixed(1)}đ` : `${withKey}/${total} Đ.án`;

      return `
        <div class="deck-item ${isActive ? 'active' : ''}" data-deck-id="${escapeHtml(deck.id)}">
          <div class="deck-item-title">${escapeHtml(deck.title)}</div>
          <div class="deck-item-meta">
            <span>${total} câu</span>
            <span>${scoreTag}</span>
          </div>
        </div>
      `;
    }).join('');

    listEl.querySelectorAll('.deck-item').forEach(item => {
      item.addEventListener('click', () => {
        if (state.activeView === 'quiz' && !confirm('Bạn đang làm dở bài Quiz. Thoát ra chuyển sang đề khác?')) {
          return;
        }
        state.selectedDeckId = item.dataset.deckId;
        state.editorShowAll = false;
        $('sidebar')?.classList.remove('open');
        switchView('deck');
      });
    });
  }

  // ==========================================================================
  // VIEW 1: SMART IMPORT STUDIO ("Vứt đề vào")
  // ==========================================================================

  function sanitizePastedHtml(rawHtml) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawHtml, 'text/html');
    doc.querySelectorAll('script, style, iframe, object, embed, meta, link').forEach(n => n.remove());
    doc.querySelectorAll('*').forEach(el => {
      [...el.attributes].forEach(attr => {
        if (attr.name.toLowerCase().startsWith('on')) {
          el.removeAttribute(attr.name);
        }
      });
    });
    return doc.body.innerHTML;
  }

  function getImportPreviewDecks() {
    const editor = $('richPasteEditor');
    if (!editor) return [];

    const hasHtmlElements = editor.querySelector('img, b, strong, u, mark, span, p, table, div');
    let structured;
    if (hasHtmlElements) {
      structured = window.QuizParser.htmlToStructuredInput(editor);
    } else {
      structured = { text: editor.innerText || '', images: {} };
    }

    if (!structured.text.trim()) return [];

    return window.QuizParser.parseExamInput({
      text: structured.text,
      images: structured.images,
      answerKeyText: $('quickAnswerKeyInput')?.value || '',
      splitMultiExams: $('chkSplitMultiExams')?.checked ?? true,
      useKnowledgeBase: $('chkUseKnowledgeBase')?.checked ?? true,
      customTitle: $('customDeckTitleInput')?.value || ''
    });
  }

  function updateLiveImportPreview() {
    const statusEl = $('liveParseStatus');
    const btnCreate = $('btnProcessImport');
    if (!statusEl || !btnCreate) return;

    const previewDecks = getImportPreviewDecks();
    if (previewDecks.length === 0) {
      statusEl.innerHTML = `<span class="muted">Chưa nhận diện được câu hỏi — Hãy dán đề có dạng <code>Câu 1... A. ... B. ...</code> hoặc kéo thả file Word (.docx) vào.</span>`;
      btnCreate.disabled = true;
      return;
    }

    const totalQuestions = previewDecks.reduce((acc, d) => acc + d.questions.length, 0);
    const totalWithAnswers = previewDecks.reduce(
      (acc, d) => acc + d.questions.filter(q => !!q.answer).length,
      0
    );
    const totalImages = previewDecks.reduce(
      (acc, d) => acc + d.questions.reduce((s, q) => s + (q.images?.length || 0), 0),
      0
    );

    const missing = totalQuestions - totalWithAnswers;
    const ansBadge = missing === 0
      ? `<span class="badge badge-success">✅ Đủ ${totalWithAnswers}/${totalQuestions} đáp án</span>`
      : `<span class="badge badge-warning">⚠️ Đã có ${totalWithAnswers}/${totalQuestions} đáp án (Còn ${missing} câu có thể tự chọn hoặc dùng AI giải)</span>`;

    statusEl.innerHTML = `
      <div>
        <strong>✨ Đã nhận diện:</strong>
        <span class="badge badge-accent">${previewDecks.length} bộ đề</span>
        <span class="badge badge-accent">${totalQuestions} câu hỏi</span>
        ${totalImages > 0 ? `<span class="badge badge-accent">🖼️ ${totalImages} hình vẽ</span>` : ''}
      </div>
      <div>${ansBadge}</div>
    `;
    btnCreate.disabled = false;
  }

  async function handleDroppedOrSelectedFile(file) {
    if (!file) return;
    const name = file.name.toLowerCase();

    if (name.endsWith('.json')) {
      const text = await file.text();
      importDecksFromJsonString(text);
      return;
    }

    if (name.endsWith('.docx')) {
      if (!window.mammoth) {
        showToast('⚠️ Thư viện đọc .docx chưa tải xong (cần mạng lần đầu), bạn hãy mở file Word và Ctrl+A -> Ctrl+C dán vào ô nhé!');
        return;
      }
      showToast('⏳ Đang đọc file Word (.docx) và trích xuất hình vẽ...');
      try {
        const arrayBuffer = await file.arrayBuffer();
        const result = await window.mammoth.convertToHtml({ arrayBuffer });
        $('richPasteEditor').innerHTML = sanitizePastedHtml(result.value);
        if (!$('customDeckTitleInput').value) {
          $('customDeckTitleInput').value = file.name.replace(/\.docx$/i, '');
        }
        updateLiveImportPreview();
        showToast('✅ Đã nạp thành công nội dung & hình ảnh từ file .docx!');
      } catch (err) {
        console.error(err);
        showToast('❌ Không đọc được file .docx này, hãy thử copy-paste trực tiếp từ Word!');
      }
      return;
    }

    // Plain text / markdown
    const text = await file.text();
    $('richPasteEditor').innerText = text;
    if (!$('customDeckTitleInput').value) {
      $('customDeckTitleInput').value = file.name.replace(/\.(txt|md)$/i, '');
    }
    updateLiveImportPreview();
    showToast(`✅ Đã nạp file ${file.name}`);
  }

  // ==========================================================================
  // VIEW 2: DECK DASHBOARD & INLINE ANSWER EDITOR
  // ==========================================================================

  function renderDeckDashboard() {
    const deck = getSelectedDeck();
    if (!deck) {
      switchView('import');
      return;
    }
    state.selectedDeckId = deck.id;

    const total = deck.questions.length;
    const withAns = deck.questions.filter(q => !!q.answer).length;
    const missingAns = total - withAns;
    const withImg = deck.questions.filter(q => q.images && q.images.length > 0).length;
    const st = getDeckStats(deck.id);

    $('deckHeroTitle').textContent = deck.title;
    $('deckHeroMeta').textContent = `${deck.subject ? deck.subject + ' • ' : ''}Thời gian chuẩn: ${deck.duration || 40} phút`;

    $('deckHeroBadges').innerHTML = `
      ${deck.code ? `<span class="badge badge-accent">Mã đề ${escapeHtml(deck.code)}</span>` : ''}
      <span class="badge ${missingAns === 0 ? 'badge-success' : 'badge-warning'}">
        ${missingAns === 0 ? '✅ Đủ đáp án' : `⚠️ Thiếu ${missingAns} đáp án`}
      </span>
      ${withImg > 0 ? `<span class="badge">🖼️ ${withImg} câu có hình</span>` : ''}
    `;

    // Show AI solve button whenever there are unanswered questions (or always accessible)
    const btnAiSolve = $('btnAiSolveDeck');
    if (btnAiSolve) {
      btnAiSolve.classList.toggle('hidden', missingAns === 0);
      btnAiSolve.textContent = `🤖 Dùng AI tự giải ${missingAns} câu chưa có đáp án`;
    }

    $('deckStatsGrid').innerHTML = `
      <div class="stat-card">
        <div class="stat-label">Tổng số câu hỏi</div>
        <div class="stat-value">${total}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Đã có đáp án</div>
        <div class="stat-value" style="color:${missingAns === 0 ? 'var(--success)' : 'var(--warning)'}">${withAns} / ${total}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Điểm cao nhất</div>
        <div class="stat-value">${st.bestScore10 !== null ? st.bestScore10.toFixed(2) + ' / 10' : '--'}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Câu từng làm sai</div>
        <div class="stat-value" style="color:${st.wrongIds.length ? 'var(--danger)' : 'inherit'}">${st.wrongIds.length}</div>
      </div>
    `;

    $('inputExamMinutes').value = deck.duration || 40;
    renderDeckQuestionEditor(deck);
  }

  function renderDeckQuestionEditor(deck) {
    const container = $('deckQuestionEditorList');
    if (!container) return;
    container.classList.toggle('hidden', !state.showQuestionEditor);
    if (!state.showQuestionEditor) return;

    const lockBtn = $('btnTogglePresetLock');
    const lockHint = $('editorLockHintText');
    const isLockedPreset = Boolean(deck.isPreset && !state.allowPresetAnswerEdit);
    if (lockBtn) {
      lockBtn.classList.toggle('hidden', !deck.isPreset);
      lockBtn.textContent = isLockedPreset ? '🔒 Đang khóa sửa đề gốc' : '🔓 Đang mở sửa đề gốc';
    }
    if (lockHint) {
      lockHint.innerHTML = isLockedPreset
        ? '🔒 Đáp án bộ đề gốc đã thẩm định đang được <strong>khóa bảo vệ</strong> chống bấm nhầm khi cuộn xem (bấm <em>Đang khóa sửa đề gốc</em> nếu muốn chỉnh).'
        : 'Bấm trực tiếp vào nút <strong>A / B / C / D</strong> ở bất kỳ câu nào để đặt hoặc sửa đáp án đúng (tự đồng bộ sang các bộ đề cùng môn).';
    }

    const filterText = ($('questionFilterInput')?.value || '').trim().toLowerCase();
    const statusFilter = $('questionStatusFilter')?.value || 'all';

    const items = deck.questions.filter(q => {
      if (statusFilter === 'missing' && q.answer) return false;
      if (statusFilter === 'has_img' && (!q.images || q.images.length === 0)) return false;
      if (filterText) {
        const hay = `${q.number} ${q.text} ${(q.options || []).map(o => o.text).join(' ')}`.toLowerCase();
        if (!hay.includes(filterText)) return false;
      }
      return true;
    });

    if (items.length === 0) {
      container.innerHTML = `<div class="muted small" style="padding:16px;text-align:center">Không có câu hỏi nào khớp bộ lọc.</div>`;
      return;
    }

    const MAX_INITIAL = 80;
    const shouldSlice = !state.editorShowAll && !filterText && statusFilter === 'all' && items.length > MAX_INITIAL;
    const visibleItems = shouldSlice ? items.slice(0, MAX_INITIAL) : items;

    container.innerHTML = visibleItems.map(q => {
      const imgsHtml = (q.images || [])
        .map(src => `<img src="${src}" class="editor-q-img zoomable-img" alt="Hình câu ${q.number}" />`)
        .join('');

      const optsHtml = (q.options || []).map(opt => {
        const isCorrect = q.answer === opt.label;
        return `
          <button
            type="button"
            class="editor-opt-btn ${isCorrect ? 'is-correct' : ''}"
            data-qid="${escapeHtml(q.id)}"
            data-label="${escapeHtml(opt.label)}"
            title="Bấm để đặt ${opt.label} làm đáp án đúng"
          >
            <span class="opt-letter-pill">${escapeHtml(opt.label)}</span>
            <span>${formatMathHtml(opt.text)}</span>
          </button>
        `;
      }).join('');

      return `
        <div class="editor-q-item">
          <div class="editor-q-top">
            <div class="editor-q-stem">
              <span class="badge badge-accent" style="margin-right:6px">Câu ${q.number}</span>
              ${q.sourceDeck ? `<span class="badge" style="margin-right:6px">${escapeHtml(q.sourceDeck)}</span>` : ''}
              ${formatMathHtml(q.text)}
            </div>
            <span class="badge ${q.answer ? 'badge-success' : 'badge-warning'}">
              ${q.answer ? `Đ.án: ${q.answer}` : 'Chưa gán'}
            </span>
          </div>
          ${imgsHtml}
          <div class="editor-opts-grid">${optsHtml}</div>
          ${q.explanation ? `<div class="muted small" style="margin-top:8px">💡 <em>${formatMathHtml(q.explanation)}</em></div>` : ''}
        </div>
      `;
    }).join('') + (shouldSlice ? `
      <button type="button" id="btnShowAllEditorQs" class="btn btn-secondary full-width" style="margin-top:6px">
        📜 Xem toàn bộ ${items.length} câu hỏi trong bộ đề này
      </button>
    ` : '');

    $('btnShowAllEditorQs')?.addEventListener('click', () => {
      state.editorShowAll = true;
      renderDeckQuestionEditor(deck);
    });

    // Click to set/toggle answer directly (protected against accidental clicks on verified preset decks)
    container.querySelectorAll('.editor-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (deck.isPreset && !state.allowPresetAnswerEdit) {
          showToast('🔒 Bộ đề gốc đang khóa chống bấm nhầm đáp án. Bấm nút "Đang khóa sửa đề gốc" ở góc trên nếu muốn chỉnh!');
          return;
        }
        const qId = btn.dataset.qid;
        const label = btn.dataset.label;
        const targetQ = deck.questions.find(x => x.id === qId);
        if (!targetQ) return;
        targetQ.answer = label;
        const synced = syncQuestionAnswerAcrossDecks(targetQ, label);
        saveDecks();
        renderDeckDashboard();
        renderSidebar();
        showToast(
          synced > 0
            ? `✅ Đã đặt đáp án Câu ${targetQ.number} là ${label} (đã đồng bộ luôn ${synced} bộ đề liên quan)`
            : `✅ Đã đặt đáp án Câu ${targetQ.number} là ${label}`
        );
      });
    });

    bindZoomableImages(container);
  }

  // ==========================================================================
  // VIEW 3: ACTIVE QUIZ ENGINE (Practice & Exam Modes)
  // ==========================================================================

  function startQuizSession({ customQuestions = null, forceMode = null, forceVoice = false } = {}) {
    const deck = getSelectedDeck();
    if (!deck || deck.questions.length === 0) return;

    if (forceVoice && $('chkStartWithVoice')) {
      $('chkStartWithVoice').checked = true;
    }

    const mode = forceMode || document.querySelector('input[name="quizMode"]:checked')?.value || 'practice';
    const doShuffleQ = $('chkShuffleQuestions')?.checked ?? false;
    const doShuffleOpts = $('chkShuffleOptions')?.checked ?? false;
    const autoNext = $('chkAutoNextOnCorrect')?.checked ?? false;
    const limitVal = $('selectQuestionLimit')?.value || 'all';
    const durationMin = Math.max(1, parseInt($('inputExamMinutes')?.value || '40', 10));

    let pool = customQuestions ? [...customQuestions] : [...deck.questions];

    if (!customQuestions) {
      if (limitVal === 'wrong') {
        const wrongSet = new Set(getDeckStats(deck.id).wrongIds);
        const wrongPool = pool.filter(q => wrongSet.has(q.id));
        if (wrongPool.length === 0) {
          showToast('🎉 Bạn chưa có câu làm sai nào trong bộ đề này!');
          return;
        }
        pool = wrongPool;
      } else if (doShuffleQ || limitVal !== 'all') {
        if (doShuffleQ) pool = shuffleArray(pool);
      }

      if (limitVal !== 'all' && limitVal !== 'wrong') {
        const limitNum = parseInt(limitVal, 10);
        if (!doShuffleQ) pool = shuffleArray(pool);
        pool = pool.slice(0, Math.min(limitNum, pool.length));
      }
    }

    const letters = ['A', 'B', 'C', 'D', 'E'];
    const sessionItems = pool.map((origQ, idx) => {
      let opts = (origQ.options || []).map(o => ({
        origLabel: o.label,
        text: o.text
      }));

      if (doShuffleOpts && opts.length > 1) {
        opts = smartShuffleOptions(opts);
      }

      const displayOptions = opts.map((o, i) => ({
        label: letters[i] || o.origLabel,
        origLabel: o.origLabel,
        text: o.text
      }));

      let mappedCorrect = null;
      if (origQ.answer) {
        const hit = displayOptions.find(o => o.origLabel === origQ.answer);
        mappedCorrect = hit ? hit.label : origQ.answer;
      }

      return {
        index: idx,
        origQuestionId: origQ.id,
        origNumber: origQ.number,
        sourceDeck: origQ.sourceDeck || '',
        text: origQ.text,
        images: origQ.images || [],
        options: displayOptions,
        correctLabel: mappedCorrect,
        explanation: origQ.explanation || '',
        userChoice: null,
        flagged: false,
        checkedInPractice: false
      };
    });

    state.quiz = {
      deckId: deck.id,
      deckTitle: deck.title,
      mode, // 'practice' | 'exam'
      autoNext,
      items: sessionItems,
      currentIndex: 0,
      startedAt: Date.now(),
      elapsedSeconds: 0,
      remainingSeconds: durationMin * 60,
      finished: false
    };

    const wantVoice = Boolean(
      forceVoice ||
      ($('chkStartWithVoice')?.checked ?? false) ||
      state.voice.enabled ||
      state.voice.status === 'dictation'
    );
    state.voice.setupTestActive = false;

    switchView('quiz', { keepVoice: wantVoice });
    startQuizTimer();
    renderActiveQuizQuestion();

    if (wantVoice) {
      if (state.voice.enabled && (state.voice.status === 'listening' || state.voice.status === 'starting') && state.voice.recognition) {
        state.voice.handledCounts.clear();
        syncVoiceUI();
        setVoiceHudMessage(
          '🎙️ Đang nghe Câu 1... Hãy nói <strong>"Chọn A / B / C / D"</strong> (hoặc đọc <strong>A, B, C, D</strong>) — Chọn đúng tự qua câu mới!',
          'idle'
        );
      } else if (state.voice.status === 'dictation') {
        syncVoiceUI();
        $('voiceDictationInput')?.focus({ preventScroll: true });
      } else {
        startVoiceControl();
      }
    } else {
      syncVoiceUI();
    }
  }

  function startQuizTimer() {
    stopQuizTimer();
    updateTimerUI();
    state.timerInterval = setInterval(() => {
      if (!state.quiz || state.quiz.finished) return;
      state.quiz.elapsedSeconds++;
      if (state.quiz.mode === 'exam') {
        state.quiz.remainingSeconds--;
        if (state.quiz.remainingSeconds <= 0) {
          state.quiz.remainingSeconds = 0;
          updateTimerUI();
          showToast('⏰ Đã hết thời gian làm bài! Hệ thống tự động nộp bài.');
          finishQuizSession();
          return;
        }
      }
      updateTimerUI();
    }, 1000);
  }

  function updateTimerUI() {
    const qz = state.quiz;
    if (!qz) return;
    const labelEl = $('quizTimerLabel');
    const dispEl = $('quizTimerDisplay');
    if (!dispEl) return;

    if (qz.mode === 'exam') {
      labelEl.textContent = 'Thời gian còn lại';
      dispEl.textContent = formatSeconds(qz.remainingSeconds);
      dispEl.classList.toggle('urgent', qz.remainingSeconds <= 60);
    } else {
      labelEl.textContent = 'Thời gian luyện tập';
      dispEl.textContent = formatSeconds(qz.elapsedSeconds);
      dispEl.classList.remove('urgent');
    }
  }

  function renderActiveQuizQuestion() {
    const qz = state.quiz;
    if (!qz) return;
    const item = qz.items[qz.currentIndex];
    const total = qz.items.length;

    $('quizModeBadge').textContent = qz.mode === 'exam' ? '⏱️ Thi thử' : '⚡ Luyện tập';
    $('quizProgressText').textContent = `Câu ${qz.currentIndex + 1} / ${total}`;

    const srcBadge = $('quizSourceBadge');
    if (item.sourceDeck) {
      srcBadge.textContent = item.sourceDeck;
      srcBadge.classList.remove('hidden');
    } else {
      srcBadge.classList.add('hidden');
    }

    const flagBtn = $('btnFlagQuestion');
    flagBtn.classList.toggle('btn-flagged', item.flagged);
    flagBtn.textContent = item.flagged ? '🚩 Đã gắn cờ' : '🚩 Đặt cờ xem lại';

    const answeredCount = qz.items.filter(i => i.userChoice !== null).length;
    $('quizProgressBar').style.width = `${Math.round(((qz.currentIndex + 1) / total) * 100)}%`;

    $('quizQuestionText').innerHTML = formatMathHtml(item.text);

    const imgWrap = $('quizQuestionImages');
    imgWrap.innerHTML = (item.images || [])
      .map(src => `<img src="${src}" class="zoomable-img" alt="Hình minh họa" title="Bấm để phóng to" />`)
      .join('');
    bindZoomableImages(imgWrap);

    // Render options
    const optsContainer = $('quizOptionsContainer');
    optsContainer.innerHTML = item.options.map((opt, i) => {
      let cls = 'option-card';
      if (qz.mode === 'exam') {
        if (item.userChoice === opt.label) cls += ' selected';
      } else {
        // Practice mode instant grading
        if (item.checkedInPractice) {
          if (item.correctLabel) {
            if (opt.label === item.correctLabel) cls += ' correct';
            else if (opt.label === item.userChoice) cls += ' wrong';
          } else if (opt.label === item.userChoice) {
            cls += ' selected';
          }
        }
      }

      return `
        <button type="button" class="${cls}" data-label="${escapeHtml(opt.label)}">
          <span class="option-key">${escapeHtml(opt.label)}</span>
          <span class="option-text">${formatMathHtml(opt.text)}</span>
        </button>
      `;
    }).join('');

    optsContainer.querySelectorAll('.option-card').forEach(btn => {
      btn.addEventListener('click', () => handleSelectOption(btn.dataset.label));
    });

    renderPracticeFeedback(item);
    renderQuizPalette();
    syncVoiceUI();

    $('btnPrevQuestion').disabled = qz.currentIndex === 0;
    $('btnNextQuestion').textContent = qz.currentIndex === total - 1 ? '🏁 Nộp bài' : 'Câu tiếp →';
  }

  function handleSelectOption(chosenLabel, { fromVoice = false, voiceCmd = null } = {}) {
    const qz = state.quiz;
    if (!qz || qz.finished) return;
    const item = qz.items[qz.currentIndex];

    if (state.autoNextTimer) {
      clearTimeout(state.autoNextTimer);
      state.autoNextTimer = null;
    }

    item.userChoice = chosenLabel;
    const voiceActive = Boolean(fromVoice || isVoiceModeActive());
    const spokenRaw = String(voiceCmd?.raw || '').trim();
    const heardNote = spokenRaw ? ` <span class="muted small">(nghe: "<em>${escapeHtml(spokenRaw)}</em>")</span>` : '';
    const keepDictationFocus = () => {
      if (state.voice.status === 'dictation') {
        $('voiceDictationInput')?.focus({ preventScroll: true });
      }
    };

    if (qz.mode === 'practice') {
      item.checkedInPractice = true;
      renderActiveQuizQuestion();
      keepDictationFocus();

      const isRight = Boolean(item.correctLabel && chosenLabel === item.correctLabel);
      const shouldAutoNext = isRight && (qz.autoNext || voiceActive);

      if (voiceActive) {
        if (isRight) {
          setVoiceHudMessage(
            `🎉 Đã chọn <strong>${escapeHtml(chosenLabel)}</strong>${heardNote} — <strong>Chính xác!</strong> Tự động qua câu tiếp...`,
            'ok'
          );
        } else if (item.correctLabel) {
          setVoiceHudMessage(
            `❌ Đã chọn <strong>${escapeHtml(chosenLabel)}</strong>${heardNote} (Đáp án đúng là <strong>${escapeHtml(item.correctLabel)}</strong>) — Nói <strong>"Chọn ${escapeHtml(item.correctLabel)}"</strong> hoặc <strong>"Câu tiếp"</strong> để qua câu`,
            'warn'
          );
        }
      }

      if (shouldAutoNext) {
        const delayMs = voiceActive ? 700 : 550;
        state.voice.cooldownUntil = Date.now() + delayMs + 120;
        state.autoNextTimer = setTimeout(() => {
          state.autoNextTimer = null;
          if (state.quiz !== qz || qz.finished) return;
          if (qz.currentIndex < qz.items.length - 1) {
            qz.currentIndex++;
            renderActiveQuizQuestion();
            keepDictationFocus();
            if (isVoiceModeActive()) {
              setVoiceHudMessage(
                state.voice.status === 'dictation'
                  ? `⌨️🎙️ Đang chờ giọng nói Câu ${qz.currentIndex + 1}... Đọc <strong>"Chọn A / B / C / D"</strong>`
                  : `🎙️ Đang nghe Câu ${qz.currentIndex + 1}... Nói <strong>"Chọn A / B / C / D"</strong>`,
                'idle'
              );
            }
          } else if (voiceActive) {
            finishQuizSession();
          }
        }, delayMs);
      }
    } else {
      renderActiveQuizQuestion();
      keepDictationFocus();
      if (voiceActive) {
        if (qz.currentIndex < qz.items.length - 1) {
          setVoiceHudMessage(
            `✅ Đã chọn <strong>${escapeHtml(chosenLabel)}</strong> — Đang chuyển sang câu tiếp...`,
            'ok'
          );
          state.voice.cooldownUntil = Date.now() + 750;
          state.autoNextTimer = setTimeout(() => {
            state.autoNextTimer = null;
            if (state.quiz === qz && !qz.finished && qz.currentIndex < qz.items.length - 1) {
              qz.currentIndex++;
              renderActiveQuizQuestion();
              keepDictationFocus();
            }
          }, 650);
        } else {
          setVoiceHudMessage(
            `✅ Đã chọn <strong>${escapeHtml(chosenLabel)}</strong> ở câu cuối — Nói <strong>"Nộp bài"</strong> để chấm điểm`,
            'ok'
          );
        }
      }
    }
  }

  function renderPracticeFeedback(item) {
    const box = $('quizFeedbackBox');
    const qz = state.quiz;
    if (!box || qz.mode !== 'practice' || !item.checkedInPractice) {
      box.classList.add('hidden');
      return;
    }

    box.classList.remove('hidden', 'is-correct', 'is-wrong');

    if (!item.correctLabel) {
      box.innerHTML = `
        <div class="feedback-header">
          <span>⚠️ Câu hỏi này chưa có đáp án gốc trong đề</span>
          <button type="button" id="btnSetCurrentAsAnswer" class="btn btn-secondary btn-sm">
            ✅ Lưu "${item.userChoice}" làm đáp án đúng
          </button>
        </div>
        <div class="muted small">Khi bạn lưu, các lần luyện tập và thi thử sau sẽ tự động chấm theo đáp án này.</div>
      `;
      $('btnSetCurrentAsAnswer')?.addEventListener('click', () => {
        saveAnswerOverrideFromSession(item, item.userChoice);
      });
      return;
    }

    const isRight = item.userChoice === item.correctLabel;
    box.classList.add(isRight ? 'is-correct' : 'is-wrong');

    const overrideLinks = item.options
      .map(o => `<button type="button" class="btn btn-ghost btn-sm btn-override-ans" data-lbl="${o.label}" style="padding:2px 7px">${o.label}</button>`)
      .join('');

    box.innerHTML = `
      <div class="feedback-header">
        <span style="color:${isRight ? 'var(--success)' : 'var(--danger)'}">
          ${isRight ? '🎉 Chính xác!' : `❌ Chưa đúng — Đáp án chuẩn là ${item.correctLabel}`}
        </span>
        <span class="muted small">
          Đặt lại Đ.án: ${overrideLinks}
        </span>
      </div>
      ${item.explanation ? `<div style="margin-top:6px">💡 <strong>Giải thích:</strong> ${formatMathHtml(item.explanation)}</div>` : ''}
    `;

    box.querySelectorAll('.btn-override-ans').forEach(b => {
      b.addEventListener('click', () => saveAnswerOverrideFromSession(item, b.dataset.lbl));
    });
  }

  function saveAnswerOverrideFromSession(sessionItem, newDisplayLabel) {
    const deck = state.decks.find(d => d.id === state.quiz.deckId);
    if (deck?.isPreset && sessionItem.correctLabel && !confirm(`Bộ đề gốc này đã được thẩm định đáp án chuẩn. Bạn có chắc muốn đổi đáp án gốc của câu này sang ${newDisplayLabel}?`)) {
      return;
    }

    sessionItem.correctLabel = newDisplayLabel;
    const optObj = sessionItem.options.find(o => o.label === newDisplayLabel);
    const origLabel = optObj ? optObj.origLabel : newDisplayLabel;

    if (deck) {
      const origQ = deck.questions.find(q => q.id === sessionItem.origQuestionId);
      if (origQ) {
        origQ.answer = origLabel;
        syncQuestionAnswerAcrossDecks(origQ, origLabel);
        saveDecks();
      }
    }
    renderActiveQuizQuestion();
    showToast(`✅ Đã cập nhật và đồng bộ đáp án gốc thành ${origLabel}!`);
  }

  function renderQuizPalette() {
    const qz = state.quiz;
    if (!qz) return;

    const liveEl = $('quizLiveStats');
    if (qz.mode === 'practice') {
      const graded = qz.items.filter(i => i.checkedInPractice && i.correctLabel);
      const right = graded.filter(i => i.userChoice === i.correctLabel).length;
      const wrong = graded.length - right;
      liveEl.innerHTML = `
        <span style="color:var(--success)">✔ Đúng: ${right}</span>
        <span style="color:var(--danger)">✘ Sai: ${wrong}</span>
        <span class="muted">Còn: ${qz.items.length - graded.length}</span>
      `;
    } else {
      const done = qz.items.filter(i => i.userChoice !== null).length;
      liveEl.innerHTML = `
        <span style="color:var(--accent)">Đã chọn: ${done}/${qz.items.length}</span>
        <span class="muted">Cờ: ${qz.items.filter(i => i.flagged).length}</span>
      `;
    }

    const grid = $('quizPaletteGrid');
    grid.innerHTML = qz.items.map((it, idx) => {
      let cls = 'palette-btn';
      if (idx === qz.currentIndex) cls += ' current';
      if (it.flagged) cls += ' flagged';

      if (qz.mode === 'practice' && it.checkedInPractice) {
        if (it.correctLabel) {
          cls += it.userChoice === it.correctLabel ? ' correct' : ' wrong';
        } else {
          cls += ' answered';
        }
      } else if (it.userChoice !== null) {
        cls += ' answered';
      }

      return `<button type="button" class="${cls}" data-idx="${idx}">${idx + 1}</button>`;
    }).join('');

    grid.querySelectorAll('.palette-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        qz.currentIndex = parseInt(btn.dataset.idx, 10);
        renderActiveQuizQuestion();
      });
    });
  }

  // ==========================================================================
  // HANDS-FREE VIETNAMESE VOICE CONTROL (Web Speech API + OS Dictation Fallback)
  // ==========================================================================

  function getSpeechRecognitionCtor() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }

  function getVoiceEnvInfo() {
    const ua = String(navigator.userAgent || '');
    const isFileProtocol = window.location.protocol === 'file:';
    const isInAppWebView = /FBAN|FBAV|Messenger|Zalo|Instagram|TikTok|Line\/|BytedanceWebview/i.test(ua);
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isEdgeOrAltChromium = /\b(Edg|EdgA|EdgiOS|OPR|CocCoc|Brave)\//i.test(ua) || Boolean(navigator.brave);
    return { ua, isFileProtocol, isInAppWebView, isIOS, isEdgeOrAltChromium };
  }

  function isVoiceModeActive() {
    return Boolean(state.voice.enabled || state.voice.status === 'dictation');
  }

  function syncVoiceUI() {
    const status = state.voice.status || 'off';
    const hasLiveDspMeter = Boolean(
      status === 'listening' &&
      state.voice.dsp.processedTrack &&
      state.voice.dsp.processedTrack.readyState === 'live'
    );

    // Sync sensitivity dropdowns
    const sensVal = state.voice.sensitivity || 'boost';
    const quizSensEl = $('voiceSensitivitySelect');
    const setupSensEl = $('setupVoiceSensitivitySelect');
    if (quizSensEl && quizSensEl.value !== sensVal) quizSensEl.value = sensVal;
    if (setupSensEl && setupSensEl.value !== sensVal) setupSensEl.value = sensVal;

    // 1. Quiz View Controls & Banner
    const btn = $('btnVoiceToggle');
    const banner = $('voiceStatusBanner');
    const pulseDot = $('voicePulseDot');
    const meterPill = $('voiceMeterPill');
    const retryBtn = $('btnVoiceRetry');
    const kbBtn = $('btnVoiceKeyboardMode');
    const closeBtn = $('btnVoiceBannerClose');
    const dictBox = $('voiceDictationBox');

    if (btn) {
      btn.classList.remove('is-listening', 'is-starting', 'is-error');
      if (status === 'listening') {
        btn.classList.add('is-listening');
        btn.innerHTML = '🔴 Đang nghe Mic (Tắt)';
      } else if (status === 'starting') {
        btn.classList.add('is-starting');
        btn.innerHTML = '⏳ Đang bật Mic...';
      } else if (status === 'dictation') {
        btn.classList.add('is-listening');
        btn.innerHTML = '⌨️🎙️ Mic Bàn Phím (Tắt)';
      } else if (status === 'error') {
        btn.classList.add('is-error');
        btn.innerHTML = '⚠️ Lỗi Mic — Bấm thử lại';
      } else {
        btn.innerHTML = '🎙️ Bật Mic Giọng Nói';
      }
    }

    const showQuizBanner = Boolean(state.activeView === 'quiz' && status !== 'off');
    if (banner) {
      banner.classList.toggle('hidden', !showQuizBanner);
    }
    if (pulseDot) {
      pulseDot.classList.toggle('is-starting', status === 'starting');
      pulseDot.classList.toggle('is-error', status === 'error');
      pulseDot.classList.toggle('is-dictation', status === 'dictation');
    }
    if (meterPill) {
      meterPill.classList.toggle('hidden', !hasLiveDspMeter);
    }
    if (quizSensEl) {
      quizSensEl.classList.toggle('hidden', status === 'dictation');
    }
    if (retryBtn) {
      retryBtn.classList.toggle('hidden', status !== 'error');
    }
    if (kbBtn) {
      kbBtn.classList.toggle('hidden', status === 'dictation');
    }
    if (closeBtn) {
      closeBtn.classList.toggle('hidden', status !== 'error');
    }
    if (dictBox) {
      dictBox.classList.toggle('hidden', status !== 'dictation');
    }

    // 2. Deck Setup View Test Button & Diagnostic Banner
    const testBtn = $('btnTestVoiceSetup');
    const setupBanner = $('setupVoiceStatusBanner');
    const setupDot = $('setupVoicePulseDot');
    const setupMeterPill = $('setupVoiceMeterPill');
    const setupRetryBtn = $('btnSetupVoiceRetry');
    const setupKbBtn = $('btnSetupVoiceKeyboardMode');

    if (testBtn) {
      testBtn.classList.remove('is-listening', 'is-starting', 'is-error');
      if (state.voice.setupTestActive && status === 'listening') {
        testBtn.classList.add('is-listening');
        testBtn.innerHTML = '🔴 Đang Test Mic (Tắt)';
      } else if (state.voice.setupTestActive && status === 'starting') {
        testBtn.classList.add('is-starting');
        testBtn.innerHTML = '⏳ Đang kết nối Mic...';
      } else if (status === 'error' && state.voice.lastErrorView === 'deck') {
        testBtn.classList.add('is-error');
        testBtn.innerHTML = '⚠️ Lỗi Mic — Thử lại';
      } else {
        testBtn.innerHTML = '🎙️ Bật thử &amp; Test Mic';
      }
    }

    const showSetupBanner = Boolean(
      state.activeView === 'deck' &&
      (state.voice.setupTestActive || (status === 'error' && state.voice.lastErrorView === 'deck'))
    );
    if (setupBanner) {
      setupBanner.classList.toggle('hidden', !showSetupBanner);
    }
    if (setupDot) {
      setupDot.classList.toggle('is-starting', status === 'starting');
      setupDot.classList.toggle('is-error', status === 'error');
    }
    if (setupMeterPill) {
      setupMeterPill.classList.toggle('hidden', !(state.voice.setupTestActive && hasLiveDspMeter));
    }
    if (setupRetryBtn) {
      setupRetryBtn.classList.toggle('hidden', status !== 'error');
    }
    if (setupKbBtn) {
      setupKbBtn.classList.toggle('hidden', status !== 'error');
    }
  }

  function setVoiceHudMessage(htmlMsg, tone = 'idle') {
    const banner = $('voiceStatusBanner');
    const textEl = $('voiceTranscriptText');
    const setupBanner = $('setupVoiceStatusBanner');
    const setupTextEl = $('setupVoiceStatusText');

    if (textEl) textEl.innerHTML = htmlMsg;
    if (setupTextEl && (state.voice.setupTestActive || tone === 'err')) {
      setupTextEl.innerHTML = htmlMsg;
    }

    [banner, setupBanner].forEach(b => {
      if (!b) return;
      b.classList.remove('is-heard-ok', 'is-heard-warn', 'is-heard-err');
      if (tone === 'ok') b.classList.add('is-heard-ok');
      else if (tone === 'warn') b.classList.add('is-heard-warn');
      else if (tone === 'err') b.classList.add('is-heard-err');
    });
  }

  // --------------------------------------------------------------------------
  // Real-Time WebRTC + Web Audio DSP Noise Filter & Whisper Booster Pipeline
  // --------------------------------------------------------------------------

  const VOICE_DSP_PROFILES = {
    whisper: {
      label: 'Siêu nhạy: Thì thầm + Lọc ồn mạnh (4.2x)',
      highpassHz: 135,
      lowpassHz: 4300,
      presenceGainDb: 6.5,
      preGain: 4.2,
      gateOpenRatio: 1.42,
      gateMinRms: 0.0028,
      gateClosedGain: 0.08
    },
    boost: {
      label: 'Lọc tạp âm + Nghe giọng bé (2.8x)',
      highpassHz: 120,
      lowpassHz: 4500,
      presenceGainDb: 4.8,
      preGain: 2.8,
      gateOpenRatio: 1.48,
      gateMinRms: 0.0038,
      gateClosedGain: 0.1
    },
    normal: {
      label: 'Lọc tạp âm chuẩn (1.6x)',
      highpassHz: 110,
      lowpassHz: 4700,
      presenceGainDb: 2.8,
      preGain: 1.6,
      gateOpenRatio: 1.55,
      gateMinRms: 0.005,
      gateClosedGain: 0.15
    },
    raw: {
      label: 'Mic gốc trình duyệt (Tắt DSP)',
      useRaw: true
    }
  };

  function canUseWebAudioDspForSpeech() {
    const env = getVoiceEnvInfo();
    if (env.isIOS) return false; // iOS WebKit requires synchronous 0-arg webkitSpeechRecognition.start()
    if (state.voice.dspTrackUnsupported || state.voice.sensitivity === 'raw') return false;
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') return false;
    if (!(window.AudioContext || window.webkitAudioContext)) return false;

    const SpeechCtor = getSpeechRecognitionCtor();
    if (!SpeechCtor) return false;
    const isNativeCtor = Function.prototype.toString.call(SpeechCtor).includes('[native code]');
    return Boolean(isNativeCtor || window.__QF_FORCE_DSP === true);
  }

  function applyVoiceDspProfileLive() {
    const dsp = state.voice.dsp;
    const prof = VOICE_DSP_PROFILES[state.voice.sensitivity] || VOICE_DSP_PROFILES.boost;
    if (!dsp.audioCtx || prof.useRaw) return;
    const now = dsp.audioCtx.currentTime;
    try {
      dsp.highpass?.frequency.setTargetAtTime(prof.highpassHz, now, 0.02);
      dsp.highpass2?.frequency.setTargetAtTime(prof.highpassHz, now, 0.02);
      dsp.lowpass?.frequency.setTargetAtTime(prof.lowpassHz, now, 0.02);
      dsp.lowpass2?.frequency.setTargetAtTime(prof.lowpassHz, now, 0.02);
      dsp.presence?.gain.setTargetAtTime(prof.presenceGainDb, now, 0.02);
      dsp.preGain?.gain.setTargetAtTime(prof.preGain, now, 0.02);
    } catch (_) {}
  }

  function teardownVoiceDspPipeline() {
    const dsp = state.voice.dsp;
    if (dsp.meterTimer) {
      clearInterval(dsp.meterTimer);
      dsp.meterTimer = null;
    }
    if (dsp.rawStream) {
      try {
        dsp.rawStream.getTracks().forEach(t => t.stop());
      } catch (_) {}
      dsp.rawStream = null;
    }
    if (dsp.processedTrack) {
      try {
        dsp.processedTrack.stop();
      } catch (_) {}
      dsp.processedTrack = null;
    }
    if (dsp.audioCtx) {
      const ctx = dsp.audioCtx;
      dsp.audioCtx = null;
      try {
        ctx.close();
      } catch (_) {}
    }
    dsp.highpass = null;
    dsp.highpass2 = null;
    dsp.lowpass = null;
    dsp.lowpass2 = null;
    dsp.presence = null;
    dsp.analyser = null;
    dsp.gateGain = null;
    dsp.preGain = null;
    dsp.compressor = null;
    dsp.destination = null;
    dsp.noiseFloor = 0;
    dsp.calibrated = false;
    dsp.holdUntil = 0;

    ['voiceLevelFill', 'setupVoiceLevelFill'].forEach(id => {
      const el = $(id);
      if (el) {
        el.style.width = '4%';
        el.classList.remove('is-speaking');
      }
    });
  }

  async function ensureVoiceDspPipeline() {
    const dsp = state.voice.dsp;
    if (dsp.processedTrack && dsp.processedTrack.readyState === 'live' && dsp.audioCtx) {
      if (dsp.audioCtx.state === 'suspended') {
        try {
          await dsp.audioCtx.resume();
        } catch (_) {}
      }
      applyVoiceDspProfileLive();
      return { ok: true, track: dsp.processedTrack };
    }

    teardownVoiceDspPipeline();
    const prof = VOICE_DSP_PROFILES[state.voice.sensitivity] || VOICE_DSP_PROFILES.boost;

    let rawStream;
    try {
      rawStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: { ideal: true },
          noiseSuppression: { ideal: true },
          autoGainControl: { ideal: true },
          voiceIsolation: { ideal: true },
          channelCount: { ideal: 1 },
          sampleRate: { ideal: 48000 }
        }
      });
    } catch (err) {
      const errName = String(err?.name || '').toLowerCase();
      if (errName.includes('notallowed') || errName.includes('permissiondenied')) {
        return { ok: false, fatalCode: 'not-allowed' };
      }
      if (errName.includes('notfound') || errName.includes('devicesnotfound')) {
        return { ok: false, fatalCode: 'audio-capture' };
      }
      // Fallback to browser's default 0-arg SpeechRecognition audio capture
      return { ok: false, fallbackToRaw: true };
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx({ latencyHint: 'interactive' });
      if (ctx.state === 'suspended') {
        try {
          await ctx.resume();
        } catch (_) {}
      }

      const source = ctx.createMediaStreamSource(rawStream);

      // 1. 4th-order (24 dB/oct) High-pass filter cuts PC fan / AC hum / desk rumble (< 120-135 Hz)
      const highpass = ctx.createBiquadFilter();
      highpass.type = 'highpass';
      highpass.frequency.value = prof.highpassHz;
      highpass.Q.value = 0.707;

      const highpass2 = ctx.createBiquadFilter();
      highpass2.type = 'highpass';
      highpass2.frequency.value = prof.highpassHz;
      highpass2.Q.value = 0.707;

      // 2. 4th-order (24 dB/oct) Low-pass filter cuts mic thermal white hiss & keyboard click harmonics (> 4.3-4.7 kHz)
      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = prof.lowpassHz;
      lowpass.Q.value = 0.707;

      const lowpass2 = ctx.createBiquadFilter();
      lowpass2.type = 'lowpass';
      lowpass2.frequency.value = prof.lowpassHz;
      lowpass2.Q.value = 0.707;

      // 3. Vietnamese vocal consonant/formant clarity boost (~2.15 kHz makes whispered A/B/C/D distinct)
      const presence = ctx.createBiquadFilter();
      presence.type = 'peaking';
      presence.frequency.value = 2150;
      presence.Q.value = 1.0;
      presence.gain.value = prof.presenceGainDb;

      // 4. Band-limited speech energy analyser for adaptive noise floor & live level meter
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.35;

      // 5. Soft adaptive noise expander/gate (suppresses steady room hum when silent without hard digital zeroing)
      const gateGain = ctx.createGain();
      gateGain.gain.value = prof.gateClosedGain;

      // 6. Whisper / quiet-voice pre-gain booster (up to 4.2x = +12.5 dB)
      const preGain = ctx.createGain();
      preGain.gain.value = prof.preGain;

      // 7. Soft-knee broadcast speech compressor & anti-clip limiter
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -24;
      compressor.knee.value = 16;
      compressor.ratio.value = 6;
      compressor.attack.value = 0.003;
      compressor.release.value = 0.16;

      const destination = ctx.createMediaStreamDestination();

      source.connect(highpass);
      highpass.connect(highpass2);
      highpass2.connect(lowpass);
      lowpass.connect(lowpass2);
      lowpass2.connect(presence);
      presence.connect(analyser);
      analyser.connect(gateGain);
      gateGain.connect(preGain);
      preGain.connect(compressor);
      compressor.connect(destination);

      const processedTrack = destination.stream.getAudioTracks()[0];
      if (!processedTrack) {
        rawStream.getTracks().forEach(t => t.stop());
        try { ctx.close(); } catch (_) {}
        return { ok: false, fallbackToRaw: true };
      }

      dsp.rawStream = rawStream;
      dsp.audioCtx = ctx;
      dsp.highpass = highpass;
      dsp.highpass2 = highpass2;
      dsp.lowpass = lowpass;
      dsp.lowpass2 = lowpass2;
      dsp.presence = presence;
      dsp.analyser = analyser;
      dsp.gateGain = gateGain;
      dsp.preGain = preGain;
      dsp.compressor = compressor;
      dsp.destination = destination;
      dsp.processedTrack = processedTrack;
      dsp.noiseFloor = 0;
      dsp.calibrated = false;
      dsp.holdUntil = 0;

      const sampleBuf = new Float32Array(analyser.fftSize);
      dsp.meterTimer = setInterval(() => {
        if (!dsp.analyser || !dsp.audioCtx) return;
        const curProf = VOICE_DSP_PROFILES[state.voice.sensitivity] || VOICE_DSP_PROFILES.boost;
        if (curProf.useRaw) return;

        dsp.analyser.getFloatTimeDomainData(sampleBuf);
        let sumSq = 0;
        for (let i = 0; i < sampleBuf.length; i++) {
          sumSq += sampleBuf[i] * sampleBuf[i];
        }
        const rms = Math.sqrt(sumSq / sampleBuf.length);

        // Auto-calibrate ambient noise floor on first active frame, then continuously track steady hum
        // while fast-dropping whenever a quieter gap appears!
        if (!dsp.calibrated && rms > 0) {
          dsp.noiseFloor = Math.min(rms, 0.03);
          dsp.calibrated = true;
        } else if (rms < dsp.noiseFloor) {
          dsp.noiseFloor = rms * 0.72 + dsp.noiseFloor * 0.28;
        } else if (rms < dsp.noiseFloor * 2.2) {
          dsp.noiseFloor = Math.min(0.035, dsp.noiseFloor * 0.92 + rms * 0.08);
        }

        const triggerThresh = Math.max(curProf.gateMinRms, dsp.noiseFloor * curProf.gateOpenRatio);
        if (rms >= triggerThresh) {
          dsp.holdUntil = Date.now() + 360;
        }

        const gateOpen = Date.now() <= dsp.holdUntil;
        const targetGate = gateOpen ? 1.0 : curProf.gateClosedGain;
        try {
          dsp.gateGain.gain.setTargetAtTime(targetGate, dsp.audioCtx.currentTime, gateOpen ? 0.004 : 0.06);
        } catch (_) {}

        const effectiveRms = gateOpen ? rms * curProf.preGain : rms * curProf.gateClosedGain;
        const pct = Math.max(4, Math.min(100, Math.round(Math.pow(Math.min(1, effectiveRms * 5.8), 0.58) * 100)));
        const speakingVisual = gateOpen && rms >= curProf.gateMinRms * 0.85;

        ['voiceLevelFill', 'setupVoiceLevelFill'].forEach(id => {
          const el = $(id);
          if (el) {
            el.style.width = `${pct}%`;
            el.classList.toggle('is-speaking', speakingVisual);
          }
        });
      }, 45);

      return { ok: true, track: processedTrack };
    } catch (_) {
      try {
        rawStream.getTracks().forEach(t => t.stop());
      } catch (e) {}
      teardownVoiceDspPipeline();
      return { ok: false, fallbackToRaw: true };
    }
  }

  function setVoiceSensitivity(nextMode) {
    const mode = VOICE_DSP_PROFILES[nextMode] ? nextMode : 'boost';
    const prevMode = state.voice.sensitivity;
    state.voice.sensitivity = mode;
    localStorage.setItem('qf_voice_sensitivity', mode);
    syncVoiceUI();

    const prof = VOICE_DSP_PROFILES[mode];
    if (!state.voice.enabled) {
      showToast(`🎚️ Đã chọn chế độ Mic: ${prof.label}`);
      return;
    }

    const wasRaw = prevMode === 'raw';
    const isNowRaw = mode === 'raw';
    if (wasRaw !== isNowRaw) {
      // Switch cleanly between Web Audio DSP track and raw browser microphone
      startVoiceControl({ fromSetup: state.activeView === 'deck' && state.voice.setupTestActive });
    } else if (!isNowRaw) {
      applyVoiceDspProfileLive();
    }
    showToast(`🎚️ Đang áp dụng: ${prof.label}`);
  }

  function clearVoiceTimersAndRecognizer({ keepDsp = false } = {}) {
    if (state.voice.restartTimer) {
      clearTimeout(state.voice.restartTimer);
      state.voice.restartTimer = null;
    }
    if (state.voice.startWatchdogTimer) {
      clearTimeout(state.voice.startWatchdogTimer);
      state.voice.startWatchdogTimer = null;
    }
    if (state.voice.bareSettleTimer) {
      clearTimeout(state.voice.bareSettleTimer);
      state.voice.bareSettleTimer = null;
    }
    if (state.voice.dictationSettleTimer) {
      clearTimeout(state.voice.dictationSettleTimer);
      state.voice.dictationSettleTimer = null;
    }
    state.voice.handledCounts.clear();

    if (state.voice.recognition) {
      const rec = state.voice.recognition;
      state.voice.recognition = null;
      rec.onstart = null;
      rec.onend = null;
      rec.onresult = null;
      rec.onerror = null;
      try {
        rec.abort();
      } catch (e) {
        try {
          rec.stop();
        } catch (_) {}
      }
    }

    if (!keepDsp) {
      teardownVoiceDspPipeline();
    }
  }

  function failVoiceWithDiagnostic(htmlMsg) {
    clearVoiceTimersAndRecognizer();
    state.voice.enabled = false;
    state.voice.listening = false;
    state.voice.setupTestActive = false;
    state.voice.status = 'error';
    state.voice.errorMsgHtml = htmlMsg;
    state.voice.lastErrorView = state.activeView;
    syncVoiceUI();
    setVoiceHudMessage(htmlMsg, 'err');
  }

  function activateDictationFallbackMode() {
    clearVoiceTimersAndRecognizer();
    state.voice.enabled = false;
    state.voice.listening = false;
    state.voice.setupTestActive = false;
    state.voice.status = 'dictation';
    state.voice.errorMsgHtml = '';
    syncVoiceUI();
    setVoiceHudMessage(
      '⌨️🎙️ <strong>Chế độ Mic Bàn Phím đang bật:</strong> Bấm <strong>Win + H</strong> (trên Windows PC) hoặc bấm nút <strong>🎙️ trên bàn phím điện thoại</strong> rồi đọc <strong>"Chọn A / B / C / D"</strong> (hoặc đọc A, B, C, D) — Đúng tự qua câu mới!',
      'ok'
    );
    const inp = $('voiceDictationInput');
    if (inp) {
      inp.value = '';
      setTimeout(() => inp.focus({ preventScroll: true }), 20);
    }
  }

  function getActiveQuizOptionsForVoice() {
    if (state.activeView === 'quiz' && state.quiz && !state.quiz.finished) {
      return state.quiz.items[state.quiz.currentIndex]?.options || null;
    }
    return null;
  }

  function handleDictationInputEvent() {
    if (state.voice.status !== 'dictation') return;
    const inp = $('voiceDictationInput');
    if (!inp) return;

    if (state.voice.dictationSettleTimer) {
      clearTimeout(state.voice.dictationSettleTimer);
      state.voice.dictationSettleTimer = null;
    }

    const raw = String(inp.value || '').trim();
    if (!raw) return;

    const ctxOpts = getActiveQuizOptionsForVoice();
    const cmds = parseVietnameseVoiceCommands(raw, ctxOpts);
    if (cmds.length === 0) {
      if (raw.length > 56) {
        inp.value = raw.slice(-24);
      }
      setVoiceHudMessage(
        `⌨️🎙️ Đang nhận chữ: "<em>${escapeHtml(raw)}</em>" — Hãy nói <strong>"Chọn A / B / C / D"</strong>`,
        'idle'
      );
      return;
    }

    const latestCmd = cmds[cmds.length - 1];
    if (cmds.length === 1 && latestCmd.bare) {
      state.voice.dictationSettleTimer = setTimeout(() => {
        state.voice.dictationSettleTimer = null;
        if (state.voice.status !== 'dictation') return;
        const curRaw = String(inp.value || '').trim();
        const settled = parseVietnameseVoiceCommands(curRaw, getActiveQuizOptionsForVoice());
        if (settled.length > 0) {
          inp.value = '';
          executeVoiceCommand(settled[settled.length - 1]);
        }
      }, 250);
      return;
    }

    inp.value = '';
    executeVoiceCommand(latestCmd);
  }

  // --------------------------------------------------------------------------
  // Vietnamese Phonetic, Lisp (giọng ngọng), Slurred (giọng không rõ) &
  // Spoonerism (nói lái) Voice Intent Engine
  // --------------------------------------------------------------------------

  function stripVietToneMarks(str) {
    // Strips the 5 tone marks (huyền, sắc, hỏi, ngã, nặng) while preserving vowel quality (ă, â, ê, ô, ơ, ư) and đ
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300\u0301\u0309\u0303\u0323]/g, '')
      .normalize('NFC')
      .trim();
  }

  // Exact toneless syllable sets (automatically covers all 6 Vietnamese tones!)
  const EXACT_OPTION_TONELESS = {
    A: new Set(['a', 'ah', 'ây', '1', 'môt', 'nhât']),
    B: new Set(['b', 'bê', 'be', 'bi', 'bơ', 'pê', '2', 'hai', 'nhi']),
    C: new Set(['c', 'x', 's', 'xê', 'sê', 'cê', 'xe', 'se', 'xi', 'si', 'see', 'cơ', 'sơ', 'xơ', '3', 'ba']),
    D: new Set(['d', 'đ', 'đê', 'dê', 'đe', 'de', 'đi', 'di', 'dee', 'đơ', 'dơ', '4', 'bôn', 'tư']),
    E: new Set(['e', 'ê', '5', 'năm'])
  };

  // Fuzzy / Lisp (ngọng) / Slurred (không rõ) toneless sets — strictly mutually disjoint across A, B, C, D!
  const FUZZY_OPTION_TONELESS = {
    A: new Set([
      'ha', 'aha', 'aa', 'an', 'am', 'anh', 'ăn', 'âm', 'ân', 'ay',
      'mơt', 'môc', 'muc', 'nhưt'
    ]),
    // Coarticulation after "-n" verbs like "chọn na", "chọn la", "chọn nha", "chọn ta", "chọn ca"
    A_AFTER_VERB: new Set([
      'na', 'la', 'nha', 'ta', 'tha', 'ca', 'ka', 'ga', 'nga', 'ra', 'da', 'đa', 'gia'
    ]),
    // Bilabial/Labiodental (b, p, ph, v, m) + front/mid vowel (ê, e, i, ơ, ây) or fuzzy "hai"
    B: new Set([
      'bây', 'bên', 'bênh', 'bêt', 'bêp', 'bêm', 'bia', 'bim', 'bin', 'bơi',
      'p', 'pe', 'pi', 'pơ', 'phê', 'phe', 'phi', 'phơ',
      'vê', 've', 'vi', 'vơ', 'vây', 'vên', 'vêt',
      'mê', 'me', 'mi', 'mơ', 'mây', 'mên', 'mêt',
      'hay'
    ]),
    // Sibilant/Velar/Palatal (x, s, c, k, kh, gh, ch, tr) + (ê, e, i, uy, ơ) or fuzzy "ba"
    C: new Set([
      'xem', 'xen', 'sen', 'xên', 'sên', 'xêp', 'sêp', 'xet', 'set', 'xin', 'sin', 'xinh', 'sinh', 'xiêc', 'suy', 'xuy',
      'kê', 'ke', 'ki', 'ky', 'kơ', 'khê', 'khe', 'khi', 'khơ', 'ghê', 'ghe', 'ghi',
      'chê', 'che', 'chi', 'chơ', 'trê', 'tre', 'tri', 'trơ',
      'pa', 'tam'
    ]),
    // Alveolar/Dental (đ, d, gi, r, plus lisp t, th, l, n) + (ê, e, i, ơ, ây) or fuzzy "bốn"
    D: new Set([
      'đây', 'đêm', 'đên', 'đêu', 'đêt', 'đinh', 'đin',
      'dây', 'dên', 'dêt', 'dinh',
      'giê', 'gi', 'giơ', 'rê', 're', 'ri', 'rơ',
      'tê', 'te', 'ti', 'tơ', 'thê', 'the', 'thi', 'thơ',
      'lê', 'le', 'li', 'ly', 'lơ', 'nê', 'ne', 'ni', 'nơ',
      'vôn'
    ])
  };

  // Select verbs (exact + lisp/slurred approximations of "chọn / chốt / khoanh / lấy / câu / ý / ô")
  const CORE_SELECT_VERBS_TONELESS = new Set([
    'chon', 'trôn', 'tron', 'chôt', 'trôt', 'khoanh', 'đanh', 'bâm', 'nhân', 'tich', 'tick', 'lây', 'nây',
    'câu', 'y', 'i', 'ô', 'chư', 'sô', 'đap'
  ]);

  const FUZZY_SELECT_VERBS_TONELESS = new Set([
    'don', 'nhon', 'gon', 'bon', 'lon', 'non', 'ron', 'son', 'xon', 'ton', 'con', 'ngon', 'đon',
    'cho', 'tro', 'chô', 'trô', 'chôm', 'chôn', 'cham', 'châm', 'chăn', 'chân', 'chuyên', 'chuân',
    'khoăn', 'vao', 'sang', 'la'
  ]);

  function classifyOptionToken(rawTok, { afterVerb = false } = {}) {
    const rawLower = String(rawTok || '').toLowerCase().trim();
    if (!rawLower) return null;
    if (rawLower === 'bón') return { label: 'D', exact: false };

    const tl = stripVietToneMarks(rawLower);
    for (const lbl of ['A', 'B', 'C', 'D', 'E']) {
      if (EXACT_OPTION_TONELESS[lbl].has(tl)) {
        return { label: lbl, exact: true };
      }
    }
    if (afterVerb && FUZZY_OPTION_TONELESS.A_AFTER_VERB.has(tl)) {
      return { label: 'A', exact: false };
    }
    for (const lbl of ['A', 'B', 'C', 'D']) {
      if (FUZZY_OPTION_TONELESS[lbl].has(tl)) {
        return { label: lbl, exact: false };
      }
    }
    return null;
  }

  function mapSpokenTokenToLabel(rawTok, opts = {}) {
    const hit = classifyOptionToken(rawTok, opts);
    return hit ? hit.label : null;
  }

  function splitVietSyllableToneless(tl) {
    const s = String(tl || '').toLowerCase().trim();
    if (!s || /\d/.test(s)) return null;
    if (s === 'gi') return { onset: 'gi', rhyme: 'i', nucleus: 'i', coda: '' };
    if (s === 'qu') return { onset: 'qu', rhyme: 'u', nucleus: 'u', coda: '' };
    const m = s.match(/^(ngh|ng|nh|ch|tr|th|ph|kh|gh|gi|qu|đ|b|c|d|g|h|k|l|m|n|p|r|s|t|v|x)?([aăâeêioôơuưy]+.*)$/);
    if (!m || !m[2]) return null;
    const onset = m[1] || '';
    const rhyme = m[2];
    const rm = rhyme.match(/^([aăâeêioôơuưy]+)(ch|ng|nh|c|m|n|p|t)?$/);
    if (!rm) return { onset, rhyme, nucleus: rhyme, coda: '' };
    return { onset, rhyme, nucleus: rm[1], coda: rm[2] || '' };
  }

  function normalizeVietOrthography(onset, rhyme) {
    let o = onset;
    const frontVowel = /^[iêey]/.test(rhyme);
    if ((o === 'k' || o === 'c') && frontVowel) o = 'k';
    else if ((o === 'k' || o === 'c') && !frontVowel) o = 'c';
    else if (o === 'gh' && !frontVowel) o = 'g';
    else if (o === 'g' && frontVowel) o = 'gh';
    else if (o === 'ngh' && !frontVowel) o = 'ng';
    else if (o === 'ng' && frontVowel) o = 'ngh';
    return o + rhyme;
  }

  function matchCanonicalTwoWordCommand(tl1, tl2, rawTranscript) {
    const pair = `${tl1} ${tl2}`;
    if (/^(?:câu tiêp|tiêp theo|tiêp tuc|qua câu|sang câu|chuyên câu|câu sau|câu kê|câu mơi|câu khac|bo qua|cho qua|lươt qua|nươt qua|kê tiêp)$/.test(pair)) {
      return { type: 'next', bare: false, tier: 95, raw: rawTranscript };
    }
    if (/^(?:câu trươc|quay lai|quay nai|lui lai|nui nai|nui lai|lui nai|trơ lai|trơ vê)$/.test(pair)) {
      return { type: 'prev', bare: false, tier: 95, raw: rawTranscript };
    }
    if (/^(?:đăt cơ|găn cơ|căm cơ|đanh dâu|bo cơ|gơ cơ)$/.test(pair)) {
      return { type: 'flag', bare: false, tier: 95, raw: rawTranscript };
    }
    if (/^(?:nôp bai|lôp bai|nôp pai|lôp pai|châm điêm|trâm điêm|châm bai|kêt thuc|hoan thanh)$/.test(pair)) {
      return { type: 'submit', bare: false, tier: 95, raw: rawTranscript };
    }
    if (/^(?:tăt mic|tăt micro|dưng mic|ngưng mic)$/.test(pair)) {
      return { type: 'stop_mic', bare: false, tier: 95, raw: rawTranscript };
    }

    if (CORE_SELECT_VERBS_TONELESS.has(tl1)) {
      const optHit = classifyOptionToken(tl2, { afterVerb: true });
      if (optHit) {
        return {
          type: 'option',
          label: optHit.label,
          bare: false,
          tier: optHit.exact ? 100 : 88,
          raw: rawTranscript
        };
      }
    }
    return null;
  }

  function decodeSpoonerismOrReversedPair(w1, w2, rawTranscript) {
    const tl1 = stripVietToneMarks(w1);
    const tl2 = stripVietToneMarks(w2);
    if (!tl1 || !tl2) return null;

    // 1. Reversed word order ("bê chọn", "a chốt", "tiếp câu", "bài nộp", "lại quay")
    const revHit = matchCanonicalTwoWordCommand(tl2, tl1, rawTranscript);
    if (revHit) {
      return { ...revHit, tier: Math.min(revHit.tier, 90), matchedVia: 'spoonerism' };
    }

    const p1 = splitVietSyllableToneless(tl1);
    const p2 = splitVietSyllableToneless(tl2);
    if (!p1 || !p2) return null;

    const candidates = [
      // 2. Classic Vietnamese nói lái: swap rhymes ("chê bọn" -> "chon bê", "cha nọn" -> "chon na", "kiếp tâu" -> "câu tiêp", "nài bộp" -> "nôp bai", "quại lay" -> "quay lai")
      [normalizeVietOrthography(p1.onset, p2.rhyme), normalizeVietOrthography(p2.onset, p1.rhyme)],
      // 3. Swap onsets ("bọn chê" -> "chon bê", "tâu kiếp" -> "câu tiêp")
      [normalizeVietOrthography(p2.onset, p1.rhyme), normalizeVietOrthography(p1.onset, p2.rhyme)],
      // 4. Shifted final consonant / coda ("chọ bên" / "cho bên" -> "chon bê", "chọ xên" -> "chon xê", "chọ đên" -> "chon đê")
      [
        normalizeVietOrthography(p1.onset, p1.nucleus + p2.coda),
        normalizeVietOrthography(p2.onset, p2.nucleus + p1.coda)
      ]
    ];

    for (const [c1, c2] of candidates) {
      const hit = matchCanonicalTwoWordCommand(c1, c2, rawTranscript);
      if (hit) {
        return { ...hit, tier: 86, matchedVia: 'spoonerism' };
      }
    }
    return null;
  }

  function toPhoneticSkeletonWord(word) {
    let w = stripVietToneMarks(word)
      .replace(/[ăâ]/g, 'a')
      .replace(/ê/g, 'e')
      .replace(/[ôơ]/g, 'o')
      .replace(/ư/g, 'u')
      .replace(/y/g, 'i');

    if (!w) return '';
    // Regional / lisp initial consonant equivalences:
    // Note: Convert d/gi/r -> z BEFORE converting đ -> d, because Vietnamese 'd' (/z/) != 'đ' (/ɗ/ alveolar stop)!
    w = w
      .replace(/^ngh/, 'ng')
      .replace(/^gh/, 'g')
      .replace(/^(?:tr|ch)/, 'ch')
      .replace(/^(?:s|x)/, 'x')
      .replace(/^(?:gi|r|d)/, 'z')
      .replace(/đ/g, 'd')
      .replace(/^[ln](?=[aeiou])/, 'n')
      .replace(/^ph/, 'f')
      .replace(/^(?:q|k|c)/, 'k');

    // Regional final consonant mergers (-n/-ng/-nh, -t/-c/-ch)
    w = w
      .replace(/(?:ng|nh)$/, 'n')
      .replace(/(?:ch|c)$/, 't');

    return w;
  }

  function isOneEditAway(a, b) {
    if (a === b) return true;
    const la = a.length;
    const lb = b.length;
    if (Math.abs(la - lb) > 1 || Math.min(la, lb) < 3) return false;
    let i = 0;
    let j = 0;
    let edits = 0;
    while (i < la && j < lb) {
      if (a[i] === b[j]) {
        i++;
        j++;
      } else {
        edits++;
        if (edits > 1) return false;
        if (la > lb) i++;
        else if (lb > la) j++;
        else {
          i++;
          j++;
        }
      }
    }
    if (i < la || j < lb) edits++;
    return edits <= 1;
  }

  function matchSpokenToQuestionOptions(words, rawTranscript, contextOptions) {
    if (!Array.isArray(contextOptions) || contextOptions.length === 0 || words.length === 0) return null;

    let idx = 0;
    let hadSelectPrefix = false;
    while (idx < words.length) {
      const tl = stripVietToneMarks(words[idx]);
      if (
        CORE_SELECT_VERBS_TONELESS.has(tl) ||
        FUZZY_SELECT_VERBS_TONELESS.has(tl) ||
        tl === 'an' || tl === 'phương' || tl === 'cai' || tl === 'thư'
      ) {
        if (CORE_SELECT_VERBS_TONELESS.has(tl) || FUZZY_SELECT_VERBS_TONELESS.has(tl)) {
          hadSelectPrefix = true;
        }
        idx++;
      } else {
        break;
      }
    }

    const contentWords = words.slice(idx);
    if (contentWords.length === 0) return null;
    if (!hadSelectPrefix && contentWords.length < 2) return null;

    const spokenSkel = contentWords.map(toPhoneticSkeletonWord).filter(Boolean);
    if (spokenSkel.length === 0 || (!hadSelectPrefix && spokenSkel.length < 2)) return null;
    const spokenJoined = spokenSkel.join(' ');

    const scored = [];
    for (const opt of contextOptions) {
      const cleanOpt = String(opt.text || '')
        .toLowerCase()
        .normalize('NFC')
        .replace(/[^\p{L}\p{N}\s]/gu, ' ')
        .trim();
      const optWords = cleanOpt.split(/\s+/).filter(Boolean);
      const optSkel = optWords.map(toPhoneticSkeletonWord).filter(Boolean);
      if (optSkel.length === 0) continue;

      let hits = 0;
      const allowShortFuzzy = spokenSkel.length >= 2;
      const minFuzzyLen = allowShortFuzzy ? 3 : 4;
      for (const sw of spokenSkel) {
        if (optSkel.some(ow => ow === sw || (sw.length >= minFuzzyLen && ow.length >= minFuzzyLen && isOneEditAway(sw, ow)))) {
          hits++;
        }
      }

      const spokenCov = hits / spokenSkel.length;
      const optCov = hits / optSkel.length;
      const optJoined = optSkel.join(' ');
      const substrBonus = (spokenJoined.length >= 5 && optJoined.includes(spokenJoined)) ? 0.16 : 0;
      const score = spokenCov * 0.78 + optCov * 0.22 + substrBonus;
      scored.push({ label: opt.label, hits, spokenCov, optCov, score, optLen: optSkel.length });
    }

    if (scored.length === 0) return null;
    scored.sort((a, b) => b.score - a.score);
    const best = scored[0];
    const second = scored[1] || { score: 0 };

    const enoughHits = best.hits >= 2 || (hadSelectPrefix && best.hits >= 1 && best.optLen <= 3);
    if (best.spokenCov >= 0.75 && enoughHits && (best.score - second.score) >= 0.22) {
      return {
        type: 'option',
        label: best.label,
        bare: false,
        tier: 74,
        matchedVia: 'content',
        raw: rawTranscript
      };
    }
    return null;
  }

  function parseVietnameseVoiceCommands(rawTranscript, contextOptions = null) {
    let s = String(rawTranscript || '')
      .toLowerCase()
      .normalize('NFC')
      // Split glued letter+digit like "câu1", "ô2", "ý3", "đápán", "phươngán"
      .replace(/([\p{L}])(\d)/gu, '$1 $2')
      .replace(/(\d)([\p{L}])/gu, '$1 $2')
      .replace(/đápán/g, 'đáp án')
      .replace(/phươngán/g, 'phương án')
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (!s) return [];

    // Strip leading hesitation fillers ("ờm...", "ừm...", "ờ...", "ừ...") when followed by actual words
    s = s.replace(/^(?:ờm|ừm|ờ|ừ|hmm|hm)+\s+/i, '').trim();
    if (!s) return [];

    const words = s.split(' ').filter(Boolean);
    const tlWords = words.map(stripVietToneMarks);
    const cmds = [];

    const TRAILING_PARTICLES = new Set(['đi', 'nhe', 'nha', 'nao', 'luôn', 'ngay', 'thôi', 'nhi']);
    const FILLER_NOUNS = new Set(['đap', 'phương', 'an', 'câu', 'y', 'i', 'ô', 'chư', 'sô', 'thư', 'cai', 'la']);

    // 1. Left-to-right token scanner (handles multi-command bursts, ngọng l/n, ch/tr, s/x, fuzzy verbs, and spoonerisms)
    let i = 0;
    while (i < words.length) {
      const tl1 = tlWords[i];
      const tl2 = tlWords[i + 1] || '';
      const tl3 = tlWords[i + 2] || '';
      const tri = `${tl1} ${tl2} ${tl3}`.trim();
      const bi = `${tl1} ${tl2}`.trim();

      // 1a. 3-word navigation phrases
      if (/^(?:câu tiêp theo|vê câu trươc|lai câu trươc|kêt thuc bai|hoan thanh bai|tăt giong noi)/.test(tri)) {
        if (tri.startsWith('câu tiêp')) cmds.push({ type: 'next', bare: false, tier: 100, raw: rawTranscript });
        else if (tri.includes('trươc')) cmds.push({ type: 'prev', bare: false, tier: 100, raw: rawTranscript });
        else if (tri.includes('bai')) cmds.push({ type: 'submit', bare: false, tier: 100, raw: rawTranscript });
        else cmds.push({ type: 'stop_mic', bare: false, tier: 100, raw: rawTranscript });
        i += 3;
        if (i < words.length && TRAILING_PARTICLES.has(tlWords[i])) i++;
        continue;
      }

      // 1b. 2-word navigation phrases (including ngọng l/n: "lộp bài", "quay nại", "nùi nại", "trấm điểm", "nướt qua")
      const navTwoHit = tl2 ? matchCanonicalTwoWordCommand(tl1, tl2, rawTranscript) : null;
      if (navTwoHit && navTwoHit.type !== 'option') {
        cmds.push({ ...navTwoHit, tier: 100 });
        i += 2;
        if (i < words.length && TRAILING_PARTICLES.has(tlWords[i])) i++;
        continue;
      }

      // 1c. Core Select Verb ("chọn", "chốt", "khoanh", "đáp án", "phương án", "câu", "ý"...) + optional filler nouns + target option
      const isMultiWordSelectHeader = (tl1 === 'đap' && (tl2 === 'an' || tl2 === 'ban')) || (tl1 === 'phương' && tl2 === 'an');
      const isCoreVerb = CORE_SELECT_VERBS_TONELESS.has(tl1) || isMultiWordSelectHeader;

      if (isCoreVerb) {
        let k = i + (isMultiWordSelectHeader ? 2 : 1);
        while (k < words.length - 1 && FILLER_NOUNS.has(tlWords[k])) {
          k++;
        }
        if (k < words.length) {
          const optHit = classifyOptionToken(words[k], { afterVerb: true });
          if (optHit) {
            cmds.push({
              type: 'option',
              label: optHit.label,
              bare: false,
              tier: optHit.exact ? 100 : 88,
              raw: rawTranscript
            });
            i = k + 1;
            continue;
          }
        }
      }

      // 1d. Spoonerisms (nói lái) & Reversed 2-word commands ("chê bọn", "bọn chê", "chọ bên", "cha nọn", "bê chọn", "kiếp tâu", "nài bộp", "quại lay")
      // Runs BEFORE fuzzy verbs so "bọn chê" decodes to exact "chọn bê" (B) rather than fuzzy "bọn" + "chê" (C)!
      if (tl2 && words.length <= 5) {
        const spoonHit = decodeSpoonerismOrReversedPair(words[i], words[i + 1], rawTranscript);
        if (spoonHit) {
          cmds.push(spoonHit);
          i += 2;
          continue;
        }
      }

      // 1e. Fuzzy / Slurred Select Verb ("dọn", "nhọn", "bọn", "còn", "cho"...) + optional filler nouns + target option
      const isFuzzyVerb = !isCoreVerb && words.length <= 5 && FUZZY_SELECT_VERBS_TONELESS.has(tl1);
      if (isFuzzyVerb) {
        let k = i + 1;
        while (k < words.length - 1 && FILLER_NOUNS.has(tlWords[k])) {
          k++;
        }
        if (k < words.length) {
          const optHit = classifyOptionToken(words[k], { afterVerb: true });
          if (optHit) {
            cmds.push({
              type: 'option',
              label: optHit.label,
              bare: false,
              tier: optHit.exact ? 85 : 78,
              raw: rawTranscript
            });
            i = k + 1;
            continue;
          }
        }
      }

      // 1f. 1-word navigation commands ("next", "nếch", "back") or "tiếp đi" / "qua đi"
      if (/^(?:next|nêch|net)$/.test(tl1) || ((tl1 === 'tiêp' || tl1 === 'qua') && TRAILING_PARTICLES.has(tl2))) {
        cmds.push({ type: 'next', bare: false, tier: 92, raw: rawTranscript });
        i += TRAILING_PARTICLES.has(tl2) ? 2 : 1;
        continue;
      }
      if (tl1 === 'back') {
        cmds.push({ type: 'prev', bare: false, tier: 92, raw: rawTranscript });
        i += 1;
        continue;
      }

      i++;
    }

    if (cmds.length > 0) return cmds;

    // 2. Match spoken words against the current question's actual option texts (with giọng ngọng phonetic skeleton!)
    if (contextOptions) {
      const contentMatch = matchSpokenToQuestionOptions(words, rawTranscript, contextOptions);
      if (contentMatch) return [contentMatch];
    }

    // 3. Bare 1-syllable (or 1-syllable + polite particle like "bê nhé", "xê nha", "đê luôn", "tiếp") commands
    let bareCandidateWord = null;
    if (words.length === 1) {
      bareCandidateWord = words[0];
    } else if (words.length === 2 && new Set(['nhe', 'nha', 'nao', 'luôn', 'ngay', 'thôi', 'nhi']).has(tlWords[1])) {
      bareCandidateWord = words[0];
    }

    if (bareCandidateWord) {
      const bTl = stripVietToneMarks(bareCandidateWord);
      if (bTl === 'tiêp' || bTl === 'qua') {
        return [{ type: 'next', bare: true, tier: 62, raw: rawTranscript }];
      }
      const bareHit = classifyOptionToken(bareCandidateWord, { afterVerb: false });
      if (bareHit) {
        return [{
          type: 'option',
          label: bareHit.label,
          bare: true,
          tier: bareHit.exact ? 64 : 54,
          raw: rawTranscript
        }];
      }
    }

    return [];
  }

  function pickBestCommandsFromRecognitionResult(res, contextOptions = null) {
    if (!res || !res.length) return { cmds: [], transcript: '' };
    let bestCmds = [];
    let bestScore = -Infinity;
    let bestTranscript = res[0]?.transcript || '';

    for (let a = 0; a < res.length; a++) {
      const t = String(res[a]?.transcript || '');
      const parsed = parseVietnameseVoiceCommands(t, contextOptions);
      if (parsed.length === 0) continue;
      const topTier = parsed[parsed.length - 1].tier || 60;
      const rankPenalty = a * 3;
      const score = topTier - rankPenalty;
      if (score > bestScore) {
        bestScore = score;
        bestCmds = parsed;
        bestTranscript = t;
      }
    }

    return { cmds: bestCmds, transcript: bestTranscript };
  }

  function executeVoiceCommand(cmd) {
    if (!isVoiceModeActive() || state.activeView !== 'quiz' || !state.quiz || state.quiz.finished) return;
    const qz = state.quiz;

    // Ignore trailing echoes while auto-advancing to the next question
    if (Date.now() < state.voice.cooldownUntil || state.autoNextTimer) {
      return;
    }

    const curItem = qz.items[qz.currentIndex];
    const spokenClean = escapeHtml(String(cmd.raw || '').trim());

    if (cmd.type === 'option') {
      const targetOpt = curItem.options.find(o => o.label === cmd.label);
      if (!targetOpt) return;
      handleSelectOption(targetOpt.label, { fromVoice: true, voiceCmd: cmd });
      return;
    }

    if (cmd.type === 'next') {
      if (qz.currentIndex < qz.items.length - 1) {
        qz.currentIndex++;
        renderActiveQuizQuestion();
        if (state.voice.status === 'dictation') $('voiceDictationInput')?.focus({ preventScroll: true });
        setVoiceHudMessage(`🎙️ Nghe: "<em>${spokenClean}</em>" ➔ Đã chuyển sang <strong>Câu ${qz.currentIndex + 1}</strong>`, 'ok');
      } else {
        setVoiceHudMessage(`🎙️ Đang ở câu cuối — Nói <strong>"Nộp bài"</strong> nếu muốn kết thúc`, 'warn');
      }
      return;
    }

    if (cmd.type === 'prev') {
      if (qz.currentIndex > 0) {
        qz.currentIndex--;
        renderActiveQuizQuestion();
        if (state.voice.status === 'dictation') $('voiceDictationInput')?.focus({ preventScroll: true });
        setVoiceHudMessage(`🎙️ Nghe: "<em>${spokenClean}</em>" ➔ Quay lại <strong>Câu ${qz.currentIndex + 1}</strong>`, 'ok');
      }
      return;
    }

    if (cmd.type === 'flag') {
      curItem.flagged = !curItem.flagged;
      renderActiveQuizQuestion();
      if (state.voice.status === 'dictation') $('voiceDictationInput')?.focus({ preventScroll: true });
      setVoiceHudMessage(
        `🎙️ Nghe: "<em>${spokenClean}</em>" ➔ ${curItem.flagged ? '🚩 Đã đặt cờ câu này' : 'Đã bỏ cờ câu này'}`,
        'ok'
      );
      return;
    }

    if (cmd.type === 'submit') {
      finishQuizSession();
      return;
    }

    if (cmd.type === 'stop_mic') {
      stopVoiceControl({ clearError: true });
      showToast('🎙️ Đã tắt Mic chọn đáp án.');
    }
  }

  function launchSpeechRecognizerInstance({ isInitialStart = false } = {}) {
    const SpeechCtor = getSpeechRecognitionCtor();
    const env = getVoiceEnvInfo();
    if (!SpeechCtor) return false;

    if (state.voice.recognition) {
      const oldRec = state.voice.recognition;
      state.voice.recognition = null;
      oldRec.onstart = null;
      oldRec.onend = null;
      oldRec.onresult = null;
      oldRec.onerror = null;
      try {
        oldRec.abort();
      } catch (e) {}
    }

    const rec = new SpeechCtor();
    rec.lang = 'vi-VN';
    rec.interimResults = true;
    rec.continuous = env.isIOS ? false : Boolean(state.voice.useContinuous);
    if (!env.isIOS) {
      try {
        rec.maxAlternatives = 10;
      } catch (e) {}
    }
    state.voice.recognition = rec;
    state.voice.handledCounts.clear();

    rec.onstart = () => {
      if (state.voice.recognition !== rec) return;
      if (state.voice.startWatchdogTimer) {
        clearTimeout(state.voice.startWatchdogTimer);
        state.voice.startWatchdogTimer = null;
      }
      const prevStatus = state.voice.status;
      state.voice.listening = true;
      state.voice.status = 'listening';
      state.voice.abortRetryCount = 0;
      state.voice.handledCounts.clear();
      syncVoiceUI();

      if (state.activeView === 'deck' && state.voice.setupTestActive) {
        setVoiceHudMessage(
          '🟢 <strong>Mic đã bật &amp; hỗ trợ cả giọng nói nhanh / ngọng / nói lái!</strong> Thử nói <strong>"Chọn A"</strong> để test, hoặc bấm <strong>"▶️ Bắt đầu làm Quiz"</strong> bên dưới!',
          'ok'
        );
      } else if (prevStatus === 'starting' || prevStatus === 'error' || isInitialStart) {
        setVoiceHudMessage(
          '🎙️ Đang nghe... Nói <strong>"Chọn A / B / C / D"</strong>, đọc <strong>A, B, C, D</strong> hoặc <strong>đọc nội dung đáp án</strong> — Đúng tự qua câu mới!',
          'idle'
        );
      }
    };

    rec.onresult = (event) => {
      if (state.voice.recognition !== rec || !state.voice.enabled) return;
      state.voice.networkRetryCount = 0;
      state.voice.abortRetryCount = 0;

      // Live Mic Test mode on Deck Setup View
      if (state.activeView === 'deck' && state.voice.setupTestActive) {
        const lastRes = event.results[event.results.length - 1];
        const picked = pickBestCommandsFromRecognitionResult(lastRes, null);
        const rawHeard = String(picked.transcript || lastRes?.[0]?.transcript || '').trim();
        if (picked.cmds.length > 0) {
          const cmd = picked.cmds[picked.cmds.length - 1];
          const desc = cmd.type === 'option' ? `Chọn đáp án ${cmd.label}` : cmd.type.toUpperCase();
          setVoiceHudMessage(
            `🎉 <strong>Mic bắt giọng cực chuẩn!</strong> Vừa nghe: "<em>${escapeHtml(rawHeard)}</em>" ➔ Hiểu là: <strong>${escapeHtml(desc)}</strong>. Bấm <strong>"▶️ Bắt đầu làm Quiz"</strong> để chiến ngay!`,
            'ok'
          );
        } else if (rawHeard) {
          setVoiceHudMessage(
            `🎙️ <strong>Mic thu âm tốt!</strong> Đang nghe: "<em>${escapeHtml(rawHeard)}</em>" — Thử nói <strong>"Chọn A / B / C / D"</strong> nhé!`,
            'ok'
          );
        }
        return;
      }

      if (state.activeView !== 'quiz' || !state.quiz) return;
      const ctxOpts = getActiveQuizOptionsForVoice();

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        const prevEntry = state.voice.handledCounts.get(i) || null;

        const picked = pickBestCommandsFromRecognitionResult(res, ctxOpts);
        const matchedCmds = picked.cmds;
        const firstTranscript = picked.transcript || (res[0] ? res[0].transcript : '');

        if (matchedCmds.length === 0) {
          const preview = String(firstTranscript || '').trim();
          const previewWords = preview ? preview.split(/\s+/).length : 0;
          // Cancel pending bare-letter interim timer ONLY if the user kept speaking a >= 3-word non-command sentence;
          // do NOT cancel if Google's LM merely mutated a 1-syllable interim letter ("bê") into a 1-word non-command ("quê")!
          if (previewWords >= 3 && state.voice.bareSettleTimer) {
            clearTimeout(state.voice.bareSettleTimer);
            state.voice.bareSettleTimer = null;
          }
          if (preview && !state.voice.bareSettleTimer && Date.now() >= state.voice.cooldownUntil && !state.autoNextTimer) {
            setVoiceHudMessage(
              `🎙️ Đang nghe: "<em>${escapeHtml(preview)}</em>" — Nói <strong>"Chọn A / B / C / D"</strong> hoặc đọc nội dung đáp án`,
              'idle'
            );
          }
          continue;
        }

        // We have a valid command match -> supersede any older pending bare timer
        if (state.voice.bareSettleTimer) {
          clearTimeout(state.voice.bareSettleTimer);
          state.voice.bareSettleTimer = null;
        }

        const cmdSig = matchedCmds.map(c => `${c.type}:${c.label || ''}`).join('|');
        const hasOnlyBare = matchedCmds.length === 1 && matchedCmds[0].bare;

        if (hasOnlyBare && !res.isFinal) {
          const bareCmd = matchedCmds[0];
          const resIdx = i;
          state.voice.bareSettleTimer = setTimeout(() => {
            state.voice.bareSettleTimer = null;
            const curPrev = state.voice.handledCounts.get(resIdx);
            if (!curPrev || curPrev.sig !== cmdSig || curPrev.wasFinal) {
              state.voice.handledCounts.set(resIdx, { sig: cmdSig, wasFinal: false });
              executeVoiceCommand(bareCmd);
            }
          }, 220);
          continue;
        }

        const isReusedSingleSlot = Boolean(prevEntry && prevEntry.wasFinal && (!res.isFinal || event.results.length === 1));
        const shouldExecute = !prevEntry || prevEntry.sig !== cmdSig || isReusedSingleSlot;

        state.voice.handledCounts.set(i, { sig: cmdSig, wasFinal: Boolean(res.isFinal) });
        if (shouldExecute) {
          executeVoiceCommand(matchedCmds[matchedCmds.length - 1]);
        }
      }
    };

    rec.onerror = (event) => {
      if (state.voice.recognition !== rec) return;
      if (state.voice.startWatchdogTimer) {
        clearTimeout(state.voice.startWatchdogTimer);
        state.voice.startWatchdogTimer = null;
      }

      const err = String(event?.error || '').toLowerCase();
      if (err === 'no-speech') {
        // Normal silence while user reads the question -> let onend auto-continue silently
        return;
      }

      if (err === 'aborted') {
        if (!state.voice.enabled) return;
        state.voice.abortRetryCount++;
        if (state.voice.abortRetryCount > 2) {
          failVoiceWithDiagnostic(
            '❌ Phiên thu âm Micro bị ngắt liên tục (<code>aborted</code> — có thể tab hoặc ứng dụng khác đang chiếm Micro). Hãy đóng tab khác đang dùng Mic rồi bấm <strong>🔄 Thử bật lại Mic</strong> (hoặc dùng <strong>⌨️🎙️ Mic Bàn Phím</strong>).'
          );
        }
        return;
      }

      if (err === 'network') {
        if (state.voice.networkRetryCount < 1) {
          state.voice.networkRetryCount++;
          state.voice.useContinuous = false;
          return;
        }
        if (env.isEdgeOrAltChromium) {
          failVoiceWithDiagnostic(
            '❌ Trình duyệt <strong>Edge / Brave / Cốc Cốc</strong> chặn máy chủ Google Speech của Web (lỗi <code>network</code>).<br>👉 <strong>Cách 1 (Khuyên dùng):</strong> Mở link bằng <strong>Google Chrome</strong> (trên PC/Android) hoặc <strong>Safari</strong> (trên iPhone).<br>👉 <strong>Cách 2 (Dùng ngay tại đây):</strong> Bấm nút <strong>"⌨️🎙️ Mic Bàn Phím"</strong> bên phải rồi nhấn <strong>Windows + H</strong> để đọc đáp án!'
          );
        } else {
          failVoiceWithDiagnostic(
            '❌ Không kết nối được máy chủ nhận diện giọng nói (lỗi <code>network</code>). Hãy kiểm tra mạng Internet (tắt VPN/AdBlock nếu có), mở bằng <strong>Google Chrome / Safari</strong>, hoặc bấm <strong>"⌨️🎙️ Mic Bàn Phím"</strong> bên phải!'
          );
        }
        return;
      }

      if (err === 'audio-capture') {
        failVoiceWithDiagnostic(
          '❌ Không tìm thấy thiết bị Micro thu âm (<code>audio-capture</code>)!<br>👉 Nếu bạn đang ngồi <strong>PC bàn</strong>: Hãy cắm <strong>tai nghe có Mic / dây Mic rời</strong> và kiểm tra <em>Windows Settings ➔ System ➔ Sound ➔ Input</em> đã nhận Micro chưa, rồi bấm <strong>🔄 Thử bật lại Mic</strong>.'
        );
        return;
      }

      if (err === 'not-allowed') {
        if (env.isFileProtocol) {
          failVoiceWithDiagnostic(
            '❌ Bạn đang mở file trực tiếp trên ổ cứng (<code>file://</code>) nên trình duyệt khóa quyền Micro.<br>👉 Hãy mở qua link web <a href="https://hungkanji.github.io/quiz-de-thi/" target="_blank" rel="noopener">hungkanji.github.io/quiz-de-thi</a> (hoặc chạy qua <code>localhost</code>) để bật Mic!'
          );
        } else {
          failVoiceWithDiagnostic(
            '❌ Quyền Micro đang bị chặn (<code>not-allowed</code>)!<br>👉 Bấm vào biểu tượng <strong>Ổ khóa / Cài đặt trang</strong> sát bên trái thanh địa chỉ web ➔ chuyển mục <strong>Micro (Microphone)</strong> sang <strong>Cho phép (Allow)</strong> (trên Windows kiểm tra thêm <em>Settings ➔ Privacy ➔ Microphone</em>), rồi bấm <strong>🔄 Thử bật lại Mic</strong>.'
          );
        }
        return;
      }

      if (err === 'service-not-allowed') {
        if (env.isInAppWebView) {
          failVoiceWithDiagnostic(
            '❌ Bạn đang mở web bên trong ứng dụng <strong>Zalo / Messenger / Facebook</strong> nên Micro trực tiếp bị khóa (<code>service-not-allowed</code>)!<br>👉 Bấm nút <strong>⋯</strong> ở góc màn hình ➔ chọn <strong>"Mở bằng Safari / Mở bằng Chrome"</strong>, hoặc bấm nút <strong>"⌨️🎙️ Mic Bàn Phím"</strong> bên phải để đọc đáp án!'
          );
        } else if (env.isIOS) {
          failVoiceWithDiagnostic(
            '❌ iPhone đang tắt Đọc chính tả hoặc chặn dịch vụ giọng nói của Safari (<code>service-not-allowed</code>)!<br>👉 Vào <strong>Cài đặt iPhone ➔ Cài đặt chung ➔ Bàn phím ➔ Bật "Bật Đọc chính tả" (Enable Dictation)</strong> rồi bấm <strong>🔄 Thử bật lại Mic</strong> (hoặc bấm <strong>"⌨️🎙️ Mic Bàn Phím"</strong> bên phải).'
          );
        } else {
          failVoiceWithDiagnostic(
            '❌ Trình duyệt này chặn dịch vụ nhận diện giọng nói (<code>service-not-allowed</code>). Hãy mở bằng <strong>Google Chrome</strong> hoặc bấm <strong>"⌨️🎙️ Mic Bàn Phím"</strong> bên phải!'
          );
        }
        return;
      }

      if (err === 'language-not-supported') {
        failVoiceWithDiagnostic(
          '❌ Trình duyệt chưa hỗ trợ gói nhận diện tiếng Việt (<code>vi-VN</code>). Hãy mở bằng <strong>Google Chrome / Safari</strong> hoặc bấm <strong>"⌨️🎙️ Mic Bàn Phím"</strong> bên phải!'
        );
        return;
      }

      failVoiceWithDiagnostic(
        `❌ Không bật được Micro (mã lỗi: <code>${escapeHtml(err || 'unknown')}</code>). Hãy bấm <strong>🔄 Thử bật lại Mic</strong>, mở bằng <strong>Google Chrome / Safari</strong>, hoặc dùng <strong>"⌨️🎙️ Mic Bàn Phím"</strong>.`
      );
    };

    rec.onend = () => {
      if (state.voice.recognition !== rec) return;
      state.voice.listening = false;

      const keepRunningInQuiz = state.activeView === 'quiz' && state.quiz && !state.quiz.finished;
      const keepRunningInSetup = state.activeView === 'deck' && state.voice.setupTestActive;

      if (state.voice.enabled && state.voice.status !== 'error' && (keepRunningInQuiz || keepRunningInSetup)) {
        clearTimeout(state.voice.restartTimer);
        const delay = env.isIOS ? 280 : 180;
        state.voice.restartTimer = setTimeout(() => {
          if (!state.voice.enabled || state.voice.status === 'error') return;
          launchSpeechRecognizerInstance({ isInitialStart: false });
        }, delay);
      } else if (state.voice.status !== 'error' && state.voice.status !== 'dictation') {
        state.voice.status = 'off';
        syncVoiceUI();
      }
    };

    const liveDspTrack = (
      state.voice.dsp.processedTrack &&
      state.voice.dsp.processedTrack.readyState === 'live' &&
      state.voice.sensitivity !== 'raw' &&
      !state.voice.dspTrackUnsupported
    )
      ? state.voice.dsp.processedTrack
      : null;

    if (liveDspTrack) {
      try {
        rec.start(liveDspTrack);
        return true;
      } catch (trackErr) {
        // Older Chromium builds that do not accept a MediaStreamTrack argument in start():
        // release our separate DSP stream and fall back seamlessly to standard 0-arg rec.start()!
        state.voice.dspTrackUnsupported = true;
        teardownVoiceDspPipeline();
      }
    }

    try {
      rec.start();
      return true;
    } catch (e) {
      failVoiceWithDiagnostic(
        `❌ Trình duyệt từ chối khởi động Micro (${escapeHtml(e?.message || 'InvalidStateError')}). Hãy bấm <strong>🔄 Thử bật lại Mic</strong> hoặc dùng <strong>"⌨️🎙️ Mic Bàn Phím"</strong> bên phải!`
      );
      return false;
    }
  }

  async function startVoiceControl({ fromSetup = false } = {}) {
    const SpeechCtor = getSpeechRecognitionCtor();
    const env = getVoiceEnvInfo();

    state.voice.setupTestActive = Boolean(fromSetup && state.activeView === 'deck');

    if (!SpeechCtor) {
      if (env.isInAppWebView) {
        failVoiceWithDiagnostic(
          '❌ Bạn đang mở link trong trình duyệt nhúng của <strong>Zalo / Messenger / Facebook</strong> nên Mic trực tiếp bị khóa!<br>👉 Hãy bấm nút <strong>⋯ (3 chấm)</strong> ở góc màn hình ➔ chọn <strong>"Mở bằng Safari / Mở bằng Chrome"</strong> (hoặc bấm <strong>"⌨️🎙️ Mic Bàn Phím"</strong> khi vào bài thi).'
        );
      } else {
        failVoiceWithDiagnostic(
          '❌ Trình duyệt này không hỗ trợ Web Speech API.<br>👉 Hãy mở link bằng <strong>Google Chrome</strong> (trên PC/Android) hoặc <strong>Safari</strong> (trên iPhone), hoặc bấm <strong>"⌨️🎙️ Mic Bàn Phím"</strong> (nhấn <strong>Win + H</strong> trên PC) để đọc đáp án!'
        );
      }
      return;
    }

    const mySeq = ++state.voice.startSeq;
    clearVoiceTimersAndRecognizer({ keepDsp: false });
    state.voice.enabled = true;
    state.voice.listening = false;
    state.voice.status = 'starting';
    state.voice.errorMsgHtml = '';
    state.voice.networkRetryCount = 0;
    state.voice.abortRetryCount = 0;
    state.voice.useContinuous = !env.isIOS;

    syncVoiceUI();
    setVoiceHudMessage(
      '⏳ <strong>Đang bật bộ Lọc tạp âm &amp; Khuếch đại giọng bé...</strong> Nếu trình duyệt hiện bảng hỏi ở góc trên, hãy bấm <strong>"Cho phép (Allow)"</strong> nhé!',
      'warn'
    );

    if (canUseWebAudioDspForSpeech()) {
      const dspRes = await ensureVoiceDspPipeline();
      if (!state.voice.enabled || state.voice.startSeq !== mySeq) {
        teardownVoiceDspPipeline();
        return;
      }
      if (!dspRes.ok && dspRes.fatalCode === 'not-allowed') {
        if (env.isFileProtocol) {
          failVoiceWithDiagnostic(
            '❌ Bạn đang mở file trực tiếp trên ổ cứng (<code>file://</code>) nên trình duyệt khóa quyền Micro.<br>👉 Hãy mở qua link web <a href="https://hungkanji.github.io/quiz-de-thi/" target="_blank" rel="noopener">hungkanji.github.io/quiz-de-thi</a> (hoặc chạy qua <code>localhost</code>) để bật Mic!'
          );
        } else {
          failVoiceWithDiagnostic(
            '❌ Quyền Micro đang bị chặn (<code>not-allowed</code>)!<br>👉 Bấm vào biểu tượng <strong>Ổ khóa / Cài đặt trang</strong> sát bên trái thanh địa chỉ web ➔ chuyển mục <strong>Micro (Microphone)</strong> sang <strong>Cho phép (Allow)</strong>, rồi bấm <strong>🔄 Thử bật lại Mic</strong>.'
          );
        }
        return;
      }
      if (!dspRes.ok && dspRes.fatalCode === 'audio-capture') {
        failVoiceWithDiagnostic(
          '❌ Không tìm thấy thiết bị Micro thu âm (<code>audio-capture</code>)!<br>👉 Nếu bạn đang ngồi <strong>PC bàn</strong>: Hãy cắm <strong>tai nghe có Mic / dây Mic rời</strong> và kiểm tra <em>Windows Settings ➔ System ➔ Sound ➔ Input</em> đã nhận Micro chưa, rồi bấm <strong>🔄 Thử bật lại Mic</strong>.'
        );
        return;
      }
    }

    const startedOk = launchSpeechRecognizerInstance({ isInitialStart: true });
    if (!startedOk) return;

    state.voice.startWatchdogTimer = setTimeout(() => {
      state.voice.startWatchdogTimer = null;
      if (state.voice.enabled && state.voice.status === 'starting' && !state.voice.listening) {
        setVoiceHudMessage(
          '⏳ Trình duyệt vẫn đang chờ cấp quyền Micro — Hãy nhìn lên góc trên thanh địa chỉ và bấm <strong>"Cho phép (Allow)"</strong>! (Nếu trình duyệt không phản hồi, hãy mở bằng <strong>Google Chrome / Safari</strong> hoặc bấm <strong>"⌨️🎙️ Mic Bàn Phím"</strong> bên phải).',
          'warn'
        );
      }
    }, 3200);
  }

  function stopVoiceControl({ silent = false, clearError = true } = {}) {
    state.voice.startSeq++;
    clearVoiceTimersAndRecognizer({ keepDsp: false });
    state.voice.enabled = false;
    state.voice.listening = false;
    state.voice.setupTestActive = false;

    if (clearError || state.voice.status !== 'error') {
      state.voice.status = 'off';
      state.voice.errorMsgHtml = '';
    }

    syncVoiceUI();
    if (!silent) {
      showToast('🎙️ Đã tắt Mic giọng nói.');
    }
  }

  function toggleVoiceControl() {
    if (state.voice.enabled || state.voice.status === 'dictation') {
      stopVoiceControl({ clearError: true });
    } else {
      startVoiceControl();
    }
  }

  // ==========================================================================
  // VIEW 4: FINISH QUIZ, SCORING & REVIEW
  // ==========================================================================

  function finishQuizSession() {
    const qz = state.quiz;
    if (!qz) return;
    qz.finished = true;
    stopQuizTimer();
    stopVoiceControl({ silent: true });

    const total = qz.items.length;
    const gradable = qz.items.filter(i => !!i.correctLabel);
    const correctCount = gradable.filter(i => i.userChoice === i.correctLabel).length;
    const unansweredCount = qz.items.filter(i => i.userChoice === null).length;
    const wrongCount = gradable.filter(i => i.userChoice !== null && i.userChoice !== i.correctLabel).length;

    const denom = gradable.length > 0 ? gradable.length : total;
    const score10 = denom > 0 ? (correctCount / denom) * 10 : 0;

    // Update persistent deck stats & wrong-question bank
    const st = getDeckStats(qz.deckId);
    st.attempts += 1;
    if (st.bestScore10 === null || score10 > st.bestScore10) {
      st.bestScore10 = score10;
    }

    const wrongSet = new Set(st.wrongIds);
    qz.items.forEach(it => {
      if (!it.correctLabel) return;
      if (it.userChoice === it.correctLabel) {
        wrongSet.delete(it.origQuestionId);
      } else {
        wrongSet.add(it.origQuestionId);
      }
    });
    st.wrongIds = [...wrongSet];
    saveStats();

    // Render Hero Result
    $('resultScore10').textContent = score10.toFixed(2);
    const circle = $('resultScoreCircle');
    circle.style.borderColor = score10 >= 8 ? 'var(--success)' : score10 >= 5 ? 'var(--accent)' : 'var(--danger)';

    let headline = 'Hoàn thành bài làm!';
    if (score10 >= 9) headline = '🔥 Đỉnh cao! Nắm cực chắc kiến thức!';
    else if (score10 >= 7.5) headline = '👏 Rất tốt! Chỉ cần rà lại vài câu sai nhỏ.';
    else if (score10 >= 5) headline = '💪 Đạt yêu cầu! Hãy ôn lại các câu sai nhé.';
    else headline = '📚 Cần ôn kỹ thêm! Bấm "Làm lại câu sai" để nhớ ngay.';

    $('resultHeadline').textContent = headline;
    $('resultSubline').textContent = `${qz.deckTitle} • Thời gian hoàn thành: ${formatSeconds(qz.elapsedSeconds)}`;

    $('resultMetrics').innerHTML = `
      <span class="metric-pill" style="color:var(--success)">✔ Đúng: ${correctCount} / ${denom}</span>
      <span class="metric-pill" style="color:var(--danger)">✘ Sai: ${wrongCount}</span>
      <span class="metric-pill">⚪ Bỏ trống: ${unansweredCount}</span>
      ${gradable.length < total ? `<span class="metric-pill" style="color:var(--warning)">⚠️ ${total - gradable.length} câu chưa gán đáp án</span>` : ''}
    `;

    const retryWrongCount = qz.items.filter(i => !i.correctLabel || i.userChoice !== i.correctLabel).length;
    const btnRetryWrong = $('btnRetryWrongOnly');
    btnRetryWrong.disabled = retryWrongCount === 0;
    btnRetryWrong.textContent = retryWrongCount > 0
      ? `🔥 Làm lại riêng ${retryWrongCount} câu sai / chưa làm`
      : '🎉 Đúng 100% tất cả các câu!';

    state.reviewFilter = 'all';
    document.querySelectorAll('#reviewFilterPills .pill').forEach(p => {
      p.classList.toggle('active', p.dataset.filter === 'all');
    });

    switchView('result');
    renderReviewList();
  }

  function renderReviewList() {
    const qz = state.quiz;
    const container = $('reviewQuestionList');
    if (!qz || !container) return;

    const filtered = qz.items.filter(it => {
      if (state.reviewFilter === 'wrong') return it.correctLabel && it.userChoice !== null && it.userChoice !== it.correctLabel;
      if (state.reviewFilter === 'unanswered') return it.userChoice === null;
      if (state.reviewFilter === 'correct') return it.correctLabel && it.userChoice === it.correctLabel;
      if (state.reviewFilter === 'flagged') return it.flagged;
      return true;
    });

    if (filtered.length === 0) {
      container.innerHTML = `<div class="muted" style="padding:18px;text-align:center">Không có câu hỏi nào trong mục này.</div>`;
      return;
    }

    container.innerHTML = filtered.map(it => {
      const isCorrect = it.correctLabel && it.userChoice === it.correctLabel;
      const statusBadge = !it.correctLabel
        ? `<span class="badge badge-warning">Chưa có đáp án gốc</span>`
        : it.userChoice === null
          ? `<span class="badge badge-warning">⚪ Bỏ trống (Đ.án: ${it.correctLabel})</span>`
          : isCorrect
            ? `<span class="badge badge-success">✔ Chính xác (${it.correctLabel})</span>`
            : `<span class="badge" style="background:var(--danger-soft);color:var(--danger);border-color:var(--danger-border)">✘ Chọn ${it.userChoice} • Đúng là ${it.correctLabel}</span>`;

      const imgsHtml = (it.images || [])
        .map(src => `<img src="${src}" class="editor-q-img zoomable-img" alt="Hình câu hỏi" />`)
        .join('');

      const optsHtml = it.options.map(opt => {
        let cls = 'review-opt';
        if (it.correctLabel === opt.label) cls += ' is-correct';
        else if (it.userChoice === opt.label && it.correctLabel && it.userChoice !== it.correctLabel) cls += ' is-user-wrong';

        return `
          <div class="${cls}">
            <span class="opt-letter-pill">${escapeHtml(opt.label)}</span>
            <span>${formatMathHtml(opt.text)}</span>
          </div>
        `;
      }).join('');

      return `
        <div class="review-item">
          <div class="editor-q-top">
            <div class="editor-q-stem">
              <span class="badge badge-accent" style="margin-right:6px">Câu ${it.index + 1}</span>
              ${it.flagged ? `<span class="badge badge-warning" style="margin-right:6px">🚩 Đã gắn cờ</span>` : ''}
              ${formatMathHtml(it.text)}
            </div>
            ${statusBadge}
          </div>
          ${imgsHtml}
          <div class="review-opts">${optsHtml}</div>
          ${it.explanation ? `<div class="small" style="margin-top:10px;padding:10px 12px;border-radius:8px;background:var(--bg-surface)">💡 <strong>Giải thích:</strong> ${formatMathHtml(it.explanation)}</div>` : ''}
        </div>
      `;
    }).join('');

    bindZoomableImages(container);
  }

  // ==========================================================================
  // Gemini AI Auto-Solver for Unanswered Exams
  // ==========================================================================

  async function autoSolveMissingAnswersWithAI() {
    const deck = getSelectedDeck();
    if (!deck) return;

    const missingQs = deck.questions.filter(q => !q.answer);
    if (missingQs.length === 0) {
      showToast('✅ Tất cả câu hỏi trong đề này đã có đủ đáp án!');
      return;
    }

    const apiKey = (localStorage.getItem(STORAGE_KEYS.AI_KEY) || '').trim();
    const model = localStorage.getItem(STORAGE_KEYS.AI_MODEL) || 'gemini-2.5-flash';

    if (!apiKey) {
      $('modalAi')?.classList.remove('hidden');
      showToast('🔑 Hãy nhập Gemini API Key để AI tự động giải các câu chưa có đáp án.');
      return;
    }

    const btn = $('btnAiSolveDeck');
    const origBtnText = btn ? btn.textContent : '';
    if (btn) btn.disabled = true;

    const batchSize = 20;
    let solvedTotal = 0;

    try {
      for (let start = 0; start < missingQs.length; start += batchSize) {
        const batch = missingQs.slice(start, start + batchSize);
        if (btn) {
          btn.textContent = `⏳ AI đang giải câu ${start + 1}..${Math.min(start + batchSize, missingQs.length)} / ${missingQs.length}...`;
        }

        const payloadQuestions = batch.map(q => ({
          id: q.id,
          question: q.text,
          options: q.options.map(o => `${o.label}. ${o.text}`)
        }));

        const prompt = `Bạn là giảng viên đại học xuất sắc. Hãy giải chính xác các câu hỏi trắc nghiệm dưới đây.
Trả về đúng định dạng JSON Array, mỗi phần tử có cấu trúc:
{"id": "<id giữ nguyên>", "answer": "<chỉ 1 chữ cái in hoa A hoặc B hoặc C hoặc D>", "explanation": "<giải thích ngắn gọn, rõ công thức/lý do bằng tiếng Việt>"}

Danh sách câu hỏi:
${JSON.stringify(payloadQuestions, null, 2)}`;

        const resp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                temperature: 0.1,
                responseMimeType: 'application/json'
              }
            })
          }
        );

        if (!resp.ok) {
          const errData = await resp.json().catch(() => ({}));
          throw new Error(errData?.error?.message || `HTTP ${resp.status}`);
        }

        const data = await resp.json();
        const rawJsonText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
        const results = JSON.parse(rawJsonText);

        if (Array.isArray(results)) {
          results.forEach(r => {
            const target = deck.questions.find(q => q.id === r.id);
            const letter = String(r.answer || '').trim().toUpperCase();
            if (target && /^[A-E]$/.test(letter)) {
              target.answer = letter;
              if (r.explanation) target.explanation = r.explanation;
              solvedTotal++;
            }
          });
          saveDecks();
          renderDeckDashboard();
          renderSidebar();
        }
      }

      showToast(`🎉 AI đã giải xong ${solvedTotal} câu hỏi kèm lời giải chi tiết!`);
    } catch (err) {
      console.error(err);
      showToast(`❌ Lỗi gọi Gemini API: ${err.message}`);
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = origBtnText;
      }
      renderDeckDashboard();
    }
  }

  // ==========================================================================
  // JSON Export / Import & Lightbox
  // ==========================================================================

  function downloadJson(dataObj, filename) {
    const blob = new Blob([JSON.stringify(dataObj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function importDecksFromJsonString(jsonStr) {
    try {
      const data = JSON.parse(jsonStr);
      const incoming = Array.isArray(data) ? data : (data.decks || (data.questions ? [data] : []));
      const valid = incoming.filter(d => d && Array.isArray(d.questions) && d.questions.length > 0);
      if (valid.length === 0) {
        showToast('❌ File JSON không chứa bộ câu hỏi hợp lệ.');
        return;
      }
      valid.forEach((d, idx) => {
        d.id = `deck_imp_${Date.now()}_${idx}`;
      });
      state.decks = [...valid, ...state.decks];
      state.selectedDeckId = valid[0].id;
      saveDecks();
      $('modalJson')?.classList.add('hidden');
      renderSidebar();
      switchView('deck');
      showToast(`✅ Đã nhập thành công ${valid.length} bộ đề từ JSON!`);
    } catch (e) {
      showToast('❌ File JSON không đúng định dạng!');
    }
  }

  function bindZoomableImages(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('.zoomable-img').forEach(img => {
      img.addEventListener('click', (e) => {
        e.stopPropagation();
        $('lightboxImg').src = img.src;
        $('imageLightbox').classList.remove('hidden');
      });
    });
  }

  // ==========================================================================
  // VIEW 5: CLEAN STUDY READER (ALL SUBJECTS & DECKS — QUESTION + ANSWER ONLY)
  // ==========================================================================

  const STUDY_SUBJECT_META = [
    {
      key: 'nls',
      icon: '💻',
      short: 'Năng lực số',
      full: 'Năng lực số (004547 — Đại học Điện lực)',
      canonicalPresets: ['nls_c1', 'nls_c2', 'nls_c3', 'nls_c4', 'nls_c5']
    },
    {
      key: 'pldc',
      icon: '⚖️',
      short: 'Pháp luật',
      full: 'Pháp luật đại cương (Hệ ĐH & Đề cương PL1 + PL2 EPU)',
      canonicalPresets: ['pldc_c1', 'pldc_c2', 'pldc_c3', 'pldc_c4', 'pldc_c56', 'pldc_c7'],
      epuPresets: ['pldc_epu_pl1', 'pldc_epu_pl2']
    },
    {
      key: 'triet',
      icon: '📘',
      short: 'Triết học',
      full: 'Triết học Mác - Lênin',
      canonicalPresets: ['triet_c1', 'triet_c2', 'triet_c3']
    },
    {
      key: 'ktvm',
      icon: '📈',
      short: 'KT Vi mô',
      full: 'Kinh tế vi mô (Đại học Điện lực)',
      canonicalPresets: ['ktvm_bank'],
      codePresets: ['ktvm_101', 'ktvm_102', 'ktvm_103', 'ktvm_104', 'ktvm_105']
    },
    {
      key: 'custom',
      icon: '✨',
      short: 'Đề tự thêm',
      full: 'Đề tự thêm & Ngân hàng gộp riêng',
      canonicalPresets: []
    }
  ];

  function getDeckSubjectKey(deck) {
    if (!deck) return 'custom';
    if (!deck.isPreset) return 'custom';
    const s = `${deck.subject || ''} ${deck.title || ''}`.toLowerCase();
    if (s.includes('năng lực số')) return 'nls';
    if (s.includes('pháp luật')) return 'pldc';
    if (s.includes('triết')) return 'triet';
    if (s.includes('kinh tế vi mô')) return 'ktvm';
    return 'custom';
  }

  function getShortDeckTitle(deck) {
    if (!deck || !deck.title) return 'Bộ đề';
    return deck.title
      .replace(/^(Năng lực số(?:\s*\([^)]*\))?|Pháp luật đại cương|Triết học Mác\s*-\s*Lênin|Kinh tế vi mô)\s*[—\-–]\s*/i, '')
      .trim();
  }

  function extractCleanStemAndTag(q) {
    const raw = String(q.text || '').trim();
    const m = raw.match(/^\[([^\]]+)\]\s*(.*)$/s);
    if (m) {
      return { stem: m[2].trim(), tag: m[1].trim() };
    }
    return { stem: raw, tag: q.sourceDeck ? String(q.sourceDeck).trim() : '' };
  }

  /**
   * Resolves a question's correct answer into ONLY true statements (zero wrong distractors!).
   * Smartly expands meta-options like "Tất cả các đáp án đều đúng", "Cả a và c", "Cả 2 phương án trên",
   * and isolates "Tất cả đều sai / Không phương án nào trên" so learners never read or memorize wrong choices.
   */
  function resolveCleanAnswer(q) {
    const opts = Array.isArray(q.options) ? q.options : [];
    const ansIdx = q.answer ? opts.findIndex(o => o.label === q.answer) : -1;
    if (ansIdx === -1) {
      return {
        kind: 'missing',
        header: '⚠️ Câu này chưa có đáp án chuẩn',
        mainText: '',
        bullets: [],
        wrongRefs: []
      };
    }

    const ansOpt = opts[ansIdx];
    const rawAns = String(ansOpt.text || '').trim();

    // 1. Specific 2-option subset (e.g. "Cả a và b đều đúng", "Cả a và c", "Gồm b và c", "Phương án 1 và 3")
    const pairMatch = rawAns.match(
      /^(?:cả|bao\s*gồm|gồm|phương\s*án|đáp\s*án|ý)\s+([a-d1-4])\s*(?:,|và|&)\s*([a-d1-4])(?:\s+(?:đều\s+)?đúng)?\.?$/i
    );
    if (pairMatch) {
      const mapToken = (tok) => {
        const t = tok.toLowerCase();
        if (t === 'a' || t === '1') return 0;
        if (t === 'b' || t === '2') return 1;
        if (t === 'c' || t === '3') return 2;
        if (t === 'd' || t === '4') return 3;
        return -1;
      };
      const picked = [mapToken(pairMatch[1]), mapToken(pairMatch[2])]
        .filter((idx, pos, arr) => idx >= 0 && idx < opts.length && idx !== ansIdx && arr.indexOf(idx) === pos)
        .map(idx => String(opts[idx].text || '').trim())
        .filter(Boolean);

      if (picked.length > 0) {
        return {
          kind: 'multi_true',
          header: `✅ Cả ${picked.length} ý sau đều ĐÚNG:`,
          mainText: '',
          bullets: picked,
          wrongRefs: []
        };
      }
    }

    // 2. "Cả 2 phương án trên", "Có thể cả hai phương án trên", "Cả 3 phương án trên"
    const aboveMatch = rawAns.match(
      /^(có\s+thể\s+)?cả\s+(2|hai|3|ba)\s+(?:phương\s+án|đáp\s+án|ý)\s+(?:trên|nêu\s+trên)(?:\s+(?:đều\s+)?đúng)?\.?$/i
    );
    if (aboveMatch) {
      const nTok = aboveMatch[2].toLowerCase();
      const count = (nTok === '2' || nTok === 'hai') ? 2 : 3;
      const picked = opts
        .slice(0, Math.min(count, ansIdx))
        .map(o => String(o.text || '').trim())
        .filter(Boolean);
      if (picked.length > 0) {
        const isMaybe = Boolean(aboveMatch[1]);
        return {
          kind: 'multi_true',
          header: isMaybe
            ? '✅ Đáp án đúng (Có thể xảy ra cả 2 trường hợp sau):'
            : `✅ Cả ${picked.length} ý sau đều ĐÚNG:`,
          mainText: '',
          bullets: picked,
          wrongRefs: []
        };
      }
    }

    // 3. "Tất cả các đáp án đều đúng", "Tất các đáp án đều đúng", "Các đáp án đều đúng", "Tất cả các ý trên", "Bao gồm các đáp án", "Cả a, b, c"
    const allTrueRe = /^(?:(?:tất\s+cả|tất\s+các|các)(?:\s+các)?(?:\s+(?:đáp\s*án|đáp\s+trên|phương\s*án|ý|chức\s*năng))?(?:\s+(?:trên|nêu\s+trên))?\s+(?:đều\s+)?đúng|(?:tất\s+cả|tất\s+các)\s+các\s+(?:ý|phương\s*án|đáp\s*án)\s+trên|cả\s+(?:3|ba)\s+(?:phương|đáp)\s+án\s+đều\s+đúng|bao\s+gồm\s+(?:các\s+(?:đáp|phương)\s+án|cả\s*a\s*,\s*b\s*,\s*c)|cả\s*a\s*,\s*b\s*(?:,|và)?\s*c(?:\s+đều\s+đúng)?)\.?$/i;
    if (rawAns.length <= 64 && allTrueRe.test(rawAns) && !/\bsai\b/i.test(rawAns)) {
      const picked = opts
        .filter((_, idx) => idx !== ansIdx)
        .map(o => String(o.text || '').trim())
        .filter(Boolean);
      if (picked.length > 0) {
        return {
          kind: 'multi_true',
          header: `✅ Tất cả ${picked.length} ý sau đều ĐÚNG:`,
          mainText: '',
          bullets: picked,
          wrongRefs: []
        };
      }
    }

    // 4. "Tất cả đều sai", "Các đáp án đều sai", "Cả a, b, c đều sai", "Không phải phương án nào trên", "Không có phương án nào đúng"
    const noneTrueRe = /^(?:(?:tất\s+cả|tất\s+các|các)(?:\s+các)?(?:\s+(?:đáp\s*án|đáp|phương\s*án|ý))?(?:\s+trên)?\s+đều\s+sai|cả\s*a\s*,\s*b\s*,\s*c\s+đều\s+sai|cả\s+(?:3|ba)\s+(?:đáp|phương)\s+án\s+(?:trên\s+)?đều\s+sai|không\s+(?:phải|có|câu)\s+(?:các\s+)?(?:phương|đáp|câu|ý)?\s*(?:án\s+)?nào(?:\s+(?:nói\s+)?trên)?(?:\s+(?:đúng|sai))?|không\s+phải\s+các\s+(?:phương|đáp)\s+án\s+trên|không\s+nhất\s+thiết\s+phải\s+như\s+a\s*,\s*b\s*,\s*c)\.?$/i;
    if (rawAns.length <= 68 && noneTrueRe.test(rawAns)) {
      const wrongRefs = opts
        .filter((_, idx) => idx !== ansIdx)
        .map(o => String(o.text || '').trim())
        .filter(Boolean);
      return {
        kind: 'none_true',
        header: '✅ Đáp án đúng (Loại trừ các mệnh đề nhiễu):',
        mainText: rawAns,
        bullets: [],
        wrongRefs
      };
    }

    // 5. Relative comparison questions (e.g. "Văn bản nào có hiệu lực cao nhất trong số các loại văn bản sau:")
    // Include compact comparison scope note so identical stems with different option subsets never look contradictory!
    const stemClean = String(q.text || '');
    let compareScopeNote = '';
    if (/(cao\s+nhất|thấp\s+nhất)\s+trong\s+(?:trong\s+)?(?:số\s+)?các\b/i.test(stemClean)) {
      const otherNames = opts
        .filter((_, idx) => idx !== ansIdx)
        .map(o => String(o.text || '').trim().replace(/\.$/, ''))
        .filter(Boolean);
      if (otherNames.length > 0) {
        compareScopeNote = `(Xét trong nhóm so sánh với: ${otherNames.join(', ')})`;
      }
    }

    // 6. Standard single true answer
    return {
      kind: 'single',
      header: '✅ Đáp án đúng:',
      mainText: rawAns,
      compareScopeNote,
      bullets: [],
      wrongRefs: []
    };
  }

  function formatStudyHtml(rawText, searchQuery) {
    let html = formatMathHtml(rawText);
    const q = (searchQuery || '').trim();
    if (q.length < 2) return html;

    const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(${escapedQ})`, 'gi');
    return html.replace(/(<[^>]+>|&[a-z0-9#]+;)|([^<&]+)/gi, (m, tagOrEnt, plainChunk) => {
      if (tagOrEnt) return tagOrEnt;
      return plainChunk.replace(re, '<mark class="study-hl">$1</mark>');
    });
  }

  function getCanonicalDecksForSubject(subjKey, modeVariant) {
    const meta = STUDY_SUBJECT_META.find(m => m.key === subjKey);
    const subjDecks = state.decks.filter(d => getDeckSubjectKey(d) === subjKey);
    if (subjDecks.length === 0) return [];
    if (subjKey === 'custom' || !meta) return subjDecks;

    let targetPresets = meta.canonicalPresets;
    if (subjKey === 'pldc' && modeVariant === 'epu_focus' && meta.epuPresets) {
      targetPresets = meta.epuPresets;
    } else if (subjKey === 'ktvm' && modeVariant === 'all_codes' && meta.codePresets) {
      targetPresets = meta.codePresets;
    }

    const byPreset = new Map(subjDecks.filter(d => d.presetId).map(d => [d.presetId, d]));
    const picked = targetPresets.map(pid => byPreset.get(pid)).filter(Boolean);
    return picked.length > 0 ? picked : [subjDecks[0]];
  }

  function getUniqueSubjectCount(subjKey) {
    const decks = getCanonicalDecksForSubject(subjKey, 'grouped');
    return decks.reduce((sum, d) => sum + d.questions.length, 0);
  }

  function buildStudyGroups() {
    const subj = state.study.subject;
    const mode = state.study.deckMode;
    const groups = [];

    if (subj === 'all') {
      STUDY_SUBJECT_META.forEach(meta => {
        const decks = getCanonicalDecksForSubject(meta.key, mode);
        if (decks.length > 0) {
          groups.push({ meta, decks });
        }
      });
      return groups;
    }

    const meta = STUDY_SUBJECT_META.find(m => m.key === subj) || STUDY_SUBJECT_META[0];
    const subjDecks = state.decks.filter(d => getDeckSubjectKey(d) === subj);

    if (mode === 'grouped' || mode === 'epu_focus' || mode === 'all_codes') {
      const decks = getCanonicalDecksForSubject(subj, mode);
      if (decks.length > 0) groups.push({ meta, decks });
      return groups;
    }

    // Specific single deck selected
    const exactDeck = subjDecks.find(d => d.id === mode);
    if (exactDeck) {
      groups.push({ meta, decks: [exactDeck] });
    } else {
      state.study.deckMode = 'grouped';
      const fallback = getCanonicalDecksForSubject(subj, 'grouped');
      if (fallback.length > 0) groups.push({ meta, decks: fallback });
    }
    return groups;
  }

  function renderStudySubjectTabs() {
    const bar = $('studySubjectTabs');
    if (!bar) return;

    let totalUniqueAll = 0;
    const perSubjCounts = {};
    STUDY_SUBJECT_META.forEach(m => {
      const c = getUniqueSubjectCount(m.key);
      perSubjCounts[m.key] = c;
      totalUniqueAll += c;
    });

    const tabs = [
      { key: 'all', label: '📚 Tất cả các môn', count: totalUniqueAll },
      ...STUDY_SUBJECT_META
        .filter(m => m.key !== 'custom' || perSubjCounts.custom > 0 || state.study.subject === 'custom')
        .map(m => ({
          key: m.key,
          label: `${m.icon} ${m.short}`,
          count: perSubjCounts[m.key]
        }))
    ];

    bar.innerHTML = tabs.map(t => `
      <button type="button" class="study-subj-chip ${state.study.subject === t.key ? 'active' : ''}" data-study-subj="${escapeHtml(t.key)}">
        <span>${escapeHtml(t.label)}</span>
        <span class="study-chip-count">${t.count} câu</span>
      </button>
    `).join('');

    bar.querySelectorAll('.study-subj-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        state.study.subject = btn.dataset.studySubj || 'all';
        state.study.deckMode = 'grouped';
        state.study.allExpanded = true;
        renderStudyView();
      });
    });
  }

  function renderStudyDeckPills() {
    const box = $('studyDeckPills');
    if (!box) return;

    const subj = state.study.subject;
    const pills = [];

    if (subj === 'all') {
      pills.push(
        { id: 'grouped', label: '🗂️ Toàn bộ theo Môn → Chương / Đề (Không lặp câu)' },
        { id: 'epu_focus', label: '🎓 Trọng tâm Đề cương EPU (NLS 200 + PL1 & PL2 EPU 270 + KT Vi mô + Triết)' },
        { id: 'all_codes', label: '📑 Chi tiết đủ 5 Mã đề KT Vi mô (101 → 105)' }
      );
    } else {
      const subjDecks = state.decks.filter(d => getDeckSubjectKey(d) === subj);
      if (subj === 'nls') {
        pills.push({ id: 'grouped', label: '🗂️ Chia theo 5 Chương (Chương 1 → 5)' });
      } else if (subj === 'pldc') {
        pills.push(
          { id: 'grouped', label: '🗂️ Chia theo 7 Chương đầy đủ (605 câu)' },
          { id: 'epu_focus', label: '🎓 Tách riêng Đề cương EPU: PL1 (160) + PL2 (110)' }
        );
      } else if (subj === 'triet') {
        pills.push({ id: 'grouped', label: '🗂️ Chia theo 3 Chương (Chương 1 → 3)' });
      } else if (subj === 'ktvm') {
        pills.push(
          { id: 'grouped', label: '🗂️ Ngân hàng tổng hợp đã lọc trùng' },
          { id: 'all_codes', label: '📑 Cả 5 Mã đề riêng biệt (101 → 105)' }
        );
      } else {
        pills.push({ id: 'grouped', label: '🗂️ Tất cả đề tự thêm' });
      }

      subjDecks.forEach(d => {
        // Avoid duplicating ktvm_bank pill if grouped already represents it alone
        if (subj === 'ktvm' && d.presetId === 'ktvm_bank') return;
        pills.push({
          id: d.id,
          label: `${getShortDeckTitle(d)} (${d.questions.length})`
        });
      });
    }

    box.innerHTML = pills.map(p => `
      <button type="button" class="study-deck-pill ${state.study.deckMode === p.id ? 'active' : ''}" data-study-mode="${escapeHtml(p.id)}">
        ${escapeHtml(p.label)}
      </button>
    `).join('');

    box.querySelectorAll('.study-deck-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.study.deckMode = btn.dataset.studyMode || 'grouped';
        state.study.allExpanded = true;
        renderStudyView();
      });
    });
  }

  function filterStudyQuestions(questions, rawQuery) {
    const qNorm = (rawQuery || '').trim().toLowerCase();
    return questions.map((q, idx) => {
      const { stem, tag } = extractCleanStemAndTag(q);
      const ansInfo = resolveCleanAnswer(q);
      if (!qNorm) {
        return { q, displayNum: q.number || (idx + 1), stem, tag, ansInfo };
      }
      const haystack = [
        stem,
        tag,
        ansInfo.mainText,
        ...ansInfo.bullets,
        q.explanation || ''
      ].join(' ').toLowerCase();
      if (haystack.includes(qNorm)) {
        return { q, displayNum: q.number || (idx + 1), stem, tag, ansInfo };
      }
      return null;
    }).filter(Boolean);
  }

  function renderStudyView() {
    renderStudySubjectTabs();
    renderStudyDeckPills();

    const searchInput = $('studySearchInput');
    if (searchInput && searchInput.value !== state.study.search) {
      searchInput.value = state.study.search;
    }
    $('btnStudyClearSearch')?.classList.toggle('hidden', !state.study.search);

    const container = $('studySectionsContainer');
    const tocBar = $('studyTocBar');
    const totalBadge = $('studyTotalCountBadge');
    const toggleAllBtn = $('btnStudyToggleAllSections');
    if (!container) return;

    container.classList.toggle('study-mask-mode', state.study.maskAnswer);

    const rawGroups = buildStudyGroups();
    let totalMatchedQuestions = 0;
    const tocItems = [];
    const htmlBlocks = [];

    rawGroups.forEach(group => {
      const renderedDecks = [];

      group.decks.forEach(deck => {
        const items = filterStudyQuestions(deck.questions, state.study.search);
        if (items.length === 0) return;

        totalMatchedQuestions += items.length;
        const secDomId = `study_sec_${deck.id}`;
        const shortTitle = getShortDeckTitle(deck);

        tocItems.push({
          domId: secDomId,
          label: state.study.subject === 'all'
            ? `${group.meta.icon} ${deck.code || shortTitle} (${items.length})`
            : `${deck.code || shortTitle} (${items.length})`
        });

        const cardsHtml = items.map(({ q, displayNum, stem, tag, ansInfo }) => {
          const imgsHtml = (q.images && q.images.length > 0)
            ? `<div class="study-q-diagrams">${q.images.map(src => `<img src="${src}" class="zoomable-img" alt="Hình minh họa" />`).join('')}</div>`
            : '';

          let answerBlockHtml = '';
          if (ansInfo.kind === 'missing') {
            answerBlockHtml = `
              <div class="study-a-missing">
                ${escapeHtml(ansInfo.header)} — Bạn có thể gán đáp án trong trang Bộ đề hoặc bấm AI Giải Đề.
              </div>
            `;
          } else if (ansInfo.kind === 'multi_true') {
            answerBlockHtml = `
              <div class="study-a-box">
                <div class="study-a-header">${escapeHtml(ansInfo.header)}</div>
                <ul class="study-a-list">
                  ${ansInfo.bullets.map(b => `<li>${formatStudyHtml(b, state.study.search)}</li>`).join('')}
                </ul>
              </div>
            `;
          } else {
            const wrongRefHtml = (ansInfo.kind === 'none_true' && ansInfo.wrongRefs.length > 0)
              ? `
                <details class="study-wrong-ref">
                  <summary>👁️ Xem các mệnh đề nhiễu (SAI) mà đề bài đã loại trừ</summary>
                  <ul>
                    ${ansInfo.wrongRefs.map(w => `<li>${escapeHtml(w)}</li>`).join('')}
                  </ul>
                </details>
              `
              : '';

            const scopeNoteHtml = ansInfo.compareScopeNote
              ? `<div class="muted small" style="margin-top:4px">${escapeHtml(ansInfo.compareScopeNote)}</div>`
              : '';

            answerBlockHtml = `
              <div class="study-a-box">
                <div class="study-a-header">${escapeHtml(ansInfo.header)}</div>
                <div class="study-a-text">${formatStudyHtml(ansInfo.mainText, state.study.search)}</div>
                ${scopeNoteHtml}
                ${wrongRefHtml}
              </div>
            `;
          }

          const shouldShowExp = (state.study.showExp || ansInfo.kind === 'none_true') && q.explanation;
          const expHtml = shouldShowExp
            ? `<div class="study-exp-line"><strong>💡 Giải thích:</strong> ${formatStudyHtml(q.explanation, state.study.search)}</div>`
            : '';

          return `
            <article class="study-qa-card">
              <div class="study-q-meta">
                <span class="study-q-num">Câu ${displayNum}</span>
                ${tag ? `<span class="study-q-tag">${escapeHtml(tag)}</span>` : ''}
              </div>
              <div class="study-q-stem">${formatStudyHtml(stem, state.study.search)}</div>
              ${imgsHtml}
              ${answerBlockHtml}
              ${expHtml}
            </article>
          `;
        }).join('');

        renderedDecks.push(`
          <details id="${escapeHtml(secDomId)}" class="study-section-card" ${state.study.allExpanded ? 'open' : ''}>
            <summary class="study-section-summary">
              <div class="study-section-title-wrap">
                <span class="study-section-chevron">▶</span>
                <span class="badge badge-accent">${escapeHtml(group.meta.icon + ' ' + group.meta.short)}</span>
                <span class="study-section-title">${escapeHtml(shortTitle)}</span>
                <span class="badge badge-success">${items.length} câu</span>
              </div>
              <button
                type="button"
                class="btn btn-secondary btn-sm btn-jump-quiz-deck"
                data-jump-deck-id="${escapeHtml(deck.id)}"
                title="Chuyển sang chế độ trắc nghiệm với bộ đề này"
              >
                ▶️ Làm Quiz mục này
              </button>
            </summary>
            <div class="study-section-body">
              ${cardsHtml}
            </div>
          </details>
        `);
      });

      if (renderedDecks.length > 0) {
        if (state.study.subject === 'all') {
          const groupQCount = group.decks.reduce(
            (s, d) => s + filterStudyQuestions(d.questions, state.study.search).length,
            0
          );
          htmlBlocks.push(`
            <div class="study-subject-divider">
              <h2>${escapeHtml(group.meta.icon + ' ' + group.meta.full)}</h2>
              <span class="badge badge-accent">${renderedDecks.length} phần • ${groupQCount} câu</span>
            </div>
          `);
        }
        htmlBlocks.push(...renderedDecks);
      }
    });

    if (totalBadge) {
      totalBadge.textContent = `${totalMatchedQuestions} câu hỏi & đáp án đúng`;
    }
    if (toggleAllBtn) {
      toggleAllBtn.textContent = state.study.allExpanded ? '📂 Thu gọn các mục' : '📂 Mở rộng tất cả';
    }

    // Render Quick Jump TOC when multiple sections are visible
    if (tocBar) {
      if (tocItems.length > 1) {
        tocBar.classList.remove('hidden');
        tocBar.innerHTML = `
          <span class="study-toc-label">⚡ Nhảy nhanh tới mục:</span>
          ${tocItems.map(t => `
            <button type="button" class="study-toc-chip" data-target-sec="${escapeHtml(t.domId)}">
              ${escapeHtml(t.label)}
            </button>
          `).join('')}
        `;
        tocBar.querySelectorAll('.study-toc-chip').forEach(chip => {
          chip.addEventListener('click', () => {
            const targetEl = $(chip.dataset.targetSec);
            if (targetEl) {
              targetEl.open = true;
              targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });
        });
      } else {
        tocBar.classList.add('hidden');
        tocBar.innerHTML = '';
      }
    }

    if (htmlBlocks.length === 0) {
      container.innerHTML = `
        <div class="study-empty-box">
          <h3>🔍 Không tìm thấy câu hỏi nào khớp bộ lọc</h3>
          <p class="small">Hãy thử từ khóa khác hoặc chọn môn học / bộ đề khác ở thanh phía trên.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = htmlBlocks.join('');
    bindZoomableImages(container);

    // Click to reveal/unreveal answer in self-test mask mode
    container.querySelectorAll('.study-a-box').forEach(box => {
      box.addEventListener('click', () => {
        if (!state.study.maskAnswer) return;
        box.closest('.study-qa-card')?.classList.toggle('is-revealed');
      });
    });

    // "▶️ Làm Quiz mục này" button inside summary (prevent toggling <details>)
    container.querySelectorAll('.btn-jump-quiz-deck').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const deckId = btn.dataset.jumpDeckId;
        if (deckId) {
          state.selectedDeckId = deckId;
          state.editorShowAll = false;
          switchView('deck');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });
  }

  async function copyCleanStudyText() {
    const rawGroups = buildStudyGroups();
    const lines = [];
    let count = 0;

    rawGroups.forEach(group => {
      const groupLines = [];
      group.decks.forEach(deck => {
        const items = filterStudyQuestions(deck.questions, state.study.search);
        if (items.length === 0) return;

        groupLines.push(`\n--- ${deck.title} (${items.length} câu) ---`);
        items.forEach(({ q, displayNum, stem, tag, ansInfo }) => {
          count++;
          const tagPrefix = tag ? ` [${tag}]` : '';
          groupLines.push(`Câu ${displayNum}${tagPrefix}: ${stem}`);
          if (ansInfo.kind === 'missing') {
            groupLines.push(`   ➔ Đáp án: (Chưa có đáp án)`);
          } else if (ansInfo.kind === 'multi_true') {
            groupLines.push(`   ➔ ${ansInfo.header}`);
            ansInfo.bullets.forEach(b => groupLines.push(`      • ${b}`));
          } else {
            groupLines.push(`   ➔ Đáp án đúng: ${ansInfo.mainText}`);
          }
          if (state.study.showExp && q.explanation) {
            groupLines.push(`   💡 Giải thích: ${q.explanation}`);
          }
        });
      });

      if (groupLines.length > 0) {
        lines.push(`==================================================`);
        lines.push(`${group.meta.full.toUpperCase()}`);
        lines.push(`==================================================`);
        lines.push(...groupLines, '');
      }
    });

    if (count === 0) {
      showToast('⚠️ Không có câu hỏi nào trong danh sách hiện tại để sao chép.');
      return;
    }

    try {
      await navigator.clipboard.writeText(lines.join('\n').trim());
      showToast(`📋 Đã sao chép sạch ${count} Câu hỏi + Đáp án đúng vào bộ nhớ tạm!`);
    } catch (e) {
      showToast('⚠️ Trình duyệt chặn quyền copy tự động — Bạn có thể dùng nút In / Lưu PDF.');
    }
  }

  function bindStudyEvents() {
    let searchTimer = null;
    $('studySearchInput')?.addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      const val = e.target.value || '';
      searchTimer = setTimeout(() => {
        state.study.search = val;
        renderStudyView();
      }, 150);
    });

    $('btnStudyClearSearch')?.addEventListener('click', () => {
      state.study.search = '';
      if ($('studySearchInput')) $('studySearchInput').value = '';
      renderStudyView();
    });

    $('chkStudyShowExp')?.addEventListener('change', (e) => {
      state.study.showExp = Boolean(e.target.checked);
      renderStudyView();
    });

    $('chkStudyMaskAnswer')?.addEventListener('change', (e) => {
      state.study.maskAnswer = Boolean(e.target.checked);
      const container = $('studySectionsContainer');
      if (container) {
        container.classList.toggle('study-mask-mode', state.study.maskAnswer);
        container.querySelectorAll('.study-qa-card.is-revealed').forEach(el => el.classList.remove('is-revealed'));
      }
    });

    $('btnStudyToggleAllSections')?.addEventListener('click', () => {
      state.study.allExpanded = !state.study.allExpanded;
      document.querySelectorAll('#studySectionsContainer .study-section-card').forEach(det => {
        det.open = state.study.allExpanded;
      });
      const btn = $('btnStudyToggleAllSections');
      if (btn) {
        btn.textContent = state.study.allExpanded ? '📂 Thu gọn các mục' : '📂 Mở rộng tất cả';
      }
    });

    $('btnStudyCopyText')?.addEventListener('click', copyCleanStudyText);

    $('btnStudyPrint')?.addEventListener('click', () => {
      document.querySelectorAll('#studySectionsContainer .study-section-card').forEach(det => {
        det.open = true;
      });
      window.print();
    });

    $('btnStudyBackDeck')?.addEventListener('click', () => {
      switchView('deck');
    });
  }

  // ==========================================================================
  // Event Listeners Wiring
  // ==========================================================================

  function bindEvents() {
    // Topbar & Sidebar
    $('btnToggleSidebar')?.addEventListener('click', () => {
      $('sidebar')?.classList.toggle('open');
    });

    $('brandHome')?.addEventListener('click', () => switchView('deck'));
    $('btnOpenImport')?.addEventListener('click', () => switchView('import'));
    $('btnCancelImport')?.addEventListener('click', () => switchView('deck'));

    $('btnOpenStudy')?.addEventListener('click', () => {
      if (state.activeView === 'quiz' && !confirm('Bạn đang làm dở bài Quiz. Chuyển sang mục Đọc Đáp Án?')) {
        return;
      }
      switchView('study');
    });

    $('btnReadCurrentDeck')?.addEventListener('click', () => {
      const deck = getSelectedDeck();
      if (deck) {
        state.study.subject = getDeckSubjectKey(deck);
        state.study.deckMode = deck.id;
      }
      switchView('study');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    bindStudyEvents();

    $('btnThemeToggle')?.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'dark';
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });

    $('deckSearchInput')?.addEventListener('input', renderSidebar);

    document.querySelectorAll('#subjectFilterTabs .subj-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        state.subjectFilter = tab.dataset.subj || 'all';
        document.querySelectorAll('#subjectFilterTabs .subj-tab').forEach(t => {
          t.classList.toggle('active', t === tab);
        });
        if (state.activeView === 'deck') {
          const cur = getSelectedDeck();
          if (!cur || !matchesSubjectFilter(cur, state.subjectFilter)) {
            const firstMatch = state.decks.find(d => matchesSubjectFilter(d, state.subjectFilter));
            if (firstMatch) {
              state.selectedDeckId = firstMatch.id;
              state.editorShowAll = false;
              renderDeckDashboard();
            }
          }
        }
        renderSidebar();
      });
    });

    $('btnResetPresets')?.addEventListener('click', () => {
      if (confirm('Khôi phục lại trọn bộ đề gốc (200 câu Năng lực số + 605 câu Pháp luật đại cương + 450 câu Triết học + 5 mã đề Kinh tế vi mô)? Các đề riêng bạn tự thêm vẫn được giữ nguyên.')) {
        resetPresetDecks();
      }
    });

    // Rich Paste Editor & File Dropzone
    const editor = $('richPasteEditor');
    let previewTimer = null;
    const triggerDebouncedPreview = () => {
      clearTimeout(previewTimer);
      previewTimer = setTimeout(updateLiveImportPreview, 140);
    };

    editor?.addEventListener('input', triggerDebouncedPreview);
    $('quickAnswerKeyInput')?.addEventListener('input', triggerDebouncedPreview);
    $('chkSplitMultiExams')?.addEventListener('change', updateLiveImportPreview);
    $('chkUseKnowledgeBase')?.addEventListener('change', updateLiveImportPreview);

    editor?.addEventListener('paste', (e) => {
      const cb = e.clipboardData;
      if (!cb) return;

      // Check direct image paste (e.g. screenshot)
      const items = [...(cb.items || [])];
      const imgItem = items.find(it => it.type.startsWith('image/'));
      if (imgItem && !cb.getData('text/html')) {
        e.preventDefault();
        const file = imgItem.getAsFile();
        const reader = new FileReader();
        reader.onload = () => {
          const img = document.createElement('img');
          img.src = reader.result;
          editor.appendChild(img);
          triggerDebouncedPreview();
        };
        reader.readAsDataURL(file);
        return;
      }

      const htmlData = cb.getData('text/html');
      if (htmlData && /<(img|table|b|strong|u|mark|span|p)\b/i.test(htmlData)) {
        e.preventDefault();
        const cleanHtml = sanitizePastedHtml(htmlData);
        document.execCommand('insertHTML', false, cleanHtml);
        triggerDebouncedPreview();
        return;
      }

      // Plain text fallback preserving tabs and line breaks
      e.preventDefault();
      const plain = cb.getData('text/plain');
      document.execCommand('insertText', false, plain);
      triggerDebouncedPreview();
    });

    $('btnLoadSamplePaste')?.addEventListener('click', () => {
      const sampleSlice = (window.RAW_SAMPLE_EXAM_TEXT || '').split('------------------------ HẾT ------------------------')[0] + '\n------------------------ HẾT ------------------------';
      editor.innerText = sampleSlice.trim();
      updateLiveImportPreview();
      showToast('📋 Đã dán thử Mã đề 101 vào khung nhận diện!');
    });

    $('btnClearPaste')?.addEventListener('click', () => {
      editor.innerHTML = '';
      $('quickAnswerKeyInput').value = '';
      $('customDeckTitleInput').value = '';
      updateLiveImportPreview();
    });

    const dropzone = $('fileDropzone');
    const fileInput = $('fileUploadInput');
    dropzone?.addEventListener('click', () => fileInput?.click());
    dropzone?.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });
    dropzone?.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
    dropzone?.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      const file = e.dataTransfer?.files?.[0];
      if (file) handleDroppedOrSelectedFile(file);
    });
    fileInput?.addEventListener('change', () => {
      if (fileInput.files?.[0]) {
        handleDroppedOrSelectedFile(fileInput.files[0]);
        fileInput.value = '';
      }
    });

    $('btnProcessImport')?.addEventListener('click', () => {
      const newDecks = getImportPreviewDecks();
      if (newDecks.length === 0) return;

      state.decks = [...newDecks, ...state.decks];
      state.selectedDeckId = newDecks[0].id;
      saveDecks();

      editor.innerHTML = '';
      $('quickAnswerKeyInput').value = '';
      $('customDeckTitleInput').value = '';

      const totalQ = newDecks.reduce((s, d) => s + d.questions.length, 0);
      showToast(`🚀 Đã tạo ${newDecks.length} bộ đề (${totalQ} câu trắc nghiệm)!`);
      switchView('deck');
    });

    // Deck Dashboard Actions
    document.querySelectorAll('input[name="quizMode"]').forEach(radio => {
      radio.addEventListener('change', () => {
        const mode = document.querySelector('input[name="quizMode"]:checked')?.value;
        $('modeCardPractice')?.classList.toggle('active', mode === 'practice');
        $('modeCardExam')?.classList.toggle('active', mode === 'exam');
        $('autoNextWrap')?.classList.toggle('hidden', mode === 'exam');
      });
    });

    $('btnStartQuiz')?.addEventListener('click', () => startQuizSession());
    $('btnStartVoiceQuiz')?.addEventListener('click', () => startQuizSession({ forceVoice: true }));

    $('chkStartWithVoice')?.addEventListener('change', (e) => {
      if (e.target.checked) {
        startVoiceControl({ fromSetup: true });
      } else if (state.voice.setupTestActive || state.voice.status === 'error') {
        stopVoiceControl({ silent: true, clearError: true });
      }
    });

    $('btnTestVoiceSetup')?.addEventListener('click', () => {
      if (state.voice.setupTestActive && state.voice.enabled) {
        stopVoiceControl({ clearError: true });
      } else {
        if ($('chkStartWithVoice')) $('chkStartWithVoice').checked = true;
        startVoiceControl({ fromSetup: true });
      }
    });

    $('btnSetupVoiceRetry')?.addEventListener('click', () => {
      startVoiceControl({ fromSetup: true });
    });

    $('btnSetupVoiceKeyboardMode')?.addEventListener('click', () => {
      startQuizSession({ forceVoice: false });
      activateDictationFallbackMode();
    });

    $('btnSetupVoiceStop')?.addEventListener('click', () => {
      stopVoiceControl({ silent: true, clearError: true });
    });

    $('btnAiSolveDeck')?.addEventListener('click', autoSolveMissingAnswersWithAI);

    $('btnRenameDeck')?.addEventListener('click', () => {
      const deck = getSelectedDeck();
      if (!deck) return;
      const next = prompt('Nhập tên mới cho bộ đề:', deck.title);
      if (next && next.trim()) {
        deck.title = next.trim();
        saveDecks();
        renderDeckDashboard();
        renderSidebar();
      }
    });

    $('btnDeleteDeck')?.addEventListener('click', () => {
      const deck = getSelectedDeck();
      if (!deck) return;
      if (!confirm(`Bạn có chắc muốn xóa bộ đề "${deck.title}"?`)) return;
      state.decks = state.decks.filter(d => d.id !== deck.id);
      saveDecks();
      state.selectedDeckId = state.decks[0]?.id || null;
      renderSidebar();
      switchView(state.selectedDeckId ? 'deck' : 'import');
      showToast('🗑️ Đã xóa bộ đề.');
    });

    $('btnTogglePresetLock')?.addEventListener('click', () => {
      state.allowPresetAnswerEdit = !state.allowPresetAnswerEdit;
      const d = getSelectedDeck();
      if (d) renderDeckQuestionEditor(d);
      showToast(
        state.allowPresetAnswerEdit
          ? '🔓 Đã mở khóa sửa đáp án đề gốc (mọi chỉnh sửa sẽ tự đồng bộ các bộ đề cùng môn).'
          : '🔒 Đã khóa bảo vệ đáp án đề gốc chống bấm nhầm.'
      );
    });

    $('questionFilterInput')?.addEventListener('input', () => {
      const d = getSelectedDeck();
      if (d) renderDeckQuestionEditor(d);
    });
    $('questionStatusFilter')?.addEventListener('change', () => {
      const d = getSelectedDeck();
      if (d) renderDeckQuestionEditor(d);
    });
    $('btnToggleQuestionList')?.addEventListener('click', () => {
      state.showQuestionEditor = !state.showQuestionEditor;
      const d = getSelectedDeck();
      if (d) renderDeckQuestionEditor(d);
    });

    // Active Quiz Controls
    $('btnPrevQuestion')?.addEventListener('click', () => {
      if (state.quiz && state.quiz.currentIndex > 0) {
        state.quiz.currentIndex--;
        renderActiveQuizQuestion();
      }
    });

    $('btnNextQuestion')?.addEventListener('click', () => {
      const qz = state.quiz;
      if (!qz) return;
      if (qz.currentIndex < qz.items.length - 1) {
        qz.currentIndex++;
        renderActiveQuizQuestion();
      } else {
        finishQuizSession();
      }
    });

    $('btnFlagQuestion')?.addEventListener('click', () => {
      const qz = state.quiz;
      if (!qz) return;
      const item = qz.items[qz.currentIndex];
      item.flagged = !item.flagged;
      renderActiveQuizQuestion();
    });

    $('btnVoiceToggle')?.addEventListener('click', () => {
      toggleVoiceControl();
    });

    $('voiceSensitivitySelect')?.addEventListener('change', (e) => {
      setVoiceSensitivity(e.target.value);
    });

    $('setupVoiceSensitivitySelect')?.addEventListener('change', (e) => {
      setVoiceSensitivity(e.target.value);
    });

    $('btnVoiceRetry')?.addEventListener('click', () => {
      startVoiceControl();
    });

    $('btnVoiceKeyboardMode')?.addEventListener('click', () => {
      activateDictationFallbackMode();
    });

    $('btnCloseDictationMode')?.addEventListener('click', () => {
      stopVoiceControl({ clearError: true });
    });

    $('btnVoiceBannerClose')?.addEventListener('click', () => {
      stopVoiceControl({ silent: true, clearError: true });
    });

    $('voiceDictationInput')?.addEventListener('input', handleDictationInputEvent);

    $('btnSubmitQuiz')?.addEventListener('click', () => {
      const qz = state.quiz;
      if (!qz) return;
      const unanswered = qz.items.filter(i => i.userChoice === null).length;
      if (qz.mode === 'exam' && unanswered > 0) {
        if (!confirm(`Bạn còn ${unanswered} câu chưa chọn đáp án. Vẫn nộp bài ngay?`)) return;
      }
      finishQuizSession();
    });

    $('btnExitQuiz')?.addEventListener('click', () => {
      if (confirm('Thoát phiên làm bài hiện tại và quay về trang bộ đề?')) {
        switchView('deck');
      }
    });

    // Keyboard shortcuts inside Active Quiz
    document.addEventListener('keydown', (e) => {
      if (state.activeView !== 'quiz' || !state.quiz) return;
      const tag = (e.target?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.target?.isContentEditable) return;

      const key = e.key.toUpperCase();
      const qz = state.quiz;
      const curItem = qz.items[qz.currentIndex];

      const keyToIdx = { '1': 0, '2': 1, '3': 2, '4': 3, '5': 4, 'A': 0, 'B': 1, 'C': 2, 'D': 3, 'E': 4 };
      if (key in keyToIdx) {
        const opt = curItem.options[keyToIdx[key]];
        if (opt) {
          e.preventDefault();
          handleSelectOption(opt.label);
        }
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (qz.currentIndex < qz.items.length - 1) {
          qz.currentIndex++;
          renderActiveQuizQuestion();
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (qz.currentIndex > 0) {
          qz.currentIndex--;
          renderActiveQuizQuestion();
        }
      } else if (key === 'F') {
        e.preventDefault();
        curItem.flagged = !curItem.flagged;
        renderActiveQuizQuestion();
      } else if (key === 'M') {
        e.preventDefault();
        toggleVoiceControl();
      }
    });

    // Result Screen Controls
    $('btnBackToDeck')?.addEventListener('click', () => switchView('deck'));
    $('btnRetryAllQuiz')?.addEventListener('click', () => startQuizSession());

    $('btnRetryWrongOnly')?.addEventListener('click', () => {
      const qz = state.quiz;
      const deck = state.decks.find(d => d.id === qz?.deckId);
      if (!qz || !deck) return;

      const retryOrigIds = new Set(
        qz.items
          .filter(i => !i.correctLabel || i.userChoice !== i.correctLabel)
          .map(i => i.origQuestionId)
      );
      const retryQuestions = deck.questions.filter(q => retryOrigIds.has(q.id));
      if (retryQuestions.length > 0) {
        startQuizSession({ customQuestions: retryQuestions, forceMode: 'practice' });
      }
    });

    document.querySelectorAll('#reviewFilterPills .pill').forEach(pill => {
      pill.addEventListener('click', () => {
        state.reviewFilter = pill.dataset.filter;
        document.querySelectorAll('#reviewFilterPills .pill').forEach(p => {
          p.classList.toggle('active', p === pill);
        });
        renderReviewList();
      });
    });

    // Modals closing
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => {
        $(btn.dataset.closeModal)?.classList.add('hidden');
      });
    });

    $('btnCloseLightbox')?.addEventListener('click', () => $('imageLightbox')?.classList.add('hidden'));
    $('imageLightbox')?.addEventListener('click', (e) => {
      if (e.target.id === 'imageLightbox') $('imageLightbox').classList.add('hidden');
    });

    // Quick Key Modal
    $('btnQuickPasteKeyModal')?.addEventListener('click', () => {
      $('modalQuickKeyTextarea').value = '';
      $('modalQuickKey')?.classList.remove('hidden');
    });

    $('btnApplyQuickKey')?.addEventListener('click', () => {
      const deck = getSelectedDeck();
      if (!deck) return;
      if (deck.isPreset && !confirm('Bộ đề gốc này đã có sẵn đáp án chuẩn được thẩm định. Bạn có chắc muốn ghi đè bằng bảng đáp án vừa dán?')) {
        return;
      }
      const map = window.QuizParser.parseAnswerKeyString($('modalQuickKeyTextarea').value);
      const entries = Object.entries(map);
      if (entries.length === 0) {
        showToast('⚠️ Không đọc được đáp án nào, hãy kiểm tra lại cú pháp (VD: 1A 2B 3C...).');
        return;
      }
      let updated = 0;
      deck.questions.forEach((q, idx) => {
        const hit = map[q.number] || map[idx + 1];
        if (hit && q.options.some(o => o.label === hit)) {
          q.answer = hit;
          syncQuestionAnswerAcrossDecks(q, hit);
          updated++;
        }
      });
      saveDecks();
      $('modalQuickKey')?.classList.add('hidden');
      renderDeckDashboard();
      renderSidebar();
      showToast(`✅ Đã áp dụng & đồng bộ đáp án cho ${updated} câu hỏi!`);
    });

    // Merge Decks Modal
    $('btnMergeDecks')?.addEventListener('click', () => {
      const box = $('mergeDeckChecklist');
      box.innerHTML = state.decks.map(d => `
        <label class="checkbox-label">
          <input type="checkbox" class="chk-merge-item" value="${escapeHtml(d.id)}" ${d.code !== 'BANK' ? 'checked' : ''} />
          <span>${escapeHtml(d.title)} <span class="muted">(${d.questions.length} câu)</span></span>
        </label>
      `).join('');
      $('modalMerge')?.classList.remove('hidden');
    });

    $('btnConfirmMerge')?.addEventListener('click', () => {
      const checkedIds = [...document.querySelectorAll('.chk-merge-item:checked')].map(el => el.value);
      const chosenDecks = state.decks.filter(d => checkedIds.includes(d.id));
      if (chosenDecks.length < 2) {
        showToast('⚠️ Hãy chọn ít nhất 2 bộ đề để gộp & lọc câu trùng.');
        return;
      }
      const totalBefore = chosenDecks.reduce((s, d) => s + d.questions.length, 0);
      const title = ($('mergeDeckTitle').value || 'Ngân hàng câu hỏi tổng hợp').trim();
      const merged = window.QuizParser.mergeAndDeduplicateDecks(chosenDecks, title);

      state.decks.unshift(merged);
      state.selectedDeckId = merged.id;
      saveDecks();
      $('modalMerge')?.classList.add('hidden');
      renderSidebar();
      switchView('deck');
      showToast(`✨ Đã gộp ${totalBefore} câu → Lọc còn ${merged.questions.length} câu duy nhất (loại ${totalBefore - merged.questions.length} câu trùng)!`);
    });

    // JSON Backup Modal
    $('btnExportImportJson')?.addEventListener('click', () => {
      $('modalJson')?.classList.remove('hidden');
    });
    $('btnExportAllJson')?.addEventListener('click', () => {
      downloadJson(state.decks, `quizforge-all-decks-${new Date().toISOString().slice(0, 10)}.json`);
    });
    $('btnExportCurrentJson')?.addEventListener('click', () => {
      const deck = getSelectedDeck();
      if (deck) downloadJson(deck, `quizforge-${deck.code || 'deck'}.json`);
    });
    $('jsonImportFileInput')?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const text = await file.text();
      importDecksFromJsonString(text);
      e.target.value = '';
    });

    // AI Settings Modal
    $('btnAiSettings')?.addEventListener('click', () => {
      $('geminiApiKeyInput').value = localStorage.getItem(STORAGE_KEYS.AI_KEY) || '';
      $('geminiModelSelect').value = localStorage.getItem(STORAGE_KEYS.AI_MODEL) || 'gemini-2.5-flash';
      $('modalAi')?.classList.remove('hidden');
    });
    $('btnSaveAiKey')?.addEventListener('click', () => {
      localStorage.setItem(STORAGE_KEYS.AI_KEY, $('geminiApiKeyInput').value.trim());
      localStorage.setItem(STORAGE_KEYS.AI_MODEL, $('geminiModelSelect').value);
      $('modalAi')?.classList.add('hidden');
      showToast('💾 Đã lưu cấu hình Gemini AI!');
    });
  }

  // ==========================================================================
  // Boot
  // ==========================================================================

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    loadInitialData();
    bindEvents();
    renderSidebar();
    switchView(state.decks.length > 0 ? 'deck' : 'import');
  });
})();
