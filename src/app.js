// ============================================================================
// SE INTERVIEW MONOGRAPH · VOL. I
// 100% Pure Vanilla JavaScript (ES6+) Application Engine — Zero Frameworks
// GitHub Pages Native ES Module Compatible (Works with or without Vite build)
// ============================================================================

import {
  loadHandbookDataset,
  saveHandbookDataset,
  resetHandbookDataset,
  getAllQuestions,
  shuffleArray,
  addQuestionToTopic,
  addTopicToChapter
} from './data/handbookData.js';

const ROMAN_NUMERALS = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI'];

// Central Pure JS Application State
const state = {
  dataset: loadHandbookDataset(),
  darkMode: (() => {
    try {
      const saved = localStorage.getItem('se_handbook_theme');
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  })(),
  activeView: 'study', // 'study' | 'practice' | 'revision' | 'json-cms' | 'pdf-viewer'
  activeChapterId: 'ch0',
  searchQuery: '',
  studyPathFilter: 'all', // 'all' | 'must-know' | 'Beginner' | 'Intermediate' | 'Advanced'
  completedTopics: (() => {
    try {
      const raw = localStorage.getItem('se_handbook_completed_topics');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  })(),
  questionResults: (() => {
    try {
      const raw = localStorage.getItem('se_handbook_question_results');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  })(),

  // Practice Arena State
  quizChapterFilter: 'all',
  quizTypeFilter: 'all',
  quizLevelFilter: 'all',
  quizDisplayMode: 'single-random', // 'single-random' | 'list-random'
  shuffleSeed: Date.now(),
  shuffledQuestions: [],
  currentQuizIdx: 0,

  // Per-question UI interaction state keyed by `${question.id}-${seed}`
  questionUiState: {},

  // Interactive Formula Visualizer State keyed by formula.id
  formulaUiState: {},

  // Oral Exam Q&A open state keyed by `${topicId}-${idx}`
  openOralQa: {},

  // JSON Studio Tab State
  cmsTab: 'add-question', // 'add-question' | 'add-topic' | 'raw-json'
  cmsStatus: null,
  cmsChapterId: 'ch0',
  cmsTopicId: '0.1',
  cmsQType: 'mcq',

  // Resolved PDF URL (handles both Vite ./assets/... and raw GitHub Pages ./public/assets/...)
  resolvedPdfUrl: './assets/aistudio/SE_Interview_Handbook_Vol1_Foundations_and_Languages_8b9ce2fc.pdf'
};

// Detect whether PDF is served at ./assets/... (Vite build/dev) or ./public/assets/... (raw GitHub branch)
async function detectPdfAssetPath() {
  const vitePath = './assets/aistudio/SE_Interview_Handbook_Vol1_Foundations_and_Languages_8b9ce2fc.pdf';
  const rawGitHubPath = './public/assets/aistudio/SE_Interview_Handbook_Vol1_Foundations_and_Languages_8b9ce2fc.pdf';
  try {
    const res = await fetch(vitePath, { method: 'HEAD' });
    if (res.ok && !(res.headers.get('content-type') || '').includes('text/html')) {
      state.resolvedPdfUrl = vitePath;
      return;
    }
  } catch {
    // fallback check
  }
  state.resolvedPdfUrl = rawGitHubPath;
}

// HTML escaping helper for safe DOM rendering
function esc(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Instant scroll reset to top of page
function scrollToTopInstant() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

// Sync dark/light class on <html>
function applyTheme() {
  const root = document.documentElement;
  if (state.darkMode) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  const label = document.getElementById('theme-toggle-label');
  if (label) {
    label.textContent = state.darkMode ? 'Ivory Edition' : 'Pitch Black';
  }
  try {
    localStorage.setItem('se_handbook_theme', state.darkMode ? 'dark' : 'light');
  } catch {
    // ignore
  }
}

// Recompute shuffled practice questions
function rebuildShuffledQuiz() {
  const all = getAllQuestions(state.dataset);
  const matching = all.filter((q) => {
    if (state.quizChapterFilter !== 'all' && `ch${q.chapterNumber}` !== state.quizChapterFilter) {
      return false;
    }
    if (state.quizTypeFilter !== 'all' && q.type !== state.quizTypeFilter) {
      return false;
    }
    if (state.quizLevelFilter !== 'all' && q.level !== state.quizLevelFilter) {
      return false;
    }
    return true;
  });
  state.shuffleSeed = Date.now();
  state.shuffledQuestions = shuffleArray(matching);
  state.currentQuizIdx = 0;
}

// Get or create per-question shuffled options and user selection state
function getQuestionState(question, seed) {
  const key = `${question.id}-${seed}`;
  if (!state.questionUiState[key]) {
    let displayOptions = [];
    if (question.options && question.options.length > 0) {
      const pairs = question.options.map((text, originalIdx) => ({ text, originalIdx }));
      displayOptions = seed ? shuffleArray(pairs) : pairs;
    }
    state.questionUiState[key] = {
      displayOptions,
      selectedIndexes: [],
      blankInput: '',
      submitted: false,
      isCorrect: false
    };
  }
  return { key, qState: state.questionUiState[key] };
}

// ============================================================================
// FORMULA & MEMORY SPECIFICATION PLATE RENDERER
// ============================================================================
function renderFormulaPlateHtml(formula) {
  const fId = formula.id;
  if (!state.formulaUiState[fId]) {
    state.formulaUiState[fId] = {
      nValue: 64,
      bitInput: 16,
      lowIdx: 1500000000,
      highIdx: 1800000000,
      recDepth: 4,
      hashKey: 'interview',
      bucketCount: 16
    };
  }
  const fs = state.formulaUiState[fId];

  const varsHtml =
    formula.variables && formula.variables.length > 0
      ? `
        <div class="sim-grid-4" style="margin-bottom:1rem">
          ${formula.variables
            .map(
              (v) => `
            <div class="sim-cell">
              <code style="font-family:var(--font-mono);color:var(--accent);font-weight:600;font-size:0.8rem">${esc(
                v.symbol
              )}</code>
              <div style="font-size:0.76rem;color:var(--text-secondary);margin-top:0.2rem">${esc(
                v.meaning
              )}</div>
            </div>
          `
            )
            .join('')}
        </div>
      `
      : '';

  let interactiveHtml = '';

  if (formula.interactiveType === 'big-o-curve') {
    const n = Math.max(1, fs.nValue);
    const logN = Math.round(Math.log2(n) * 10) / 10;
    const nLogN = Math.round(n * Math.log2(n));
    const nSq = n * n;
    interactiveHtml = `
      <div class="sim-grid-4">
        <div class="sim-cell">
          <span class="muted-kicker">Input Scale n = ${n}</span>
          <input type="range" min="2" max="256" value="${n}" style="width:100%;margin-top:0.55rem;accent-color:var(--accent)"
            data-formula-input="${esc(fId)}" data-field="nValue" />
        </div>
        <div class="sim-cell highlight">
          <span class="kicker-label">O(log₂ n) · Binary Search</span>
          <div class="sim-val accent">${logN} ops</div>
        </div>
        <div class="sim-cell">
          <span class="muted-kicker">O(n log₂ n) · Merge Sort</span>
          <div class="sim-val">${nLogN.toLocaleString()} ops</div>
        </div>
        <div class="sim-cell">
          <span class="muted-kicker">O(n²) · Nested Loop</span>
          <div class="sim-val" style="color:var(--danger)">${nSq.toLocaleString()} ops</div>
        </div>
      </div>
    `;
  } else if (formula.interactiveType === 'bitwise-pow2') {
    const x = Math.max(0, Math.floor(fs.bitInput));
    const xMinus1 = x - 1;
    const andResult = x & xMinus1;
    const isPow2 = x > 0 && andResult === 0;
    const binX = (x >>> 0).toString(2).padStart(8, '0');
    const binXm1 = (xMinus1 >>> 0).toString(2).slice(-8).padStart(8, '0');
    const binAnd = (andResult >>> 0).toString(2).padStart(8, '0');
    interactiveHtml = `
      <div class="sim-grid-4">
        <div class="sim-cell">
          <span class="muted-kicker">Test Integer (x)</span>
          <input type="number" min="0" max="255" class="input-control" style="margin-top:0.35rem;font-family:var(--font-mono)"
            data-formula-input="${esc(fId)}" data-field="bitInput" value="${x}" />
        </div>
        <div class="sim-cell">
          <span class="muted-kicker">Binary x vs (x - 1)</span>
          <div style="font-family:var(--font-mono);font-size:0.76rem;margin-top:0.25rem">
            x &nbsp;&nbsp;&nbsp;&nbsp;= ${binX}<br/>
            x - 1 = ${binXm1}
          </div>
        </div>
        <div class="sim-cell">
          <span class="muted-kicker">x &amp; (x - 1)</span>
          <div class="sim-val">${binAnd} (${andResult})</div>
        </div>
        <div class="sim-cell highlight">
          <span class="kicker-label">Power of Two Verdict</span>
          <div class="sim-val accent">${isPow2 ? 'TRUE (Exact 2^k)' : 'FALSE'}</div>
        </div>
      </div>
    `;
  } else if (formula.interactiveType === 'midpoint-overflow') {
    const low = Number(fs.lowIdx) || 0;
    const high = Number(fs.highIdx) || 0;
    const buggySum = (low + high) | 0; // 32-bit signed overflow simulation
    const buggyMid = (buggySum / 2) | 0;
    const safeMid = low + Math.floor((high - low) / 2);
    interactiveHtml = `
      <div class="sim-grid-4">
        <div class="sim-cell">
          <span class="muted-kicker">low Index</span>
          <input type="number" class="input-control" style="margin-top:0.35rem;font-family:var(--font-mono)"
            data-formula-input="${esc(fId)}" data-field="lowIdx" value="${low}" />
        </div>
        <div class="sim-cell">
          <span class="muted-kicker">high Index</span>
          <input type="number" class="input-control" style="margin-top:0.35rem;font-family:var(--font-mono)"
            data-formula-input="${esc(fId)}" data-field="highIdx" value="${high}" />
        </div>
        <div class="sim-cell">
          <span class="muted-kicker" style="color:var(--danger)">Buggy (low + high) / 2</span>
          <div class="sim-val" style="color:var(--danger)">${buggyMid.toLocaleString()}</div>
        </div>
        <div class="sim-cell highlight">
          <span class="kicker-label">Safe low + (high - low)/2</span>
          <div class="sim-val accent">${safeMid.toLocaleString()}</div>
        </div>
      </div>
    `;
  } else if (formula.interactiveType === 'hashmap-buckets') {
    let h = 0;
    const str = String(fs.hashKey || '');
    for (let i = 0; i < str.length; i++) {
      h = (31 * h + str.charCodeAt(i)) | 0;
    }
    const absHash = Math.abs(h);
    const bucketIdx = absHash & (fs.bucketCount - 1);
    interactiveHtml = `
      <div class="sim-grid-4">
        <div class="sim-cell" style="grid-column: span 2;">
          <span class="muted-kicker">Key Object</span>
          <input type="text" class="input-control" style="margin-top:0.35rem;font-family:var(--font-mono)"
            data-formula-input="${esc(fId)}" data-field="hashKey" value="${esc(fs.hashKey)}" />
        </div>
        <div class="sim-cell">
          <span class="muted-kicker">Power-of-2 Table Size (n)</span>
          <select class="input-control" style="margin-top:0.35rem;font-family:var(--font-mono)"
            data-formula-input="${esc(fId)}" data-field="bucketCount">
            <option value="8" ${fs.bucketCount === 8 ? 'selected' : ''}>8 buckets</option>
            <option value="16" ${fs.bucketCount === 16 ? 'selected' : ''}>16 buckets</option>
            <option value="32" ${fs.bucketCount === 32 ? 'selected' : ''}>32 buckets</option>
          </select>
        </div>
        <div class="sim-cell highlight">
          <span class="kicker-label">index = hash &amp; (n - 1)</span>
          <div class="sim-val accent">Bucket [${bucketIdx}]</div>
        </div>
      </div>
    `;
  } else if (formula.interactiveType === 'memory-layout' || formula.interactiveType === 'pointer-memory') {
    interactiveHtml = `
      <div class="memory-arch-bar">
        <div class="memory-segment">
          <span class="kicker-label">0x0000 · Code / Text</span>
          <div style="font-weight:600;font-size:0.84rem;margin-top:0.25rem">Compiled Machine Code</div>
          <div style="font-size:0.75rem;color:var(--text-secondary);margin-top:0.15rem">Read-only instructions &amp; string literals</div>
        </div>
        <div class="memory-segment">
          <span class="kicker-label">Data / BSS Segment</span>
          <div style="font-weight:600;font-size:0.84rem;margin-top:0.25rem">Globals &amp; Statics</div>
          <div style="font-size:0.75rem;color:var(--text-secondary);margin-top:0.15rem">Allocated for entire program lifetime</div>
        </div>
        <div class="memory-segment">
          <span class="kicker-label">Heap · Grows Up ↑</span>
          <div style="font-weight:600;font-size:0.84rem;margin-top:0.25rem">Dynamic Objects</div>
          <div style="font-size:0.75rem;color:var(--text-secondary);margin-top:0.15rem">new / malloc · smart pointers / GC</div>
        </div>
        <div class="memory-segment">
          <span class="kicker-label">Stack · Grows Down ↓</span>
          <div style="font-weight:600;font-size:0.84rem;margin-top:0.25rem">Call Frames (LIFO)</div>
          <div style="font-size:0.75rem;color:var(--text-secondary);margin-top:0.15rem">Local vars, params &amp; return addresses</div>
        </div>
      </div>
    `;
  }

  return `
    <div class="formula-plate" data-formula-card="${esc(fId)}">
      <div class="formula-plate-header">
        <div>
          <span class="kicker-label">Specification Plate · Mathematical &amp; Memory Model</span>
          <div style="font-family:var(--font-display);font-size:1.05rem;font-weight:500;margin-top:0.15rem">
            ${esc(formula.label)}
          </div>
        </div>
        <code class="formula-expr-badge">${esc(formula.expression)}</code>
      </div>
      <div class="formula-plate-body">
        <p class="formula-desc">${esc(formula.explanation)}</p>
        ${varsHtml}
        ${interactiveHtml}
      </div>
    </div>
  `;
}

// ============================================================================
// QUESTION CARD RENDERER (MCQ, MULTI-SELECT, FILL-BLANK)
// ============================================================================
function renderQuestionCardHtml(question, index, totalCount, seed, topicContextLabel, showNextBtn) {
  const { key, qState } = getQuestionState(question, seed);
  const typeBadge =
    question.type === 'mcq'
      ? 'Single-Choice Inquiry'
      : question.type === 'multi-select'
      ? 'Multi-Select Inquiry (Select All Correct)'
      : 'Fill-in-the-Blank Inquiry';

  const codeContextHtml = question.codeContext
    ? `<pre class="code-plate-pre" style="margin-bottom:1rem;background:var(--bg-code);border:1px solid var(--border-hairline)"><code>${esc(
        question.codeContext
      )}</code></pre>`
    : '';

  let bodyHtml = '';

  if (question.type === 'mcq' || question.type === 'multi-select') {
    const optionsHtml = qState.displayOptions
      .map((item, displayIdx) => {
        const isSelected = qState.selectedIndexes.includes(item.originalIdx);
        const isAnswerCorrect = (question.correctOptionIndexes || []).includes(item.originalIdx);
        let cls = 'option-btn';
        if (!qState.submitted) {
          if (isSelected) cls += ' selected';
        } else {
          if (isAnswerCorrect) cls += ' correct';
          else if (isSelected && !isAnswerCorrect) cls += ' wrong';
        }
        const letter = String.fromCharCode(65 + displayIdx);
        return `
          <button type="button" class="${cls}"
            data-q-option="${esc(key)}"
            data-q-type="${esc(question.type)}"
            data-orig-idx="${item.originalIdx}"
            ${qState.submitted ? 'disabled' : ''}>
            <span class="option-letter">${letter}</span>
            <span style="flex:1;line-height:1.5">${esc(item.text)}</span>
          </button>
        `;
      })
      .join('');
    bodyHtml = `<div class="options-stack">${optionsHtml}</div>`;
  } else if (question.type === 'fill-blank') {
    const wordBankHtml =
      question.wordBank && question.wordBank.length > 0
        ? `
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.4rem;margin-top:0.65rem">
            <span class="muted-kicker" style="margin-right:0.35rem">Tokens:</span>
            ${question.wordBank
              .map(
                (w) => `
                <button type="button" class="filter-chip"
                  data-q-wordbank="${esc(key)}"
                  data-word="${esc(w)}"
                  ${qState.submitted ? 'disabled' : ''}>
                  ${esc(w)}
                </button>
              `
              )
              .join('')}
          </div>
        `
        : '';

    const acceptedNote =
      qState.submitted && !qState.isCorrect
        ? `<div style="margin-top:0.5rem;font-size:0.78rem;color:var(--text-secondary)">
            Accepted answer(s): <code style="font-family:var(--font-mono);color:var(--accent);font-weight:600">${esc(
              (question.acceptedAnswers || []).join(' or ')
            )}</code>
          </div>`
        : '';

    bodyHtml = `
      <div>
        <input type="text" class="input-control" style="font-family:var(--font-mono);font-size:0.88rem;padding:0.75rem"
          placeholder="Type the missing technical term or complexity..."
          data-q-blank-input="${esc(key)}"
          value="${esc(qState.blankInput)}"
          ${qState.submitted ? 'disabled' : ''} />
        ${wordBankHtml}
        ${acceptedNote}
      </div>
    `;
  }

  const canVerify =
    (question.type !== 'fill-blank' && qState.selectedIndexes.length > 0) ||
    (question.type === 'fill-blank' && qState.blankInput.trim().length > 0);

  const controlsHtml = !qState.submitted
    ? `
      <div style="margin-top:1.25rem;display:flex;align-items:center;justify-content:space-between;gap:1rem">
        <button type="button" class="btn-primary"
          data-q-verify="${esc(key)}"
          data-q-id="${esc(question.id)}"
          ${canVerify ? '' : 'disabled'}>
          Verify Response
        </button>
      </div>
    `
    : `
      <div class="explanation-box ${qState.isCorrect ? '' : 'wrong'}">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;margin-bottom:0.45rem">
          <span class="kicker-label" style="color:${qState.isCorrect ? 'var(--accent)' : 'var(--danger)'};font-weight:700">
            ${qState.isCorrect ? '✓ Verified Correct' : '✕ Incorrect Response — Review Proof Below'}
          </span>
          <div style="display:flex;align-items:center;gap:0.75rem">
            <button type="button" class="btn-outline" style="padding:0.3rem 0.65rem;font-size:0.66rem"
              data-q-reset="${esc(key)}">
              Retry Card
            </button>
            ${
              showNextBtn
                ? `<button type="button" class="btn-primary" style="padding:0.35rem 0.75rem;font-size:0.66rem"
                    data-quiz-next="true">
                    Next Random Card →
                  </button>`
                : ''
            }
          </div>
        </div>
        <p style="line-height:1.6;color:var(--text-primary)">${esc(question.explanation)}</p>
      </div>
    `;

  return `
    <div class="inquiry-card" data-question-card="${esc(key)}">
      <div class="inquiry-meta-bar">
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem">
          <span style="color:var(--accent);font-weight:600">
            Inquiry ${index + 1}${totalCount ? ` of ${totalCount}` : ''}
          </span>
          <span>·</span>
          <span>${typeBadge}</span>
          <span>·</span>
          <span>${esc(question.level)}</span>
        </div>
        ${topicContextLabel ? `<span>${esc(topicContextLabel)}</span>` : ''}
      </div>
      <h4 class="inquiry-prompt">${esc(question.prompt)}</h4>
      ${codeContextHtml}
      ${bodyHtml}
      ${controlsHtml}
    </div>
  `;
}

// ============================================================================
// TOPIC MONOGRAPH ARTICLE RENDERER
// ============================================================================
function renderTopicArticleHtml(topic) {
  const isCompleted = !!state.completedTopics[topic.id];
  const levelsText =
    topic.levels && topic.levels.length > 0 ? topic.levels.join(' / ') : topic.level;

  const analogyHtml = topic.analogy
    ? `
      <div style="margin-bottom:1.5rem;padding:1rem 1.35rem;border:1px solid var(--border-hairline);background:var(--bg-elevated);font-size:0.88rem;color:var(--text-secondary)">
        <strong style="font-family:var(--font-mono);font-size:0.68rem;text-transform:uppercase;letter-spacing:0.15em;color:var(--accent);margin-right:0.5rem">Mental Model:</strong>
        ${esc(topic.analogy)}
      </div>
    `
    : '';

  const formulasHtml =
    topic.formulas && topic.formulas.length > 0
      ? topic.formulas.map((f) => renderFormulaPlateHtml(f)).join('')
      : '';

  const tablesHtml =
    topic.tables && topic.tables.length > 0
      ? topic.tables
          .map(
            (tbl) => `
          <div class="table-wrap">
            ${
              tbl.title || tbl.caption
                ? `<div style="margin-bottom:0.55rem">
                    <span class="muted-kicker">Comparative Specification</span>
                    <h3 style="font-family:var(--font-display);font-size:1.15rem;font-weight:500">${esc(
                      tbl.title || tbl.caption
                    )}</h3>
                  </div>`
                : ''
            }
            <table class="monograph-table">
              <thead>
                <tr>
                  ${tbl.headers.map((h) => `<th>${esc(h)}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${tbl.rows
                  .map(
                    (row) => `
                  <tr>
                    ${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        `
          )
          .join('')
      : '';

  const rawCodeItems = topic.codeSnapshots || topic.codeBlocks || [];
  const codeHtml =
    rawCodeItems.length > 0
      ? rawCodeItems
          .map((cb, idx) => {
            const cbId = cb.id || `${topic.id}-code-${idx}`;
            const cbTitle = cb.label || cb.title || 'Code Implementation';
            const cbNote = cb.output || cb.ComplexityNote || '';
            return `
              <div class="code-plate">
                <div class="code-plate-header">
                  <div>
                    <span style="color:var(--accent);text-transform:uppercase;letter-spacing:0.15em;margin-right:0.75rem">${esc(
                      cb.language
                    )}</span>
                    <span style="color:#E2ECE6">${esc(cbTitle)}</span>
                  </div>
                  <button type="button" class="filter-chip" style="background:#0C1610;color:#A7F3D0;border-color:#1D3528"
                    data-copy-code="${esc(cbId)}">
                    Copy Reference
                  </button>
                </div>
                <pre class="code-plate-pre" id="code-block-${esc(cbId)}"><code>${esc(
              cb.code
            )}</code></pre>
                ${
                  cbNote
                    ? `<div class="code-plate-note">
                        <strong style="color:var(--accent);font-family:var(--font-mono);text-transform:uppercase;font-size:0.68rem;letter-spacing:0.12em">Output / Invariant: </strong>
                        ${esc(cbNote)}
                      </div>`
                    : ''
                }
              </div>
            `;
          })
          .join('')
      : '';

  const deepDiveHtml = topic.deepDive
    ? `
      <div style="margin:1.75rem 0;padding:1.35rem 1.5rem;border:1px solid var(--border-hairline);background:var(--bg-surface)">
        <span class="kicker-label">Architectural Deep Dive · ${esc(topic.deepDive.title)}</span>
        <p style="font-size:0.88rem;color:var(--text-secondary);margin-top:0.45rem;line-height:1.7">
          ${esc(topic.deepDive.content)}
        </p>
      </div>
    `
    : '';

  const pitfallsCol =
    topic.commonMistakes && topic.commonMistakes.length > 0
      ? `
        <div class="invariants-col">
          <span class="kicker-label" style="color:var(--danger)">Common Pitfalls &amp; Traps</span>
          <ul class="invariant-list">
            ${topic.commonMistakes
              .map(
                (m) => `
              <li class="invariant-item">
                <span class="invariant-num" style="color:var(--danger)">✕</span>
                <span>${esc(m)}</span>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>
      `
      : '';

  const invariantsHtml = `
    <div class="invariants-grid" style="${
      !pitfallsCol ? 'grid-template-columns: 1fr;' : ''
    }">
      <div class="invariants-col">
        <span class="kicker-label">Canonical Invariants · Must Remember</span>
        <ul class="invariant-list">
          ${topic.mustRemember
            .map(
              (pt, idx) => `
            <li class="invariant-item">
              <span class="invariant-num">0${idx + 1}</span>
              <span>${esc(pt)}</span>
            </li>
          `
            )
            .join('')}
        </ul>
      </div>
      ${pitfallsCol}
    </div>
  `;

  const oralQaHtml =
    topic.interviewCorner && topic.interviewCorner.length > 0
      ? `
        <div style="margin:1.85rem 0">
          <div style="margin-bottom:0.65rem">
            <span class="muted-kicker">Oral Examination · Interview Corner</span>
            <h3 style="font-family:var(--font-display);font-size:1.15rem;font-weight:500">
              Canonical Questions &amp; Model Responses
            </h3>
          </div>
          <div style="border-top:1px solid var(--border-hairline);border-bottom:1px solid var(--border-hairline)">
            ${topic.interviewCorner
              .map((qa, idx) => {
                const qaKey = `${topic.id}-${idx}`;
                const isOpen =
                  state.openOralQa[qaKey] !== undefined ? state.openOralQa[qaKey] : idx === 0;
                const qText = qa.question || qa.q || '';
                const aText = qa.answer || qa.a || '';
                return `
                  <div style="border-bottom:1px solid var(--border-hairline)">
                    <button type="button" data-toggle-qa="${esc(qaKey)}"
                      style="width:100%;text-align:left;padding:0.9rem 0.5rem;background:none;border:none;display:flex;align-items:center;justify-content:space-between;gap:1rem;cursor:pointer">
                      <span style="font-size:0.88rem;font-weight:500">
                        <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent);margin-right:0.6rem">Q${
                          idx + 1
                        }.</span>
                        ${esc(qText)}
                      </span>
                      <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted);white-space:nowrap">
                        ${qa.level ? `${esc(qa.level)} · ` : ''}${isOpen ? '−' : '+'}
                      </span>
                    </button>
                    ${
                      isOpen
                        ? `<div style="padding:0 0.5rem 1rem 2.1rem;font-size:0.86rem;color:var(--text-secondary);line-height:1.65">
                            ${esc(aText)}
                          </div>`
                        : ''
                    }
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      `
      : '';

  const checksHtml =
    topic.questions && topic.questions.length > 0
      ? `
        <div style="margin-top:2rem">
          <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:0.75rem;margin-bottom:1rem">
            <div>
              <span class="kicker-label">Interactive Verification</span>
              <h3 style="font-family:var(--font-display);font-size:1.15rem;font-weight:500">
                Section ${esc(topic.number)} Knowledge Check (${topic.questions.length})
              </h3>
            </div>
            <button type="button" class="btn-outline" style="padding:0.4rem 0.75rem;font-size:0.66rem"
              data-open-cms-topic="${esc(topic.id)}">
              + Append Question (JSON)
            </button>
          </div>
          ${topic.questions
            .map((q, idx) =>
              renderQuestionCardHtml(q, idx, topic.questions.length, 0, `§${topic.number}`, false)
            )
            .join('')}
        </div>
      `
      : '';

  return `
    <article id="topic-${esc(topic.id)}" class="topic-article">
      <div class="topic-header-row">
        <div>
          <div class="topic-meta-line">
            <span class="sec-id">§ ${esc(topic.number)}</span>
            <span>·</span>
            <span>Folio p. ${topic.pdfPage}</span>
            <span>·</span>
            <span>${esc(levelsText)}</span>
            <span>·</span>
            <span class="${topic.priority === 'Must Know' ? 'must-know' : ''}">${esc(
    topic.priority
  )}</span>
          </div>
          <h2 class="topic-h2">${esc(topic.title)}</h2>
        </div>

        <button type="button" class="${isCompleted ? 'btn-primary' : 'btn-outline'}"
          style="padding:0.45rem 0.85rem;font-size:0.68rem"
          data-toggle-complete="${esc(topic.id)}">
          ${isCompleted ? '✓ Reviewed' : 'Mark Reviewed'}
        </button>
      </div>

      <div class="quick-synthesis-plate">
        <span class="kicker-label">Executive Synthesis · Quick Answer</span>
        <p class="quick-synthesis-text">${esc(topic.quickAnswer)}</p>
      </div>

      ${analogyHtml}
      ${formulasHtml}
      ${tablesHtml}
      ${codeHtml}
      ${deepDiveHtml}
      ${invariantsHtml}
      ${oralQaHtml}
      ${checksHtml}
    </article>
  `;
}

// ============================================================================
// VIEW 1: STUDY GUIDE RENDERER
// ============================================================================
function renderStudyGuideView() {
  const chapters = state.dataset.chapters;
  const activeChapter =
    chapters.find((c) => c.id === state.activeChapterId) || chapters[0];
  const allQuestions = getAllQuestions(state.dataset);
  const totalTopicsCount = chapters.reduce((acc, ch) => acc + ch.topics.length, 0);
  const completedTopicsCount = Object.values(state.completedTopics).filter(Boolean).length;
  const correctQuestionsCount = Object.values(state.questionResults).filter(Boolean).length;

  const filteredTopics = activeChapter.topics.filter((topic) => {
    if (state.studyPathFilter === 'must-know' && topic.priority !== 'Must Know') {
      return false;
    }
    if (
      (state.studyPathFilter === 'Beginner' ||
        state.studyPathFilter === 'Intermediate' ||
        state.studyPathFilter === 'Advanced') &&
      topic.level !== state.studyPathFilter &&
      !(topic.levels && topic.levels.includes(state.studyPathFilter))
    ) {
      return false;
    }
    if (state.searchQuery.trim()) {
      const q = state.searchQuery.toLowerCase();
      const inTitle = `${topic.number} ${topic.title}`.toLowerCase().includes(q);
      const inQuick = topic.quickAnswer.toLowerCase().includes(q);
      const inRemember = topic.mustRemember.some((m) => m.toLowerCase().includes(q));
      return inTitle || inQuick || inRemember;
    }
    return true;
  });

  const roman = ROMAN_NUMERALS[activeChapter.number] || String(activeChapter.number);

  return `
    <div class="study-grid">
      <!-- Left Architectural Folio Sidebar -->
      <aside class="folio-sidebar">
        <div class="sidebar-block">
          <span class="kicker-label">Foundations &amp; Languages · 122 Folios</span>
          <div class="ledger-stats">
            <div>
              <span class="muted-kicker">Reviewed</span>
              <div class="ledger-stat-val">${completedTopicsCount} / ${totalTopicsCount}</div>
            </div>
            <div>
              <span class="muted-kicker">Verified</span>
              <div class="ledger-stat-val accent">${correctQuestionsCount} / ${allQuestions.length}</div>
            </div>
          </div>
        </div>

        <div class="sidebar-block">
          <span class="muted-kicker" style="margin-bottom:0.45rem">Index Filter</span>
          <input type="text" id="sidebar-search-input" class="input-control"
            placeholder="Filter topics, theorems, keywords..."
            value="${esc(state.searchQuery)}" />

          <span class="muted-kicker" style="margin-top:1rem">Curation Filter</span>
          <div class="filter-group">
            ${[
              { id: 'all', label: 'Complete' },
              { id: 'must-know', label: 'Must Know' },
              { id: 'Beginner', label: 'Beginner' },
              { id: 'Intermediate', label: 'Intermediate' },
              { id: 'Advanced', label: 'Advanced' }
            ]
              .map(
                (tab) => `
              <button type="button" class="filter-chip ${
                state.studyPathFilter === tab.id ? 'active' : ''
              }" data-path-filter="${tab.id}">
                ${tab.label}
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div>
          <span class="muted-kicker">Monograph Chapters</span>
          <div class="chapter-list">
            ${chapters
              .map((ch) => {
                const isSelected = ch.id === activeChapter.id;
                const chRoman = ROMAN_NUMERALS[ch.number] || String(ch.number);
                return `
                  <div class="chapter-item">
                    <button type="button" class="chapter-btn ${isSelected ? 'active' : ''}"
                      data-select-chapter="${esc(ch.id)}">
                      <span class="chapter-roman">${chRoman}.</span>
                      <span class="chapter-name">${esc(ch.title)}</span>
                      <span class="chapter-count">${ch.topics.length}</span>
                    </button>
                    ${
                      isSelected
                        ? `<div class="topic-jump-list">
                            ${ch.topics
                              .map((t) => {
                                const done = !!state.completedTopics[t.id];
                                return `
                                  <a href="#topic-${esc(t.id)}" class="topic-jump-link">
                                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
                                      <span class="topic-jump-num">§${esc(t.number)}</span>
                                      ${esc(t.title)}
                                    </span>
                                    ${done ? '<span class="topic-done-mark">✓</span>' : ''}
                                  </a>
                                `;
                              })
                              .join('')}
                          </div>`
                        : ''
                    }
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      </aside>

      <!-- Main Monograph Reading Stage -->
      <main class="monograph-stage">
        <div class="chapter-masthead">
          <div class="masthead-meta-row">
            <span class="kicker-label">
              Chapter ${roman} · ${esc(activeChapter.pageRange)} · ${activeChapter.topics.length} Sections
            </span>
            <span class="muted-kicker">Volume I · Emerald Obsidian Edition</span>
          </div>

          <div class="masthead-title-grid">
            <div>
              <h1 class="masthead-h1">${esc(activeChapter.title)}</h1>
              <p class="masthead-subtitle">${esc(activeChapter.subtitle)}</p>
            </div>
            <div class="masthead-folio-num">0${activeChapter.number}</div>
          </div>

          <div class="btn-row">
            <button type="button" class="btn-primary" data-start-chapter-quiz="${esc(
              activeChapter.id
            )}">
              ⇄ Examine Chapter ${activeChapter.number} (Random Quiz)
            </button>
            <a href="#chapter-30s-revision" class="btn-outline">
              30-Second Synopsis
            </a>
            <button type="button" class="btn-outline" data-switch-view="json-cms">
              + Append Section / JSON
            </button>
          </div>
        </div>

        ${
          filteredTopics.length === 0
            ? `<div style="padding:3rem;text-align:center;border:1px solid var(--border-hairline);background:var(--bg-surface)">
                <p style="color:var(--text-secondary);margin-bottom:1rem">
                  No monograph sections match your current curation filter or search query.
                </p>
                <button type="button" class="btn-primary" data-reset-study-filters="true">
                  Reset Curation Filters
                </button>
              </div>`
            : filteredTopics.map((t) => renderTopicArticleHtml(t)).join('')
        }

        <!-- End-of-Chapter 30-Second Revision Colophon -->
        <section id="chapter-30s-revision" style="margin-top:3rem;padding:2rem;border:1px solid var(--border-hairline);background:var(--bg-surface)">
          <span class="kicker-label">Chapter ${activeChapter.number} Colophon · 30-Second Revision</span>
          <h3 style="font-family:var(--font-display);font-size:1.5rem;font-weight:500;margin:0.35rem 0 1.25rem">
            Executive Synopsis for Final-Hour Review
          </h3>
          <ul class="invariant-list">
            ${activeChapter.thirtySecondRevision
              .map(
                (line, idx) => `
              <li class="invariant-item">
                <span class="invariant-num">0${idx + 1}</span>
                <span>${esc(line)}</span>
              </li>
            `
              )
              .join('')}
          </ul>

          ${
            activeChapter.goDeeper && activeChapter.goDeeper.length > 0
              ? `
                <div style="margin-top:1.75rem;padding-top:1.35rem;border-top:1px solid var(--border-hairline)">
                  <span class="muted-kicker" style="margin-bottom:0.75rem">Primary Bibliography &amp; External Lectures</span>
                  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0.75rem">
                    ${activeChapter.goDeeper
                      .map(
                        (res) => `
                      <a href="${esc(res.url)}" target="_blank" rel="noopener noreferrer"
                        style="display:flex;align-items:center;justify-content:space-between;padding:0.85rem;border:1px solid var(--border-hairline);background:var(--bg-canvas)">
                        <div>
                          <div style="font-weight:600;font-size:0.82rem">${esc(res.title)}</div>
                          <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--text-muted);margin-top:0.15rem">${esc(
                            res.source
                          )}</div>
                        </div>
                        <span style="color:var(--accent);font-family:var(--font-mono)">↗</span>
                      </a>
                    `
                      )
                      .join('')}
                  </div>
                </div>
              `
              : ''
          }
        </section>

        <!-- Bottom Chapter Folio Navigation -->
        <div style="margin-top:2.5rem;padding-top:1.5rem;border-top:1px solid var(--border-hairline);display:flex;align-items:center;justify-content:space-between;gap:1rem">
          ${
            activeChapter.number > 0
              ? `<button type="button" class="btn-outline" data-nav-chapter="${
                  activeChapter.number - 1
                }">← Previous Chapter</button>`
              : '<div></div>'
          }
          ${
            activeChapter.number < chapters.length - 1
              ? `<button type="button" class="btn-primary" data-nav-chapter="${
                  activeChapter.number + 1
                }">Next Chapter →</button>`
              : ''
          }
        </div>
      </main>
    </div>
  `;
}

// ============================================================================
// VIEW 2: PRACTICE ARENA RENDERER
// ============================================================================
function renderPracticeArenaView() {
  const allQuestions = getAllQuestions(state.dataset);
  const attemptedCount = Object.keys(state.questionResults).length;
  const correctCount = Object.values(state.questionResults).filter(Boolean).length;
  const deck = state.shuffledQuestions;
  const currentQ = deck[Math.min(state.currentQuizIdx, Math.max(0, deck.length - 1))];

  let contentHtml = '';
  if (deck.length === 0) {
    contentHtml = `
      <div style="padding:3rem;text-align:center;border:1px solid var(--border-hairline);background:var(--bg-surface)">
        <p style="color:var(--text-secondary);margin-bottom:1rem">
          No examination inquiries match the selected filters.
        </p>
        <button type="button" class="btn-primary" data-reset-quiz-filters="true">
          Restore Full Question Pool
        </button>
      </div>
    `;
  } else if (state.quizDisplayMode === 'single-random' && currentQ) {
    contentHtml = `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.9rem 1.25rem;border:1px solid var(--border-hairline);background:var(--bg-surface);margin-bottom:1.15rem">
        <button type="button" class="btn-outline" style="padding:0.4rem 0.85rem"
          data-quiz-prev="true" ${state.currentQuizIdx === 0 ? 'disabled' : ''}>
          ← Previous
        </button>
        <div style="font-family:var(--font-mono);font-size:0.75rem;text-transform:uppercase;letter-spacing:0.15em;color:var(--text-secondary)">
          Random Inquiry Card <strong style="color:var(--accent)">${
            state.currentQuizIdx + 1
          }</strong> of ${deck.length}
        </div>
        <button type="button" class="btn-outline" style="padding:0.4rem 0.85rem"
          data-quiz-next="true">
          ${
            state.currentQuizIdx + 1 < deck.length
              ? 'Next Random Inquiry →'
              : 'Reshuffle Deck ⇄'
          }
        </button>
      </div>
      ${renderQuestionCardHtml(
        currentQ,
        state.currentQuizIdx,
        deck.length,
        state.shuffleSeed,
        `Ch ${currentQ.chapterNumber} · ${currentQ.topicTitle}`,
        true
      )}
    `;
  } else {
    contentHtml = deck
      .map((q, idx) =>
        renderQuestionCardHtml(
          q,
          idx,
          deck.length,
          state.shuffleSeed,
          `Ch ${q.chapterNumber} · ${q.topicTitle}`,
          false
        )
      )
      .join('');
  }

  return `
    <div class="centered-stage">
      <div style="padding:1.85rem;border:1px solid var(--border-hairline);background:var(--bg-surface);margin-bottom:1.75rem">
        <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:1rem">
          <div>
            <span class="kicker-label">Stochastic Examination Engine · Permuted Questions &amp; Choices</span>
            <h1 style="font-family:var(--font-display);font-size:2.1rem;font-weight:500;margin-top:0.2rem">
              Technical Examination Arena
            </h1>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.65rem">
            <div style="padding:0.55rem 0.9rem;border:1px solid var(--border-hairline);background:var(--bg-canvas);font-family:var(--font-mono);font-size:0.75rem">
              <span style="color:var(--text-muted);text-transform:uppercase;margin-right:0.4rem">Verified:</span>
              <strong style="color:var(--accent)">${correctCount} / ${attemptedCount}</strong>
            </div>
            <button type="button" class="btn-primary" data-reshuffle-quiz="true">
              ⇄ Permute New Random Set
            </button>
            <button type="button" class="btn-outline" data-reset-quiz-score="true">
              Reset Score
            </button>
          </div>
        </div>

        <div class="controls-grid-4">
          <div>
            <span class="muted-kicker" style="margin-bottom:0.35rem">Chapter Scope</span>
            <select id="quiz-chapter-select" class="input-control">
              <option value="all" ${state.quizChapterFilter === 'all' ? 'selected' : ''}>All Chapters (Ch 0 – Ch 4)</option>
              ${state.dataset.chapters
                .map(
                  (ch) => `
                <option value="${esc(ch.id)}" ${
                    state.quizChapterFilter === ch.id ? 'selected' : ''
                  }>
                  Ch ${ch.number}: ${esc(ch.title)}
                </option>
              `
                )
                .join('')}
            </select>
          </div>

          <div>
            <span class="muted-kicker" style="margin-bottom:0.35rem">Inquiry Format</span>
            <select id="quiz-type-select" class="input-control">
              <option value="all" ${state.quizTypeFilter === 'all' ? 'selected' : ''}>All Formats (${
    allQuestions.length
  })</option>
              <option value="mcq" ${state.quizTypeFilter === 'mcq' ? 'selected' : ''}>Single Select MCQ</option>
              <option value="multi-select" ${
                state.quizTypeFilter === 'multi-select' ? 'selected' : ''
              }>Select All Correct Options</option>
              <option value="fill-blank" ${
                state.quizTypeFilter === 'fill-blank' ? 'selected' : ''
              }>Fill in the Blank</option>
            </select>
          </div>

          <div>
            <span class="muted-kicker" style="margin-bottom:0.35rem">Rigour Level</span>
            <select id="quiz-level-select" class="input-control">
              <option value="all" ${state.quizLevelFilter === 'all' ? 'selected' : ''}>All Levels</option>
              <option value="Beginner" ${
                state.quizLevelFilter === 'Beginner' ? 'selected' : ''
              }>Beginner</option>
              <option value="Intermediate" ${
                state.quizLevelFilter === 'Intermediate' ? 'selected' : ''
              }>Intermediate</option>
              <option value="Advanced" ${
                state.quizLevelFilter === 'Advanced' ? 'selected' : ''
              }>Advanced</option>
            </select>
          </div>

          <div>
            <span class="muted-kicker" style="margin-bottom:0.35rem">Examination Mode</span>
            <select id="quiz-mode-select" class="input-control">
              <option value="single-random" ${
                state.quizDisplayMode === 'single-random' ? 'selected' : ''
              }>1-by-1 Focused Random Card</option>
              <option value="list-random" ${
                state.quizDisplayMode === 'list-random' ? 'selected' : ''
              }>Complete Shuffled Folio</option>
            </select>
          </div>
        </div>
      </div>

      ${contentHtml}
    </div>
  `;
}

// ============================================================================
// VIEW 3: 30-SECOND REVISION & SPECIFICATION ATLAS RENDERER
// ============================================================================
function renderRevisionAtlasView() {
  return `
    <div class="centered-stage">
      <div style="padding-bottom:1.5rem;margin-bottom:2rem;border-bottom:1px solid var(--border-hairline)">
        <span class="kicker-label">Compendium Synopsis · Interactive Mathematical &amp; Memory Plates</span>
        <h1 style="font-family:var(--font-display);font-size:2.25rem;font-weight:500;margin-top:0.2rem">
          30-Second Revision &amp; Specification Atlas
        </h1>
      </div>

      <div style="display:flex;flex-direction:column;gap:2rem">
        ${state.dataset.chapters
          .map((ch) => {
            const roman = ROMAN_NUMERALS[ch.number] || String(ch.number);
            const formulas = ch.topics.flatMap((t) => t.formulas || []);
            return `
              <div style="padding:2rem;border:1px solid var(--border-hairline);background:var(--bg-surface)">
                <div style="display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:0.75rem;padding-bottom:1rem;margin-bottom:1.15rem;border-bottom:1px solid var(--border-hairline)">
                  <h2 style="font-family:var(--font-display);font-size:1.55rem;font-weight:500">
                    Chapter ${roman} · ${esc(ch.title)}
                  </h2>
                  <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-muted)">${esc(
                    ch.pageRange
                  )}</span>
                </div>
                <ul class="invariant-list">
                  ${ch.thirtySecondRevision
                    .map(
                      (pt, idx) => `
                    <li class="invariant-item">
                      <span class="invariant-num">0${idx + 1}</span>
                      <span>${esc(pt)}</span>
                    </li>
                  `
                    )
                    .join('')}
                </ul>
                ${
                  formulas.length > 0
                    ? `<div style="margin-top:1.5rem">${formulas
                        .map((f) => renderFormulaPlateHtml(f))
                        .join('')}</div>`
                    : ''
                }
              </div>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

// ============================================================================
// VIEW 4: JSON & PURE HTML/CSS/JS STUDIO RENDERER
// ============================================================================
function renderJsonStudioView() {
  const currentCh =
    state.dataset.chapters.find((c) => c.id === state.cmsChapterId) ||
    state.dataset.chapters[0];

  const statusHtml = state.cmsStatus
    ? `
      <div class="explanation-box ${state.cmsStatus.type === 'error' ? 'wrong' : ''}" style="margin-bottom:1.5rem;display:flex;align-items:center;justify-content:space-between">
        <span>${esc(state.cmsStatus.text)}</span>
        <button type="button" class="filter-chip" data-dismiss-cms-status="true">Dismiss</button>
      </div>
    `
    : '';

  let tabBodyHtml = '';
  if (state.cmsTab === 'add-question') {
    tabBodyHtml = `
      <form id="cms-question-form" style="padding:1.85rem;border:1px solid var(--border-hairline);background:var(--bg-surface);display:flex;flex-direction:column;gap:1.25rem">
        <div class="controls-grid-4" style="margin-top:0;padding-top:0;border-top:none">
          <div>
            <span class="muted-kicker" style="margin-bottom:0.35rem">Chapter</span>
            <select id="cms-q-chapter" class="input-control">
              ${state.dataset.chapters
                .map(
                  (ch) => `
                <option value="${esc(ch.id)}" ${state.cmsChapterId === ch.id ? 'selected' : ''}>
                  Ch ${ch.number}: ${esc(ch.title)}
                </option>
              `
                )
                .join('')}
            </select>
          </div>
          <div>
            <span class="muted-kicker" style="margin-bottom:0.35rem">Target Section</span>
            <select id="cms-q-topic" class="input-control">
              ${currentCh.topics
                .map(
                  (t) => `
                <option value="${esc(t.id)}" ${state.cmsTopicId === t.id ? 'selected' : ''}>
                  §${esc(t.number)} ${esc(t.title)}
                </option>
              `
                )
                .join('')}
            </select>
          </div>
          <div>
            <span class="muted-kicker" style="margin-bottom:0.35rem">Inquiry Format</span>
            <select id="cms-q-type" class="input-control">
              <option value="mcq" ${state.cmsQType === 'mcq' ? 'selected' : ''}>Single Select MCQ</option>
              <option value="multi-select" ${
                state.cmsQType === 'multi-select' ? 'selected' : ''
              }>Multi-Select (Select All Correct)</option>
              <option value="fill-blank" ${
                state.cmsQType === 'fill-blank' ? 'selected' : ''
              }>Fill in the Blank</option>
            </select>
          </div>
          <div>
            <span class="muted-kicker" style="margin-bottom:0.35rem">Rigour Level</span>
            <select id="cms-q-level" class="input-control">
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        <div>
          <span class="muted-kicker" style="margin-bottom:0.35rem">Question Prompt (use _____ for fill-in-the-blank)</span>
          <textarea id="cms-q-prompt" rows="2" class="input-control" placeholder="e.g., What is the time complexity of looking up a key in a balanced std::map?"></textarea>
        </div>

        ${
          state.cmsQType === 'fill-blank'
            ? `
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem">
                <div>
                  <span class="muted-kicker" style="margin-bottom:0.35rem">Accepted Answer(s) (comma-separated)</span>
                  <input type="text" id="cms-q-blank" class="input-control" placeholder="e.g., O(log n), log n" />
                </div>
                <div>
                  <span class="muted-kicker" style="margin-bottom:0.35rem">Token Suggestions (comma-separated, optional)</span>
                  <input type="text" id="cms-q-bank" class="input-control" placeholder="e.g., O(1), O(log n), O(n)" />
                </div>
              </div>
            `
            : `
              <div>
                <span class="muted-kicker" style="margin-bottom:0.45rem">Candidate Options (check correct option(s))</span>
                <div style="display:flex;flex-direction:column;gap:0.5rem">
                  ${[0, 1, 2, 3]
                    .map(
                      (i) => `
                    <div style="display:flex;align-items:center;gap:0.65rem">
                      <input type="${state.cmsQType === 'mcq' ? 'radio' : 'checkbox'}"
                        name="cms-correct-opt" value="${i}" ${i === 0 ? 'checked' : ''}
                        style="accent-color:var(--accent);width:16px;height:16px" />
                      <input type="text" class="input-control cms-opt-input" placeholder="Option ${String.fromCharCode(
                        65 + i
                      )}" />
                    </div>
                  `
                    )
                    .join('')}
                </div>
              </div>
            `
        }

        <div>
          <span class="muted-kicker" style="margin-bottom:0.35rem">Technical Proof &amp; Explanation</span>
          <textarea id="cms-q-explanation" rows="2" class="input-control" placeholder="Explain why the answer holds..."></textarea>
        </div>

        <div>
          <button type="submit" class="btn-primary">+ Commit Question to JSON Dataset</button>
        </div>
      </form>
    `;
  } else if (state.cmsTab === 'add-topic') {
    tabBodyHtml = `
      <form id="cms-topic-form" style="padding:1.85rem;border:1px solid var(--border-hairline);background:var(--bg-surface);display:flex;flex-direction:column;gap:1.25rem">
        <div class="controls-grid-4" style="margin-top:0;padding-top:0;border-top:none">
          <div>
            <span class="muted-kicker" style="margin-bottom:0.35rem">Chapter</span>
            <select id="cms-t-chapter" class="input-control">
              ${state.dataset.chapters
                .map(
                  (ch) => `
                <option value="${esc(ch.id)}">Ch ${ch.number}: ${esc(ch.title)}</option>
              `
                )
                .join('')}
            </select>
          </div>
          <div>
            <span class="muted-kicker" style="margin-bottom:0.35rem">Section Number</span>
            <input type="text" id="cms-t-number" class="input-control" value="1.13" />
          </div>
          <div>
            <span class="muted-kicker" style="margin-bottom:0.35rem">Rigour Level</span>
            <select id="cms-t-level" class="input-control">
              <option value="Beginner">Beginner</option>
              <option value="Intermediate" selected>Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
          <div>
            <span class="muted-kicker" style="margin-bottom:0.35rem">Priority</span>
            <select id="cms-t-priority" class="input-control">
              <option value="Must Know">Must Know</option>
              <option value="Good to Know">Good to Know</option>
            </select>
          </div>
        </div>

        <div>
          <span class="muted-kicker" style="margin-bottom:0.35rem">Section Heading</span>
          <input type="text" id="cms-t-title" class="input-control" placeholder="e.g., Coroutines and Async Execution in C++20" />
        </div>

        <div>
          <span class="muted-kicker" style="margin-bottom:0.35rem">Executive Synthesis (Quick Answer)</span>
          <textarea id="cms-t-quick" rows="2" class="input-control" placeholder="The core architectural idea in two or three sentences..."></textarea>
        </div>

        <div>
          <span class="muted-kicker" style="margin-bottom:0.35rem">Canonical Invariants / Must Remember (one per line)</span>
          <textarea id="cms-t-remember" rows="3" class="input-control" placeholder="First key invariant&#10;Second key invariant"></textarea>
        </div>

        <div>
          <button type="submit" class="btn-primary">+ Commit Section to Monograph</button>
        </div>
      </form>
    `;
  } else {
    tabBodyHtml = `
      <div style="padding:1.85rem;border:1px solid var(--border-hairline);background:var(--bg-surface)">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;margin-bottom:1rem">
          <span class="kicker-label">Live JSON Monograph Schema (${
            state.dataset.chapters.length
          } Chapters)</span>
          <button type="button" class="btn-primary" id="cms-apply-raw-btn">
            Validate &amp; Apply JSON
          </button>
        </div>
        <textarea id="cms-raw-json-area" rows="20" class="input-control" style="font-family:var(--font-mono);font-size:0.76rem">${esc(
          JSON.stringify(state.dataset, null, 2)
        )}</textarea>
      </div>
    `;
  }

  return `
    <div class="centered-stage">
      <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:1.25rem;padding-bottom:1.5rem;margin-bottom:1.5rem;border-bottom:1px solid var(--border-hairline)">
        <div>
          <span class="kicker-label">GitHub Pages Ready · Pure HTML5 / CSS3 / Vanilla JS Engine</span>
          <h1 style="font-family:var(--font-display);font-size:2.2rem;font-weight:500;margin-top:0.2rem">
            Monograph JSON &amp; Pure HTML Studio
          </h1>
          <p style="font-size:0.88rem;color:var(--text-secondary);max-width:62ch;margin-top:0.35rem">
            All modules use browser-native relative ES6 imports (<code>./src/app.js</code>) so you can deploy directly to GitHub Pages from your repository branch or download a single self-contained HTML file below.
          </p>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.6rem">
          <button type="button" class="btn-primary" id="download-standalone-html-btn">
            ↓ Download Pure HTML/CSS/JS Bundle
          </button>
          <button type="button" class="btn-outline" id="export-json-btn">
            Export JSON
          </button>
          <label class="btn-outline" style="cursor:pointer">
            Import JSON
            <input type="file" id="import-json-input" accept="application/json" style="display:none" />
          </label>
          <button type="button" class="btn-outline" id="reset-dataset-btn">
            Reset Defaults
          </button>
        </div>
      </div>

      ${statusHtml}

      <div style="display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--border-hairline);background:var(--bg-surface);margin-bottom:1.5rem">
        <button type="button" class="btn-outline" style="border:none;border-right:1px solid var(--border-hairline);justify-content:flex-start;${
          state.cmsTab === 'add-question'
            ? 'background:var(--accent);color:var(--accent-contrast);font-weight:700'
            : ''
        }" data-cms-tab="add-question">
          I. Append Practice Inquiry
        </button>
        <button type="button" class="btn-outline" style="border:none;border-right:1px solid var(--border-hairline);justify-content:flex-start;${
          state.cmsTab === 'add-topic'
            ? 'background:var(--accent);color:var(--accent-contrast);font-weight:700'
            : ''
        }" data-cms-tab="add-topic">
          II. Append PDF Section
        </button>
        <button type="button" class="btn-outline" style="border:none;justify-content:flex-start;${
          state.cmsTab === 'raw-json'
            ? 'background:var(--accent);color:var(--accent-contrast);font-weight:700'
            : ''
        }" data-cms-tab="raw-json">
          III. Raw JSON Schema Inspector
        </button>
      </div>

      ${tabBodyHtml}
    </div>
  `;
}

// ============================================================================
// VIEW 5: ORIGINAL PDF VIEWER RENDERER
// ============================================================================
function renderPdfViewerView() {
  const pdfUrl = state.resolvedPdfUrl || state.dataset.pdfAssetUrl;
  return `
    <div class="centered-stage" style="max-width:1180px">
      <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:1rem;padding-bottom:1.25rem;margin-bottom:1.25rem;border-bottom:1px solid var(--border-hairline)">
        <div>
          <span class="kicker-label">Primary Source Document · 122 Folios</span>
          <h1 style="font-family:var(--font-display);font-size:2rem;font-weight:500;margin-top:0.2rem">
            Original Reference Facsimile — Volume I
          </h1>
        </div>
        <a href="${esc(pdfUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary">
          Open Fullscreen PDF ↗
        </a>
      </div>
      <div style="border:1px solid var(--border-hairline);background:#000;height:78vh">
        <iframe src="${esc(
          pdfUrl
        )}" title="SE Interview Prep Handbook Vol 1 PDF" style="width:100%;height:100%;border:0"></iframe>
      </div>
    </div>
  `;
}

// ============================================================================
// STANDALONE PURE HTML+CSS+JS SINGLE-FILE EXPORTER
// ============================================================================
async function downloadStandaloneHtmlBundle() {
  let cssText = '';
  try {
    const res = await fetch('./src/styles.css');
    if (res.ok) {
      cssText = await res.text();
    }
  } catch {
    // Fallback: extract rules from active document.styleSheets
    for (const sheet of Array.from(document.styleSheets)) {
      try {
        for (const rule of Array.from(sheet.cssRules || [])) {
          cssText += rule.cssText + '\n';
        }
      } catch {
        // ignore cross-origin font stylesheets
      }
    }
  }

  const serializedDataset = JSON.stringify(state.dataset);
  const standaloneHtml = `<!doctype html>
<html lang="en" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SE Interview Prep Handbook — Pure HTML/CSS/JS Standalone Edition</title>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..600&family=IBM+Plex+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>${cssText}</style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-brand">SE Interview Monograph <span>· Standalone HTML/CSS/JS</span></div>
    <button type="button" class="theme-btn" onclick="document.documentElement.classList.toggle('dark')">Toggle Pitch-Black / Ivory</button>
  </header>
  <div class="centered-stage">
    <span class="kicker-label">Offline Pure HTML/CSS/JS Export</span>
    <h1 class="masthead-h1" style="margin-top:0.25rem">Software Engineering Interview Monograph (Vol. 1)</h1>
    <p style="color:var(--text-secondary);margin-bottom:2rem">Exported with ${state.dataset.chapters.length} chapters and embedded JSON dataset.</p>
    <div id="standalone-content"></div>
  </div>
  <script>
    const DATASET = ${serializedDataset};
    const container = document.getElementById('standalone-content');
    container.innerHTML = DATASET.chapters.map(ch => \`
      <section style="margin-bottom:2.5rem;padding:1.75rem;border:1px solid var(--border-hairline);background:var(--bg-surface)">
        <span class="kicker-label">Chapter \${ch.number} · \${ch.pageRange}</span>
        <h2 style="font-family:var(--font-display);font-size:1.75rem;margin:0.25rem 0 0.5rem">\${ch.title}</h2>
        <p style="color:var(--text-secondary);margin-bottom:1.25rem">\${ch.subtitle}</p>
        \${ch.topics.map(t => \`
          <article style="padding:1.25rem 0;border-top:1px solid var(--border-hairline)">
            <div class="topic-meta-line"><span class="sec-id">§ \${t.number}</span> · <span>\${t.level}</span> · <span>\${t.priority}</span></div>
            <h3 style="font-family:var(--font-display);font-size:1.25rem;margin-bottom:0.5rem">\${t.title}</h3>
            <p style="color:var(--text-primary)">\${t.quickAnswer}</p>
          </article>
        \`).join('')}
      </section>
    \`).join('');
  </script>
</body>
</html>`;

  const blob = new Blob([standaloneHtml], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'se-interview-monograph-standalone.html';
  a.click();
  URL.revokeObjectURL(url);
}

// ============================================================================
// MAIN RENDER & EVENT BINDING
// ============================================================================
function renderApp() {
  applyTheme();

  // Update top navigation active classes
  document.querySelectorAll('#main-nav .nav-link').forEach((btn) => {
    const view = btn.getAttribute('data-view');
    if (view === state.activeView) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  const appEl = document.getElementById('app');
  if (!appEl) return;

  if (state.activeView === 'study') {
    appEl.innerHTML = renderStudyGuideView();
  } else if (state.activeView === 'practice') {
    appEl.innerHTML = renderPracticeArenaView();
  } else if (state.activeView === 'revision') {
    appEl.innerHTML = renderRevisionAtlasView();
  } else if (state.activeView === 'json-cms') {
    appEl.innerHTML = renderJsonStudioView();
  } else if (state.activeView === 'pdf-viewer') {
    appEl.innerHTML = renderPdfViewerView();
  }

  bindDynamicInputs();
}

function bindDynamicInputs() {
  // Sidebar live search input
  const searchInput = document.getElementById('sidebar-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const pos = e.target.selectionStart;
      state.searchQuery = e.target.value;
      renderApp();
      const restored = document.getElementById('sidebar-search-input');
      if (restored) {
        restored.focus();
        restored.setSelectionRange(pos, pos);
      }
    });
  }

  // Practice Arena Filter Selects
  const chSelect = document.getElementById('quiz-chapter-select');
  if (chSelect) {
    chSelect.addEventListener('change', (e) => {
      state.quizChapterFilter = e.target.value;
      rebuildShuffledQuiz();
      scrollToTopInstant();
      renderApp();
    });
  }

  const typeSelect = document.getElementById('quiz-type-select');
  if (typeSelect) {
    typeSelect.addEventListener('change', (e) => {
      state.quizTypeFilter = e.target.value;
      rebuildShuffledQuiz();
      scrollToTopInstant();
      renderApp();
    });
  }

  const levelSelect = document.getElementById('quiz-level-select');
  if (levelSelect) {
    levelSelect.addEventListener('change', (e) => {
      state.quizLevelFilter = e.target.value;
      rebuildShuffledQuiz();
      scrollToTopInstant();
      renderApp();
    });
  }

  const modeSelect = document.getElementById('quiz-mode-select');
  if (modeSelect) {
    modeSelect.addEventListener('change', (e) => {
      state.quizDisplayMode = e.target.value;
      renderApp();
    });
  }

  // Formula Visualizer Inputs
  document.querySelectorAll('[data-formula-input]').forEach((input) => {
    input.addEventListener('input', (e) => {
      const fId = input.getAttribute('data-formula-input');
      const field = input.getAttribute('data-field');
      if (!fId || !field) return;
      const val = field === 'hashKey' ? e.target.value : Number(e.target.value);
      state.formulaUiState[fId][field] = val;

      const allFormulas = state.dataset.chapters.flatMap((c) =>
        c.topics.flatMap((t) => t.formulas || [])
      );
      const formulaObj = allFormulas.find((f) => f.id === fId);
      const cardEl = document.querySelector(`[data-formula-card="${fId}"]`);
      if (formulaObj && cardEl) {
        cardEl.outerHTML = renderFormulaPlateHtml(formulaObj);
        bindDynamicInputs();
      }
    });
  });

  // Fill-in-the-blank text inputs
  document.querySelectorAll('[data-q-blank-input]').forEach((input) => {
    input.addEventListener('input', (e) => {
      const key = input.getAttribute('data-q-blank-input');
      if (key && state.questionUiState[key]) {
        state.questionUiState[key].blankInput = e.target.value;
        const verifyBtn = document.querySelector(`[data-q-verify="${key}"]`);
        if (verifyBtn) {
          verifyBtn.disabled = e.target.value.trim().length === 0;
        }
      }
    });
  });

  // CMS Form bindings
  const cmsQChapter = document.getElementById('cms-q-chapter');
  if (cmsQChapter) {
    cmsQChapter.addEventListener('change', (e) => {
      state.cmsChapterId = e.target.value;
      const ch = state.dataset.chapters.find((c) => c.id === state.cmsChapterId);
      if (ch && ch.topics.length > 0) {
        state.cmsTopicId = ch.topics[0].id;
      }
      renderApp();
    });
  }

  const cmsQTopic = document.getElementById('cms-q-topic');
  if (cmsQTopic) {
    cmsQTopic.addEventListener('change', (e) => {
      state.cmsTopicId = e.target.value;
    });
  }

  const cmsQType = document.getElementById('cms-q-type');
  if (cmsQType) {
    cmsQType.addEventListener('change', (e) => {
      state.cmsQType = e.target.value;
      renderApp();
    });
  }

  const cmsQuestionForm = document.getElementById('cms-question-form');
  if (cmsQuestionForm) {
    cmsQuestionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const prompt = document.getElementById('cms-q-prompt')?.value.trim() || '';
      const explanation = document.getElementById('cms-q-explanation')?.value.trim() || '';
      const level = document.getElementById('cms-q-level')?.value || 'Beginner';

      if (!prompt || !explanation) {
        state.cmsStatus = {
          type: 'error',
          text: 'Please provide both a question prompt and a technical explanation.'
        };
        renderApp();
        return;
      }

      const newQ = {
        id: `q-${state.cmsTopicId}-${Date.now()}`,
        topicId: state.cmsTopicId,
        type: state.cmsQType,
        level,
        prompt,
        explanation
      };

      if (state.cmsQType === 'fill-blank') {
        const rawAns = document.getElementById('cms-q-blank')?.value || '';
        const answers = rawAns
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
        if (answers.length === 0) {
          state.cmsStatus = {
            type: 'error',
            text: 'Provide at least one accepted fill-in-the-blank answer.'
          };
          renderApp();
          return;
        }
        newQ.acceptedAnswers = answers;
        const rawBank = document.getElementById('cms-q-bank')?.value || '';
        const bank = rawBank
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
        if (bank.length > 0) newQ.wordBank = bank;
      } else {
        const optInputs = Array.from(document.querySelectorAll('.cms-opt-input'));
        const checkedEls = Array.from(
          document.querySelectorAll('input[name="cms-correct-opt"]:checked')
        );
        const options = optInputs.map((el) => el.value.trim()).filter(Boolean);
        if (options.length < 2) {
          state.cmsStatus = { type: 'error', text: 'Provide at least 2 answer options.' };
          renderApp();
          return;
        }
        newQ.options = options;
        newQ.correctOptionIndexes = checkedEls.map((el) => Number(el.value));
      }

      state.dataset = addQuestionToTopic(
        state.dataset,
        state.cmsChapterId,
        state.cmsTopicId,
        newQ
      );
      state.cmsStatus = {
        type: 'success',
        text: `Committed new ${state.cmsQType.toUpperCase()} inquiry to Section §${state.cmsTopicId}.`
      };
      rebuildShuffledQuiz();
      renderApp();
    });
  }

  const cmsTopicForm = document.getElementById('cms-topic-form');
  if (cmsTopicForm) {
    cmsTopicForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const chId = document.getElementById('cms-t-chapter')?.value || 'ch0';
      const num = document.getElementById('cms-t-number')?.value.trim() || '';
      const title = document.getElementById('cms-t-title')?.value.trim() || '';
      const level = document.getElementById('cms-t-level')?.value || 'Intermediate';
      const priority = document.getElementById('cms-t-priority')?.value || 'Must Know';
      const quickAnswer = document.getElementById('cms-t-quick')?.value.trim() || '';
      const rememberRaw = document.getElementById('cms-t-remember')?.value || '';

      if (!num || !title || !quickAnswer) {
        state.cmsStatus = {
          type: 'error',
          text: 'Section number, heading, and Quick Answer are required.'
        };
        renderApp();
        return;
      }

      const mustRemember = rememberRaw
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);

      const newTopic = {
        id: num,
        number: num,
        title,
        level,
        priority,
        pdfPage: 1,
        quickAnswer,
        mustRemember:
          mustRemember.length > 0
            ? mustRemember
            : ['Review the executive synthesis and test boundary invariants.'],
        questions: []
      };

      state.dataset = addTopicToChapter(state.dataset, chId, newTopic);
      state.cmsStatus = {
        type: 'success',
        text: `Committed Section §${num} "${title}" into Monograph.`
      };
      renderApp();
    });
  }

  const applyRawBtn = document.getElementById('cms-apply-raw-btn');
  if (applyRawBtn) {
    applyRawBtn.addEventListener('click', () => {
      const rawText = document.getElementById('cms-raw-json-area')?.value || '';
      try {
        const parsed = JSON.parse(rawText);
        if (!parsed.chapters || !Array.isArray(parsed.chapters)) {
          throw new Error('JSON must contain a top-level "chapters" array.');
        }
        state.dataset = parsed;
        saveHandbookDataset(parsed);
        rebuildShuffledQuiz();
        state.cmsStatus = {
          type: 'success',
          text: 'Validated and saved raw JSON monograph schema.'
        };
      } catch (err) {
        state.cmsStatus = {
          type: 'error',
          text: err instanceof Error ? err.message : 'Invalid JSON syntax.'
        };
      }
      renderApp();
    });
  }

  const exportJsonBtn = document.getElementById('export-json-btn');
  if (exportJsonBtn) {
    exportJsonBtn.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state.dataset, null, 2)], {
        type: 'application/json'
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `se-interview-handbook-vol${state.dataset.volume}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  const downloadHtmlBtn = document.getElementById('download-standalone-html-btn');
  if (downloadHtmlBtn) {
    downloadHtmlBtn.addEventListener('click', downloadStandaloneHtmlBundle);
  }

  const importJsonInput = document.getElementById('import-json-input');
  if (importJsonInput) {
    importJsonInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed.chapters || !Array.isArray(parsed.chapters)) {
            throw new Error('Invalid JSON structure: missing chapters array.');
          }
          state.dataset = parsed;
          saveHandbookDataset(parsed);
          rebuildShuffledQuiz();
          state.cmsStatus = {
            type: 'success',
            text: `Imported JSON dataset (${parsed.chapters.length} chapters).`
          };
        } catch (err) {
          state.cmsStatus = {
            type: 'error',
            text: err instanceof Error ? err.message : 'Failed to parse JSON file.'
          };
        }
        renderApp();
      };
      reader.readAsText(file);
    });
  }

  const resetDatasetBtn = document.getElementById('reset-dataset-btn');
  if (resetDatasetBtn) {
    resetDatasetBtn.addEventListener('click', () => {
      state.dataset = resetHandbookDataset();
      rebuildShuffledQuiz();
      state.cmsStatus = {
        type: 'success',
        text: 'Restored monograph dataset to original Volume 1 PDF defaults.'
      };
      renderApp();
    });
  }
}

// ============================================================================
// GLOBAL DELEGATED CLICK HANDLER
// ============================================================================
function initGlobalEvents() {
  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual';
  }

  // Theme Toggle
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      state.darkMode = !state.darkMode;
      applyTheme();
    });
  }

  // Brand Link
  const brandLink = document.getElementById('brand-link');
  if (brandLink) {
    brandLink.addEventListener('click', (e) => {
      e.preventDefault();
      state.activeView = 'study';
      scrollToTopInstant();
      renderApp();
    });
  }

  // Top Bar Navigation Links
  document.querySelectorAll('#main-nav .nav-link').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetView = btn.getAttribute('data-view');
      if (!targetView) return;
      state.activeView = targetView;
      if (targetView === 'practice') {
        rebuildShuffledQuiz();
      }
      scrollToTopInstant();
      renderApp();
    });
  });

  // Delegated clicks inside #app
  document.getElementById('app')?.addEventListener('click', (e) => {
    const target = e.target.closest('button, a');
    if (!target) return;

    if (target.hasAttribute('data-select-chapter')) {
      state.activeChapterId = target.getAttribute('data-select-chapter');
      scrollToTopInstant();
      renderApp();
      return;
    }

    if (target.hasAttribute('data-nav-chapter')) {
      const targetNum = Number(target.getAttribute('data-nav-chapter'));
      const found = state.dataset.chapters.find((c) => c.number === targetNum);
      if (found) {
        state.activeChapterId = found.id;
        scrollToTopInstant();
        renderApp();
      }
      return;
    }

    if (target.hasAttribute('data-path-filter')) {
      state.studyPathFilter = target.getAttribute('data-path-filter');
      renderApp();
      return;
    }

    if (target.hasAttribute('data-reset-study-filters')) {
      state.searchQuery = '';
      state.studyPathFilter = 'all';
      renderApp();
      return;
    }

    if (target.hasAttribute('data-toggle-complete')) {
      const tId = target.getAttribute('data-toggle-complete');
      state.completedTopics[tId] = !state.completedTopics[tId];
      try {
        localStorage.setItem(
          'se_handbook_completed_topics',
          JSON.stringify(state.completedTopics)
        );
      } catch {
        // ignore
      }
      renderApp();
      return;
    }

    if (target.hasAttribute('data-toggle-qa')) {
      const qaKey = target.getAttribute('data-toggle-qa');
      const currentOpen =
        state.openOralQa[qaKey] !== undefined
          ? state.openOralQa[qaKey]
          : qaKey.endsWith('-0');
      state.openOralQa[qaKey] = !currentOpen;
      renderApp();
      return;
    }

    if (target.hasAttribute('data-copy-code')) {
      const cbId = target.getAttribute('data-copy-code');
      const pre = document.getElementById(`code-block-${cbId}`);
      if (pre && navigator.clipboard) {
        navigator.clipboard.writeText(pre.textContent || '');
        target.textContent = '✓ Copied';
        setTimeout(() => {
          target.textContent = 'Copy Reference';
        }, 1600);
      }
      return;
    }

    if (target.hasAttribute('data-start-chapter-quiz')) {
      state.quizChapterFilter = target.getAttribute('data-start-chapter-quiz');
      state.activeView = 'practice';
      rebuildShuffledQuiz();
      scrollToTopInstant();
      renderApp();
      return;
    }

    if (target.hasAttribute('data-switch-view')) {
      state.activeView = target.getAttribute('data-switch-view');
      scrollToTopInstant();
      renderApp();
      return;
    }

    if (target.hasAttribute('data-open-cms-topic')) {
      state.cmsChapterId = state.activeChapterId;
      state.cmsTopicId = target.getAttribute('data-open-cms-topic');
      state.cmsTab = 'add-question';
      state.activeView = 'json-cms';
      scrollToTopInstant();
      renderApp();
      return;
    }

    if (target.hasAttribute('data-q-option')) {
      const key = target.getAttribute('data-q-option');
      const qType = target.getAttribute('data-q-type');
      const origIdx = Number(target.getAttribute('data-orig-idx'));
      const qs = state.questionUiState[key];
      if (!qs || qs.submitted) return;

      if (qType === 'mcq') {
        qs.selectedIndexes = [origIdx];
      } else {
        if (qs.selectedIndexes.includes(origIdx)) {
          qs.selectedIndexes = qs.selectedIndexes.filter((i) => i !== origIdx);
        } else {
          qs.selectedIndexes = [...qs.selectedIndexes, origIdx];
        }
      }
      renderApp();
      return;
    }

    if (target.hasAttribute('data-q-wordbank')) {
      const key = target.getAttribute('data-q-wordbank');
      const word = target.getAttribute('data-word');
      const qs = state.questionUiState[key];
      if (!qs || qs.submitted) return;
      qs.blankInput = word;
      renderApp();
      return;
    }

    if (target.hasAttribute('data-q-verify')) {
      const key = target.getAttribute('data-q-verify');
      const qId = target.getAttribute('data-q-id');
      const qs = state.questionUiState[key];
      if (!qs) return;

      const allQs = getAllQuestions(state.dataset);
      const question = allQs.find((item) => item.id === qId);
      if (!question) return;

      let correct = false;
      if (question.type === 'mcq' || question.type === 'multi-select') {
        const expected = [...(question.correctOptionIndexes || [])].sort();
        const actual = [...qs.selectedIndexes].sort();
        correct =
          expected.length === actual.length &&
          expected.every((val, idx) => val === actual[idx]);
      } else if (question.type === 'fill-blank') {
        const normalized = qs.blankInput.trim().toLowerCase();
        correct = (question.acceptedAnswers || []).some(
          (ans) => ans.trim().toLowerCase() === normalized
        );
      }

      qs.submitted = true;
      qs.isCorrect = correct;
      state.questionResults[qId] = correct;
      try {
        localStorage.setItem(
          'se_handbook_question_results',
          JSON.stringify(state.questionResults)
        );
      } catch {
        // ignore
      }
      renderApp();
      return;
    }

    if (target.hasAttribute('data-q-reset')) {
      const key = target.getAttribute('data-q-reset');
      const qs = state.questionUiState[key];
      if (qs) {
        qs.selectedIndexes = [];
        qs.blankInput = '';
        qs.submitted = false;
        qs.isCorrect = false;
      }
      renderApp();
      return;
    }

    if (target.hasAttribute('data-quiz-prev')) {
      state.currentQuizIdx = Math.max(0, state.currentQuizIdx - 1);
      renderApp();
      return;
    }

    if (target.hasAttribute('data-quiz-next')) {
      if (state.currentQuizIdx + 1 < state.shuffledQuestions.length) {
        state.currentQuizIdx += 1;
      } else {
        rebuildShuffledQuiz();
      }
      renderApp();
      return;
    }

    if (target.hasAttribute('data-reshuffle-quiz')) {
      rebuildShuffledQuiz();
      scrollToTopInstant();
      renderApp();
      return;
    }

    if (target.hasAttribute('data-reset-quiz-score')) {
      state.questionResults = {};
      try {
        localStorage.removeItem('se_handbook_question_results');
      } catch {
        // ignore
      }
      rebuildShuffledQuiz();
      renderApp();
      return;
    }

    if (target.hasAttribute('data-reset-quiz-filters')) {
      state.quizChapterFilter = 'all';
      state.quizTypeFilter = 'all';
      state.quizLevelFilter = 'all';
      rebuildShuffledQuiz();
      renderApp();
      return;
    }

    if (target.hasAttribute('data-cms-tab')) {
      state.cmsTab = target.getAttribute('data-cms-tab');
      renderApp();
      return;
    }

    if (target.hasAttribute('data-dismiss-cms-status')) {
      state.cmsStatus = null;
      renderApp();
      return;
    }
  });
}

// Bootstrap Pure Vanilla JS Application
rebuildShuffledQuiz();
initGlobalEvents();
scrollToTopInstant();
renderApp();
detectPdfAssetPath();
