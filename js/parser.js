/**
 * Smart Vietnamese Quiz Parser Engine (parser.js)
 * Supports:
 *  - Plain text copy-paste (single or multi-exam codes: Mã đề 101, 102...)
 *  - Rich HTML paste from Microsoft Word / Google Docs / Web (preserves images + bold/red/underlined answer highlights)
 *  - .docx upload (via mammoth.js HTML output)
 *  - Inline answer markers (*A., [A], bold/underline/red highlight, "Đáp án: A")
 *  - Separate quick answer-key strings ("1A 2B 3C...", "ABCD...", filled answer tables)
 *  - Knowledge-base fingerprint matching (auto-fills verified answers, diagrams & explanations)
 */

(function (global) {
  'use strict';

  /**
   * Normalize Vietnamese question text into a compact fingerprint for deduplication & KB matching
   */
  function normalizeFingerprint(text) {
    if (!text) return '';
    return text
      .toLowerCase()
      .normalize('NFC')
      .replace(/^(?:câu\s*(?:hỏi\s*)?|question\s*|bài\s*)\d+\s*[\.\:\)\-\/]?\s*/i, '')
      .replace(/__img_token_\d+__/g, '')
      .replace(/[\s\u00A0]+/g, ' ')
      .replace(/[^\p{L}\p{N}]+/gu, '')
      .trim();
  }

  /**
   * Normalize option text for order-independent matching across shuffled exam codes
   */
  function normalizeOptionText(text) {
    if (!text) return '';
    return text
      .toLowerCase()
      .normalize('NFC')
      .replace(/[\s\u00A0]+/g, '')
      .replace(/[\.\,\;\:\!\?]+$/g, '')
      .trim();
  }

  /**
   * Detect if an HTML element has visual answer-marking styles (red/colored text, highlight background, underline, bold)
   */
  function getElementEmphasisFlags(el) {
    const tag = el.tagName ? el.tagName.toLowerCase() : '';
    const style = (el.getAttribute && (el.getAttribute('style') || '')).toLowerCase();
    let isBold = tag === 'b' || tag === 'strong' || /font-weight\s*:\s*(bold|[6-9]00)/.test(style);
    let isUnderlined = tag === 'u' || /text-decoration[^;]*underline/.test(style);
    let isHighlighted = tag === 'mark' || /background(-color)?\s*:\s*(?!transparent|none|#fff|#ffffff|rgb\(\s*255\s*,\s*255\s*,\s*255\s*\)|white)/.test(style);
    let isColored = false;

    const colorMatch = style.match(/(?:^|;|\s)color\s*:\s*([^;]+)/);
    if (colorMatch) {
      const c = colorMatch[1].trim();
      // Non-black/non-dark-gray text color (e.g. red, blue, green used by teachers to mark correct option)
      if (
        c &&
        !/^(#000|#000000|#111|#222|#333|black|windowtext|inherit|initial|rgb\(\s*0\s*,\s*0\s*,\s*0\s*\))$/i.test(c)
      ) {
        isColored = true;
      }
    }
    return { isBold, isUnderlined, isHighlighted, isColored };
  }

  /**
   * Convert a rich HTML container (from Word paste or Mammoth .docx) into structured text + extracted image map.
   * Also annotates emphasized options with style markers so highlighted correct answers are auto-detected.
   */
  function htmlToStructuredInput(containerEl) {
    const images = {};
    let imgCounter = 0;

    const blockTags = new Set([
      'p', 'div', 'li', 'tr', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'section', 'article', 'blockquote', 'pre', 'hr', 'table', 'ul', 'ol'
    ]);

    function walk(node) {
      if (!node) return '';
      if (node.nodeType === 3) {
        return node.nodeValue || '';
      }
      if (node.nodeType !== 1) return '';

      const tag = node.tagName.toLowerCase();
      if (tag === 'script' || tag === 'style' || tag === 'meta' || tag === 'link') {
        return '';
      }
      if (tag === 'br') {
        return '\n';
      }
      if (tag === 'img') {
        const src = node.getAttribute('src') || '';
        if (src && (src.startsWith('data:image/') || src.startsWith('blob:') || src.startsWith('http'))) {
          const token = `__IMG_TOKEN_${imgCounter++}__`;
          images[token] = src;
          return `\n${token}\n`;
        }
        return '';
      }

      // Check emphasis for inline answer detection
      const flags = getElementEmphasisFlags(node);
      let inner = '';
      for (const child of node.childNodes) {
        inner += walk(child);
      }

      // If this element strongly marks an option start like "A. ..." or EPU bank "A ..."
      const trimmed = inner.trim();
      if ((flags.isHighlighted || flags.isColored || flags.isUnderlined || flags.isBold) && /^[A-E](?:\s*[\.\)]|\s+\S)/.test(trimmed)) {
        // Priority: highlight/color/underline > bold
        const kind = (flags.isHighlighted || flags.isColored || flags.isUnderlined) ? '__ANS_STRONG__' : '__ANS_BOLD__';
        if (!trimmed.startsWith('__ANS_')) {
          inner = inner.replace(/^(\s*)([A-E](?:\s*[\.\)]|\s+))/, `$1${kind}$2`);
        }
      }

      if (tag === 'td' || tag === 'th') {
        return inner.replace(/\n+/g, ' ').trim() + '\t';
      }
      if (blockTags.has(tag)) {
        return '\n' + inner + '\n';
      }
      return inner;
    }

    const rawText = walk(containerEl)
      .replace(/\r\n/g, '\n')
      .replace(/\u00A0/g, ' ')
      .replace(/\n{3,}/g, '\n\n');

    return { text: rawText, images };
  }

  /**
   * Parse a quick answer-key string into a 1-based index -> letter ('A'..'E') map.
   * Supports:
   *  - "1A 2B 3C 4D..." or "1.A, 2.B; 3:C" or "Câu 1: A"
   *  - Pure continuous letters: "CBADB..." (e.g. 40 letters)
   *  - Pasted 2-row table ("Câu 1 2 3 ... \n Đ.án A B C ...")
   */
  function parseAnswerKeyString(ansText) {
    const map = {};
    if (!ansText || !ansText.trim()) return map;
    const clean = ansText.trim();

    // Case 1: Pure letter sequence (with optional spaces/commas, no digits)
    const lettersOnly = clean.replace(/[\s\,\;\|\-]+/g, '');
    if (/^[A-Ea-e]{2,}$/.test(lettersOnly) && !/\d/.test(clean)) {
      for (let i = 0; i < lettersOnly.length; i++) {
        map[i + 1] = lettersOnly[i].toUpperCase();
      }
      return map;
    }

    // Case 2: Table rows like "| Câu | 1 | 2 | 3 |" and "| Đ.án | A | B | C |"
    const lines = clean.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    for (let i = 0; i < lines.length - 1; i++) {
      if (/(?:câu|stt)/i.test(lines[i]) && /(?:đ\.?\s*án|đáp\s*án)/i.test(lines[i + 1])) {
        const nums = lines[i].match(/\d+/g) || [];
        const ansCells = lines[i + 1]
          .replace(/^.*?(?:đ\.?\s*án|đáp\s*án)\s*\|?/i, '')
          .split(/[\|\t]+/)
          .map(s => s.trim())
          .filter(s => /^[A-Ea-e]$/.test(s));
        if (nums.length > 0 && ansCells.length === nums.length) {
          nums.forEach((n, idx) => {
            map[parseInt(n, 10)] = ansCells[idx].toUpperCase();
          });
        }
      }
    }
    if (Object.keys(map).length > 0) return map;

    // Case 3: Pairs like "1.A", "1A", "Câu 1: B", "1 - C"
    const pairRegex = /(?:câu\s*)?(\d{1,4})\s*[.:)\s-]?\s*([A-Ea-e])(?![\p{L}\d])/giu;
    let m;
    while ((m = pairRegex.exec(clean)) !== null) {
      const qNum = parseInt(m[1], 10);
      if (qNum >= 1 && qNum <= 2000) {
        map[qNum] = m[2].toUpperCase();
      }
    }
    return map;
  }

  /**
   * Split multi-exam document into individual exam blocks when headers like "MÃ ĐỀ: 101" appear
   */
  function splitIntoExamBlocks(rawText, splitMultiExams = true) {
    const normalized = rawText.replace(/\r\n/g, '\n');

    // Look for "MÃ ĐỀ: 101" or "ĐỀ SỐ 1" headers
    const lines = normalized.split('\n');
    const headerIndices = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const codeMatch = line.match(/MÃ\s*ĐỀ\s*[\:\-]?\s*([A-Z0-9]{1,10})/i);
      if (codeMatch) {
        // Extract subject & time if present on same or adjacent lines
        const contextSlice = lines.slice(Math.max(0, i - 1), Math.min(lines.length, i + 4)).join(' ');
        const subjMatch = contextSlice.match(/(?:Học\s*phần|Môn(?:\s*thi|\s*học)?)\s*[\:\-]\s*([^\|\n\r]+?)(?=\s{2,}|Hình\s*thức|Thời\s*gian|\||$)/i);
        const timeMatch = contextSlice.match(/Thời\s*gian(?:\s*làm\s*bài)?\s*[\:\-]?\s*(\d+)\s*phút/i);

        headerIndices.push({
          lineIndex: i,
          code: codeMatch[1].trim(),
          subject: subjMatch ? subjMatch[1].trim() : '',
          duration: timeMatch ? parseInt(timeMatch[1], 10) : 40
        });
      }
    }

    if (!splitMultiExams || headerIndices.length <= 1) {
      const first = headerIndices[0];
      let title = 'Đề trắc nghiệm mới';
      if (first) {
        title = first.subject
          ? `${first.subject} - Mã đề ${first.code}`
          : `Mã đề ${first.code}`;
      }
      return [{
        title,
        code: first ? first.code : '',
        subject: first ? first.subject : '',
        duration: first ? first.duration : 40,
        text: normalized
      }];
    }

    const blocks = [];
    for (let idx = 0; idx < headerIndices.length; idx++) {
      const curr = headerIndices[idx];
      const startLine = curr.lineIndex;
      const endLine = idx + 1 < headerIndices.length ? headerIndices[idx + 1].lineIndex : lines.length;
      const sliceText = lines.slice(startLine, endLine).join('\n');
      const title = curr.subject
        ? `${curr.subject} — Mã đề ${curr.code}`
        : `Mã đề ${curr.code}`;
      blocks.push({
        title,
        code: curr.code,
        subject: curr.subject,
        duration: curr.duration || 40,
        text: sliceText
      });
    }
    return blocks;
  }

  /**
   * Extract trailing or embedded answer key section (if any) & strip exam header/footer noise
   */
  function extractAnswersAndCleanLines(blockText) {
    let embeddedAnswerMap = {};

    // Check if there's an explicit "ĐÁP ÁN" / "BẢNG ĐÁP ÁN" section at the bottom
    const dapAnSectionMatch = blockText.match(/\n\s*(?:BẢNG\s*ĐÁP\s*ÁN|ĐÁP\s*ÁN\s*THAM\s*KHẢO|ĐÁP\s*ÁN)\s*\n([\s\S]+)$/i);
    let mainText = blockText;
    if (dapAnSectionMatch) {
      const parsedEndMap = parseAnswerKeyString(dapAnSectionMatch[1]);
      if (Object.keys(parsedEndMap).length >= 2) {
        embeddedAnswerMap = { ...embeddedAnswerMap, ...parsedEndMap };
        mainText = blockText.slice(0, dapAnSectionMatch.index);
      }
    }

    // Check if PHIẾU TRẢ LỜI at top actually has filled answers
    const topTableAnswers = parseAnswerKeyString(mainText.slice(0, 1500));
    if (Object.keys(topTableAnswers).length >= 3) {
      embeddedAnswerMap = { ...topTableAnswers, ...embeddedAnswerMap };
    }

    const rawLines = mainText.split('\n');
    const cleanedLines = [];

    for (const line of rawLines) {
      const t = line.trim();
      if (!t) continue;

      // Strip typical Vietnamese exam & Studocu/Studeersnel boilerplate lines
      if (/^[-─=_*]{4,}\s*HẾT\s*[-─=_*]{4,}$/i.test(t)) continue;
      if (/^HẾT\.?$/i.test(t)) continue;
      if (/^PHIẾU\s*TRẢ\s*LỜI/i.test(t)) continue;
      if (/^NỘI\s*DUNG\s*ĐỀ\s*THI$/i.test(t)) continue;
      if (/^Downloaded\s+by\s+/i.test(t)) continue;
      if (/^Scan\s+to\s+open\s+on\s+Studeersnel$/i.test(t)) continue;
      if (/^Studocu\s+is\s+not\s+sponsored/i.test(t)) continue;
      if (/^lOMoARcPSD\|/i.test(t)) continue;
      if (/^\[\<\d+_Chương\d+\>\]/i.test(t)) continue;
      if (/^\d{1,3}$/.test(t)) continue; // Standalone page number line
      if (/^Họ\s*và\s*tên(?:\s*sinh\s*viên|\s*thí\s*sinh)?\s*[\:\.]/i.test(t)) continue;
      if (/^Lớp\s*[\:\.].*?(?:Số\s*báo\s*danh|Phòng\s*thi)/i.test(t)) continue;
      if (/^\|\s*(?:Câu|Đ\.?\s*án)\s*\|/i.test(t)) continue;
      if (/MÃ\s*ĐỀ\s*[\:\-]?\s*[A-Z0-9]+/i.test(t) && (t.startsWith('|') || /TRƯỜNG|ĐỀ\s*KIỂM\s*TRA|ĐỀ\s*THI/i.test(t))) continue;

      cleanedLines.push(line);
    }

    return { cleanedLines, embeddedAnswerMap };
  }

  /**
   * Parse individual questions from cleaned lines of one exam block
   */
  function parseQuestionsFromLines(cleanedLines, imagesMap, externalAnswerMap) {
    // Determine whether this exam uses explicit "Câu <n>" prefixes
    const cauPrefixCount = cleanedLines.filter(l =>
      /^\s*(?:Câu\s*(?:hỏi\s*)?|Question\s*)\d{1,4}\s*[\.\:\)\-\/\s]/i.test(l)
    ).length;

    const useStrictCauPrefix = cauPrefixCount >= 2;

    const qStartRegex = useStrictCauPrefix
      ? /^\s*(?:Câu\s*(?:hỏi\s*)?|Question\s*)(\d{1,4})\s*[\.\:\)\-\/]?\s*(.*)$/i
      : /^\s*(?:Câu\s*(?:hỏi\s*)?|Question\s*)?(\d{1,4})\s*[\.\:\)]\s+(.+)$/i;

    const rawChunks = [];
    let currentChunk = null;

    for (const line of cleanedLines) {
      // Check if line starts an option A-E (never treat an option line as a question start)
      if (/^\s*(?:__ANS_(?:STRONG|BOLD)__|\*+|\[x\])?\s*[A-E]\s*[\.\)]/i.test(line)) {
        if (currentChunk) currentChunk.lines.push(line);
        continue;
      }

      const m = line.match(qStartRegex);
      if (m) {
        if (currentChunk) rawChunks.push(currentChunk);
        currentChunk = {
          origNumber: parseInt(m[1], 10),
          lines: [m[2] || '']
        };
      } else if (currentChunk) {
        currentChunk.lines.push(line);
      }
    }
    if (currentChunk) rawChunks.push(currentChunk);

    const questions = [];

    for (let idx = 0; idx < rawChunks.length; idx++) {
      const chunk = rawChunks[idx];
      const qImages = [];
      let inlineAnswer = null;
      let explanation = '';

      const stemLines = [];
      const optionLines = [];
      let startedOptions = false;

      for (const rawLine of chunk.lines) {
        let line = rawLine;

        // Extract image tokens
        const imgTokens = line.match(/__IMG_TOKEN_\d+__/g);
        if (imgTokens) {
          for (const tk of imgTokens) {
            if (imagesMap && imagesMap[tk]) {
              qImages.push(imagesMap[tk]);
            }
          }
          line = line.replace(/__IMG_TOKEN_\d+__/g, '').trim();
          if (!line) continue;
        }

        // Check inline answer line: "Đáp án: C" or "ĐA: B" or "Answer: A"
        const ansLineMatch = line.match(/^\s*(?:Đáp\s*án(?:\s*đúng)?|Đ\.?\s*A|Answer|Key)\s*[\:\-\=]\s*([A-E])\b(.*)$/i);
        if (ansLineMatch) {
          inlineAnswer = ansLineMatch[1].toUpperCase();
          const tail = (ansLineMatch[2] || '').replace(/^[\s\.\-\–\,]+/, '').trim();
          if (tail) explanation = tail;
          continue;
        }

        // Check inline explanation line: "Giải thích: ..." / "Hướng dẫn: ..."
        const expLineMatch = line.match(/^\s*(?:Giải\s*thích|Lời\s*giải|Hướng\s*dẫn)\s*[\:\-]\s*(.+)$/i);
        if (expLineMatch) {
          explanation = explanation ? `${explanation}\n${expLineMatch[1].trim()}` : expLineMatch[1].trim();
          continue;
        }

        // Option A MUST begin at the start of a line (supports "A. ..." or EPU bank "A ...")
        if (!startedOptions && /^\s*(?:__ANS_(?:STRONG|BOLD)__|\*+|\[x\]|\(x\))?\s*A(?:\s*[\.\)\:]\s*\S*|\s+\S+)/.test(line)) {
          startedOptions = true;
        }

        if (startedOptions) {
          optionLines.push(line);
        } else {
          stemLines.push(line.trim());
        }
      }

      const stemText = stemLines.filter(Boolean).join('\n').trim();
      const joinedOptions = optionLines.join('\n');

      // Sequential option splitter: expects A, then B, then C, then D (and optionally E)
      // An option marker is only valid at start-of-string, newline, tab, or 2+ spaces!
      const parsedOptions = [];
      const strongStyledLetters = [];
      const boldStyledLetters = [];
      const starMarkedLetters = [];

      if (joinedOptions) {
        const letters = ['A', 'B', 'C', 'D', 'E'];

        function findSequentialSplits(regex) {
          let expectedIdx = 0;
          const found = [];
          let cm;
          while ((cm = regex.exec(joinedOptions)) !== null) {
            const letter = cm[3].toUpperCase();
            if (letter === letters[expectedIdx]) {
              found.push({
                letter,
                markerStart: cm.index + cm[1].length,
                contentStart: cm.index + cm[0].length,
                prefixMarker: cm[2] || ''
              });
              expectedIdx++;
              if (expectedIdx >= letters.length) break;
            }
          }
          return found;
        }

        // Pass 1: Strict delimiter (start, newline, tab, or 2+ spaces)
        let splits = findSequentialSplits(
          /(^|\n|\t| {2,})((?:__ANS_(?:STRONG|BOLD)__|\*+|\[x\]|\(x\))?[ \u00A0]*)([A-Ea-e])[ \u00A0]*[\.\)][ \u00A0]*/g
        );

        // Pass 2: Fallback for PDF/chat pastes where tabs collapsed into single spaces
        if (splits.length < 4) {
          const splitsFallback = findSequentialSplits(
            /(^|\n|\s+)((?:__ANS_(?:STRONG|BOLD)__|\*+|\[x\]|\(x\))?[ \u00A0]*)([A-Ea-e])[ \u00A0]*[\.\)\:][ \u00A0]*/g
          );
          if (splitsFallback.length > splits.length) {
            splits = splitsFallback;
          }
        }

        // Pass 3: Fallback for EPU/iTest/Studocu format without dots ("A ... \n B ... \n C ... \n D ..." or "A ... \n A ... \n A ... \n A ...")
        if (splits.length < 2) {
          // Try sequential A B C D at start of lines without dots
          const noDotSeq = findSequentialSplits(
            /(^|\n)[ \u00A0]*((?:__ANS_(?:STRONG|BOLD)__|\*+|\[x\]|\(x\))?[ \u00A0]*)([A-E])[ \u00A0]+(?=\S)/g
          );
          if (noDotSeq.length >= 2) {
            splits = noDotSeq;
          } else {
            // Try repeated "A <option>" format (EPU test bank where all 4 options start with capital 'A ')
            const allARegex = /(^|\n|(?<=[\:\?\”\"]))[ \u00A0]*((?:__ANS_(?:STRONG|BOLD)__|\*+|\[x\]|\(x\))?[ \u00A0]*)A[ \u00A0]+(?=\S)/g;
            const allAFoud = [];
            let am;
            while ((am = allARegex.exec(joinedOptions)) !== null) {
              if (allAFoud.length >= 5) break;
              allAFoud.push({
                letter: letters[allAFoud.length],
                markerStart: am.index + am[1].length,
                contentStart: am.index + am[0].length,
                prefixMarker: am[2] || ''
              });
            }
            if (allAFoud.length >= 2) {
              splits = allAFoud;
            }
          }
        }

        for (let s = 0; s < splits.length; s++) {
          const cur = splits[s];
          const endPos = s + 1 < splits.length ? splits[s + 1].markerStart : joinedOptions.length;
          let optText = joinedOptions
            .slice(cur.contentStart, endPos)
            .replace(/__ANS_(?:STRONG|BOLD)__/g, '')
            .replace(/[\t\r\n]+/g, ' ')
            .replace(/\s{2,}/g, ' ')
            .trim();

          // Check trailing * or (Đúng) if someone marked answer at end of option
          if (/\(\s*đúng\s*\)$/i.test(optText)) {
            starMarkedLetters.push(cur.letter);
            optText = optText.replace(/\(\s*đúng\s*\)$/i, '').trim();
          }

          if (cur.prefixMarker.includes('__ANS_STRONG__')) {
            strongStyledLetters.push(cur.letter);
          } else if (cur.prefixMarker.includes('__ANS_BOLD__')) {
            boldStyledLetters.push(cur.letter);
          } else if (/(\*|\[x\]|\(x\))/i.test(cur.prefixMarker)) {
            starMarkedLetters.push(cur.letter);
          }

          parsedOptions.push({
            label: cur.letter,
            text: optText
          });
        }
      }

      if (!stemText && parsedOptions.length === 0) continue;

      // Determine final answer priority:
      // 1. External quick-pasted answer key map
      // 2. Inline "Đáp án: X" or *X marker
      // 3. Single strong-styled option (highlight/red/underline in Word)
      // 4. Single bold-styled option (when ONLY 1 option in the question is bold)
      let detectedAnswer = null;
      if (externalAnswerMap && externalAnswerMap[chunk.origNumber]) {
        detectedAnswer = externalAnswerMap[chunk.origNumber];
      } else if (externalAnswerMap && externalAnswerMap[idx + 1]) {
        detectedAnswer = externalAnswerMap[idx + 1];
      } else if (inlineAnswer) {
        detectedAnswer = inlineAnswer;
      } else if (starMarkedLetters.length === 1) {
        detectedAnswer = starMarkedLetters[0];
      } else if (strongStyledLetters.length === 1) {
        detectedAnswer = strongStyledLetters[0];
      } else if (boldStyledLetters.length === 1) {
        detectedAnswer = boldStyledLetters[0];
      }

      // Validate detectedAnswer exists among parsedOptions
      if (detectedAnswer && parsedOptions.length > 0 && !parsedOptions.some(o => o.label === detectedAnswer)) {
        detectedAnswer = null;
      }

      questions.push({
        id: `q_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
        number: chunk.origNumber || (idx + 1),
        text: stemText,
        options: parsedOptions,
        answer: detectedAnswer, // 'A' | 'B' | 'C' | 'D' | null
        explanation: explanation || '',
        images: qImages
      });
    }

    return questions;
  }

  /**
   * Match parsed questions against Built-in Solved Knowledge Base
   * Matches by question stem fingerprint + exact correct option text (handles option shuffling across exam codes!)
   */
  function enrichWithKnowledgeBase(questions, knowledgeBase) {
    if (!knowledgeBase || typeof knowledgeBase.lookup !== 'function') return 0;
    let matchedCount = 0;

    for (const q of questions) {
      const hit = knowledgeBase.lookup(q);
      if (!hit) continue;

      if (!q.answer && hit.answer) {
        q.answer = hit.answer;
        matchedCount++;
      }
      if (!q.explanation && hit.explanation) {
        q.explanation = hit.explanation;
      }
      if ((!q.images || q.images.length === 0) && hit.image) {
        q.images = [hit.image];
      }
    }
    return matchedCount;
  }

  /**
   * Main entry point: Parse raw text (or rich HTML result) into 1 or more Quiz Decks
   */
  function parseExamInput({
    text = '',
    images = {},
    answerKeyText = '',
    splitMultiExams = true,
    useKnowledgeBase = true,
    customTitle = ''
  }) {
    if (!text || !text.trim()) return [];

    const userAnswerMap = parseAnswerKeyString(answerKeyText);
    const blocks = splitIntoExamBlocks(text, splitMultiExams);
    const decks = [];

    blocks.forEach((block, bIdx) => {
      const { cleanedLines, embeddedAnswerMap } = extractAnswersAndCleanLines(block.text);
      // Only apply userAnswerMap directly if single block (or apply to all if user pasted 1 key)
      const combinedAnsMap = blocks.length === 1
        ? { ...embeddedAnswerMap, ...userAnswerMap }
        : embeddedAnswerMap;

      const questions = parseQuestionsFromLines(cleanedLines, images, combinedAnsMap);
      if (questions.length === 0) return;

      if (useKnowledgeBase && global.QUIZ_KB) {
        enrichWithKnowledgeBase(questions, global.QUIZ_KB);
      }

      const title = (customTitle && blocks.length === 1)
        ? customTitle.trim()
        : block.title || `Bộ đề #${bIdx + 1}`;

      decks.push({
        id: `deck_${Date.now()}_${bIdx}_${Math.random().toString(36).slice(2, 6)}`,
        title,
        code: block.code || '',
        subject: block.subject || '',
        duration: block.duration || 40,
        createdAt: Date.now(),
        questions
      });
    });

    return decks;
  }

  /**
   * Merge multiple decks into a deduplicated Question Bank
   */
  function mergeAndDeduplicateDecks(decks, newTitle = 'Ngân hàng câu hỏi tổng hợp (Đã lọc trùng)') {
    const seen = new Set();
    const mergedQuestions = [];

    for (const deck of decks) {
      for (const q of (deck.questions || [])) {
        // Fingerprint combines stem + sorted normalized options + distinct image signature
        const cleanStem = (q.text || '').replace(/^\[[^\]]+\]\s*/, '');
        const optSig = (q.options || []).map(o => normalizeOptionText(o.text)).sort().join('|');
        const rawImg = (q.images && q.images[0]) ? q.images[0] : '';
        const imgSig = rawImg ? `${rawImg.length}_${rawImg.slice(0, 64)}_${rawImg.slice(-64)}` : '';
        const fp = `${normalizeFingerprint(cleanStem)}::${optSig}::${imgSig}`;
        if (seen.has(fp)) continue;
        seen.add(fp);

        mergedQuestions.push({
          ...JSON.parse(JSON.stringify(q)),
          id: `q_merged_${mergedQuestions.length + 1}_${Math.random().toString(36).slice(2, 6)}`,
          number: mergedQuestions.length + 1,
          sourceDeck: deck.code ? `Mã đề ${deck.code}` : deck.title
        });
      }
    }

    return {
      id: `deck_merged_${Date.now()}`,
      title: newTitle,
      code: 'BANK',
      subject: decks[0]?.subject || 'Tổng hợp',
      duration: 40,
      createdAt: Date.now(),
      questions: mergedQuestions
    };
  }

  global.QuizParser = {
    normalizeFingerprint,
    normalizeOptionText,
    htmlToStructuredInput,
    parseAnswerKeyString,
    parseExamInput,
    mergeAndDeduplicateDecks
  };
})(window);
