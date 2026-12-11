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

  const CURRENT_PRESET_VERSION = 'v5_nls200_pldc605';

  const state = {
    decks: [],
    stats: {}, // deckId -> { attempts, bestScore10, wrongIds: [] }
    selectedDeckId: null,
    subjectFilter: 'all', // 'all' | 'nls' | 'pldc' | 'triet' | 'ktvm' | 'custom'
    activeView: 'deck', // 'import' | 'deck' | 'quiz' | 'result'
    showQuestionEditor: true,
    editorShowAll: false,

    // Active quiz session
    quiz: null,
    timerInterval: null,
    reviewFilter: 'all'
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
  }

  function switchView(viewName) {
    if (viewName !== 'quiz') {
      stopQuizTimer();
    }
    state.activeView = viewName;

    const views = {
      import: $('viewImport'),
      deck: $('viewDeck'),
      quiz: $('viewQuiz'),
      result: $('viewResult')
    };

    Object.entries(views).forEach(([k, el]) => {
      if (!el) return;
      el.classList.toggle('hidden', k !== viewName);
    });

    if (viewName === 'deck') {
      renderDeckDashboard();
    } else if (viewName === 'import') {
      updateLiveImportPreview();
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

    // Click to set/toggle answer directly
    container.querySelectorAll('.editor-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const qId = btn.dataset.qid;
        const label = btn.dataset.label;
        const targetQ = deck.questions.find(x => x.id === qId);
        if (!targetQ) return;
        targetQ.answer = label;
        saveDecks();
        renderDeckDashboard();
        renderSidebar();
        showToast(`✅ Đã đặt đáp án Câu ${targetQ.number} là ${label}`);
      });
    });

    bindZoomableImages(container);
  }

  // ==========================================================================
  // VIEW 3: ACTIVE QUIZ ENGINE (Practice & Exam Modes)
  // ==========================================================================

  function startQuizSession({ customQuestions = null, forceMode = null } = {}) {
    const deck = getSelectedDeck();
    if (!deck || deck.questions.length === 0) return;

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
        opts = shuffleArray(opts);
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

    switchView('quiz');
    startQuizTimer();
    renderActiveQuizQuestion();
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

    $('btnPrevQuestion').disabled = qz.currentIndex === 0;
    $('btnNextQuestion').textContent = qz.currentIndex === total - 1 ? '🏁 Nộp bài' : 'Câu tiếp →';
  }

  function handleSelectOption(chosenLabel) {
    const qz = state.quiz;
    if (!qz || qz.finished) return;
    const item = qz.items[qz.currentIndex];

    item.userChoice = chosenLabel;

    if (qz.mode === 'practice') {
      item.checkedInPractice = true;
      renderActiveQuizQuestion();

      if (qz.autoNext && item.correctLabel && chosenLabel === item.correctLabel) {
        setTimeout(() => {
          if (state.quiz === qz && qz.currentIndex < qz.items.length - 1) {
            qz.currentIndex++;
            renderActiveQuizQuestion();
          }
        }, 550);
      }
    } else {
      renderActiveQuizQuestion();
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
    sessionItem.correctLabel = newDisplayLabel;
    const optObj = sessionItem.options.find(o => o.label === newDisplayLabel);
    const origLabel = optObj ? optObj.origLabel : newDisplayLabel;

    const deck = state.decks.find(d => d.id === state.quiz.deckId);
    if (deck) {
      const origQ = deck.questions.find(q => q.id === sessionItem.origQuestionId);
      if (origQ) {
        origQ.answer = origLabel;
        saveDecks();
      }
    }
    renderActiveQuizQuestion();
    showToast(`✅ Đã cập nhật đáp án gốc thành ${origLabel}!`);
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
  // VIEW 4: FINISH QUIZ, SCORING & REVIEW
  // ==========================================================================

  function finishQuizSession() {
    const qz = state.quiz;
    if (!qz) return;
    qz.finished = true;
    stopQuizTimer();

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
          updated++;
        }
      });
      saveDecks();
      $('modalQuickKey')?.classList.add('hidden');
      renderDeckDashboard();
      renderSidebar();
      showToast(`✅ Đã áp dụng đáp án cho ${updated} câu hỏi!`);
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
