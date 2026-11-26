/**
 * Pariksha Question Renderer Utility
 * Supports all Indian competitive exam formats:
 * - Standard 4-option MCQ
 * - GATE Multiple Select Questions (MSQ)
 * - GATE Numerical Answer Type (NAT with range checks)
 * - Multiple-statement selection (A, B, C, D, E)
 * - Assertion (A) & Reason (R)
 * - Match List-I with List-II (responsive table)
 * - Comprehension / Case Study Passages
 * - Embedded Circuit & Scientific Diagrams (question, option, and solution images)
 * - Subject & Topic Taxonomy Tag Pills
 * - LaTeX Mathematical Notation (via MathJax 3)
 */

import { state } from '../state.js';
import { escapeHtml } from './helpers.js';

export function triggerMathTypeset(targetElement = null) {
  const el = targetElement || (typeof document !== 'undefined' ? document.body : null);
  if (!el) return;

  // 1. KaTeX auto-render (high-speed, crisp, offline-ready)
  if (typeof window !== 'undefined' && window.renderMathInElement) {
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false
      });
    } catch (err) {
      console.warn('KaTeX render warning:', err);
    }
  }

  // 2. MathJax 3 support (if present)
  if (typeof window !== 'undefined' && window.MathJax && window.MathJax.typesetPromise) {
    const elements = targetElement ? [targetElement] : undefined;
    window.MathJax.typesetPromise(elements).catch(err => {
      // Quiet fail if DOM modified during typesetting
    });
  }
}

export function checkNatCorrectness(userVal, question) {
  if (userVal === null || userVal === undefined) return false;
  const userNum = parseFloat(String(userVal).trim());
  if (isNaN(userNum)) return false;

  const nat = question.nat_data;
  if (nat && nat.min !== null && nat.max !== null) {
    return userNum >= (nat.min - 1e-4) && userNum <= (nat.max + 1e-4);
  }

  const rawAns = String(question.answer || '').trim();
  const m = rawAns.match(/([-\d.]+)\s*\(([-\d.]+)\s+to\s+([-\d.]+)\)/);
  if (m) {
    const minV = parseFloat(m[2]);
    const maxV = parseFloat(m[3]);
    return userNum >= (minV - 1e-4) && userNum <= (maxV + 1e-4);
  }

  const exact = parseFloat(rawAns);
  if (!isNaN(exact)) {
    return Math.abs(userNum - exact) < 1e-3;
  }
  return false;
}

export function renderQuestionCard(question, index, options = {}) {
  const {
    mode = 'study',          // 'study' | 'practice' | 'mock'
    userAnswer = null,       // 'A', ['A','B'], or '12.5'
    showExplanation = false, // boolean
    onOptionSelect = null,   // callback(optionKey)
    paperId = '',
    totalQuestions = null
  } = options;

  const qNum = question.num || (index + 1);
  const qTypeLower = (question.type || '').toLowerCase();
  let qType = qTypeLower;
  if (!qType) {
    if (question.table) qType = 'match';
    else if (question.statements) qType = 'statements';
    else if (question.passage || question.passageText) qType = 'comprehension';
    else if (question.assertion) qType = 'assertion-reason';
    else qType = 'mcq';
  }

  const isBookmarked = state.isBookmarked(question.id);
  const bookmarkData = state.bookmarks[question.id];
  const personalNote = bookmarkData ? bookmarkData.personalNote : '';

  // Type badge label
  let typeBadge = 'MCQ';
  if (qType === 'msq') typeBadge = 'MSQ (Multi-Select)';
  else if (qType === 'nat') typeBadge = 'NAT (Numerical)';
  else if (qType === 'assertion-reason') typeBadge = 'Assertion & Reason';
  else if (qType === 'match') typeBadge = 'Match List-I & II';
  else if (qType === 'statements') typeBadge = 'Multiple Statements';
  else if (qType === 'comprehension') typeBadge = 'Passage Case Study';

  // Marks pill
  const marksPill = `+${question.marks || 1} / -${question.negativeMarks || 0}`;

  // Subject & Topic Badge
  const subjectDisplay = question.subject || question.topic || '';

  // Tags Pill Container
  const tagsHtml = (question.tags && Array.isArray(question.tags) && question.tags.length > 0)
    ? `<div class="q-tags-container">
        ${question.tags.filter(t => t !== 'GATE 2026' && t !== 'GATE EE').slice(0, 4).map(t => `
          <span class="q-tag-pill" data-tag="${escapeHtml(t)}" title="Filter by tag: ${escapeHtml(t)}">#${escapeHtml(t)}</span>
        `).join('')}
      </div>`
    : '';

  return `
    <article class="question-card ${mode}-mode q-type-${qType}" id="q-card-${question.id}" data-qid="${question.id}" data-qtype="${qType}">
      <!-- Question Header -->
      <header class="q-header">
        <div class="q-meta-left">
          <span class="q-number-badge">Q ${qNum}${totalQuestions ? ` / ${totalQuestions}` : ''}</span>
          <span class="q-type-badge ${qType === 'msq' ? 'badge-msq' : qType === 'nat' ? 'badge-nat' : ''}">${typeBadge}</span>
          ${subjectDisplay ? `<span class="q-topic-badge" title="${escapeHtml(subjectDisplay)}">${escapeHtml(subjectDisplay)}</span>` : ''}
        </div>
        <div class="q-meta-right">
          <span class="q-marks-pill" title="Marking Scheme: Correct / Incorrect">${marksPill}</span>
          ${mode !== 'mock' ? `
            <button type="button" class="btn-icon bookmark-btn ${isBookmarked ? 'active' : ''}" data-action="toggle-bookmark" data-qid="${question.id}" aria-label="Bookmark Question" title="Bookmark Question">
              <svg viewBox="0 0 24 24" class="icon-star"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            </button>
            <button type="button" class="btn-icon note-btn ${personalNote ? 'active' : ''}" data-action="edit-note" data-qid="${question.id}" aria-label="Add Personal Note" title="Add Personal Note">
              <svg viewBox="0 0 24 24" class="icon-note"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
            </button>
          ` : ''}
        </div>
      </header>

      <!-- Topic Tags Bar -->
      ${tagsHtml}

      <!-- Personal Note Banner if exists and not mock -->
      ${mode !== 'mock' && personalNote ? `
        <div class="personal-note-pill" id="note-pill-${question.id}">
          <span class="note-icon">📌</span>
          <span class="note-text">${escapeHtml(personalNote)}</span>
          <button type="button" class="btn-note-edit" data-action="edit-note" data-qid="${question.id}">Edit</button>
        </div>
      ` : ''}

      <!-- Comprehension Passage (if applicable) -->
      ${renderPassageSection(question)}

      <!-- Question Body based on Type -->
      <div class="q-body">
        ${renderQuestionBody(question)}
      </div>

      <!-- Question Diagrams / Schematics (if present) -->
      ${renderQuestionImages(question)}

      <!-- Options List or NAT Input -->
      <div class="options-container" data-qid="${question.id}">
        ${renderOptions(question, mode, userAnswer)}
      </div>

      <!-- Action bar for Practice Mode (Reveal solution / Score pill) -->
      ${renderPracticeActionBar(question, mode, userAnswer, showExplanation)}

      <!-- Solution & Explanation Panel -->
      ${renderExplanationPanel(question, mode, userAnswer, showExplanation)}
    </article>
  `;
}

function renderPassageSection(question) {
  let title = question.passageTitle || (question.passage && question.passage.title) || 'Comprehension Case Study';
  let text = question.passageText || (question.passage && Array.isArray(question.passage.paragraphs) ? question.passage.paragraphs.join('\n\n') : (question.passage && question.passage.text ? question.passage.text : ''));
  
  if (!text) {
    return '';
  }

  return `
    <div class="passage-box">
      <div class="passage-header">
        <span class="passage-icon">📖</span>
        <span class="passage-title">${escapeHtml(title)}</span>
      </div>
      <div class="passage-content">
        <p>${escapeHtml(text).replace(/\n\n/g, '</p><p>').replace(/\n/g, '<br/>')}</p>
      </div>
    </div>
  `;
}

function renderQuestionBody(question) {
  let html = '';

  // Main Lead text (preserving LaTeX formatting)
  const leadText = question.text || question.question || '';
  if (leadText) {
    html += `<div class="q-lead-text">${escapeHtml(leadText).replace(/\n\n/g, '<br/><br/>').replace(/\n/g, '<br/>')}</div>`;
  }

  // 1. Assertion & Reason Format
  if (question.type === 'assertion-reason') {
    html += `
      <div class="assertion-reason-box">
        <div class="ar-item assertion">
          <span class="ar-tag">Assertion (A):</span>
          <span class="ar-content">${escapeHtml(question.assertion || '')}</span>
        </div>
        <div class="ar-item reason">
          <span class="ar-tag">Reason (R):</span>
          <span class="ar-content">${escapeHtml(question.reason || '')}</span>
        </div>
      </div>
    `;
  }

  // 2. Match List-I with List-II Table
  if (question.table) {
    const table = question.table;
    const list1Title = table.list1Title || (table.headers && table.headers[0]) || 'List-I';
    const list2Title = table.list2Title || (table.headers && table.headers[1]) || 'List-II';
    const pairs = table.pairs || (table.rows ? table.rows.map(r => ({ item1: r[0], item2: r[1] })) : []);

    html += `
      <div class="match-table-wrapper">
        <table class="match-table">
          <thead>
            <tr>
              <th>${escapeHtml(list1Title)}</th>
              <th>${escapeHtml(list2Title)}</th>
            </tr>
          </thead>
          <tbody>
            ${pairs.map(pair => `
              <tr>
                <td class="col-item1">${escapeHtml(pair.item1 || '')}</td>
                <td class="col-item2">${escapeHtml(pair.item2 || '')}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // 3. Multiple Statements Selection (A, B, C, D, E)
  if (question.statements && Array.isArray(question.statements)) {
    html += `
      <div class="statements-list">
        ${question.statements.map(stmt => {
          let label = '';
          let text = '';
          if (typeof stmt === 'string') {
            const m = stmt.match(/^([A-E])\.\s*(.*)/);
            if (m) {
              label = m[1];
              text = m[2];
            } else {
              label = '•';
              text = stmt;
            }
          } else {
            label = stmt.label || '•';
            text = stmt.text || '';
          }
          return `
            <div class="statement-item">
              <span class="stmt-bullet">(${label})</span>
              <span class="stmt-text">${escapeHtml(text)}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // Prompt (e.g. "Choose the correct combination from options given below:")
  if (question.prompt) {
    html += `<div class="q-prompt-text">${escapeHtml(question.prompt)}</div>`;
  }

  return html;
}

function renderQuestionImages(question) {
  let html = '';

  // 1. Inline SVG diagrams (from MADE EASY / Electromagnetic Theory & Engineering)
  if (question.diagram && question.diagram.svg) {
    html += `
      <div class="q-diagram-container">
        <div class="q-diagram-svg-wrap">${question.diagram.svg}</div>
        ${question.diagram.caption ? `<div class="q-diagram-caption"><strong>${escapeHtml(question.diagram.figure_number || 'Figure')}:</strong> ${escapeHtml(question.diagram.caption)}</div>` : ''}
      </div>
    `;
  } else if (question.svg) {
    html += `
      <div class="q-diagram-container">
        <div class="q-diagram-svg-wrap">${question.svg}</div>
        ${question.caption ? `<div class="q-diagram-caption">${escapeHtml(question.caption)}</div>` : ''}
      </div>
    `;
  }

  // 2. Question image files (if present)
  const images = question.question_images;
  if (images && Array.isArray(images) && images.length > 0) {
    html += `
      <div class="q-diagrams-grid">
        ${images.map((imgSrc, i) => `
          <figure class="q-diagram-figure">
            <img src="${imgSrc}" alt="Circuit Schematic / Diagram ${i + 1}" class="q-diagram-img" loading="lazy" />
            <figcaption class="q-diagram-caption">Figure: Diagram ${i + 1} for Question ${question.num || ''}</figcaption>
          </figure>
        `).join('')}
      </div>
    `;
  }

  // 3. Errata / Official Exam Clarification Callout
  if (question.errata_note) {
    html += `
      <div class="q-errata-callout">
        <span class="errata-icon">⚠️</span>
        <span class="errata-text"><strong>Exam Key Note:</strong> ${escapeHtml(question.errata_note)}</span>
      </div>
    `;
  }

  return html;
}

function renderOptions(question, mode, userAnswer) {
  const qType = (question.type || '').toLowerCase();

  // If NAT Question: Render clean Numerical Input UI
  if (qType === 'nat') {
    return renderNatSection(question, mode, userAnswer);
  }

  const options = question.options || {};
  const optionEntries = Array.isArray(options)
    ? options.map(o => [o.key || o.label, o.text])
    : Object.entries(options);

  if (optionEntries.length === 0) {
    return '';
  }

  const isMsq = (qType === 'msq');
  const optionImages = question.option_images || {};

  // For MSQ: correctAnswer is array of uppercase letters, e.g. ['A', 'B', 'D']
  const correctAnswers = isMsq
    ? (Array.isArray(question.answer) ? question.answer : [String(question.answer)])
    : [String(question.answer)];

  // User answers parsing: for MSQ could be array or comma-separated
  let selectedKeys = [];
  if (userAnswer) {
    if (Array.isArray(userAnswer)) selectedKeys = userAnswer;
    else if (typeof userAnswer === 'string') selectedKeys = userAnswer.split(',').map(s => s.trim());
  }

  return `
    <div class="options-list ${isMsq ? 'msq-options' : 'mcq-options'}" data-qtype="${qType}">
      ${isMsq ? `<div class="msq-instruction-bar"><span class="msq-dot">🔘</span> <strong>Multiple Select (MSQ):</strong> One or more options may be correct. No negative marks.</div>` : ''}
      ${optionEntries.map(([key, text]) => {
        let stateClass = '';
        const isSelected = selectedKeys.includes(key);
        const isKeyCorrect = correctAnswers.includes(key);

        if (mode === 'study') {
          // Study mode: Always highlight all correct answers with green accent
          if (isKeyCorrect) {
            stateClass = 'is-correct default-highlight';
          }
        } else if (mode === 'practice') {
          if (selectedKeys.length > 0) {
            if (isKeyCorrect) {
              stateClass = 'is-correct';
            } else if (isSelected) {
              stateClass = 'is-wrong';
            }
          }
        } else if (mode === 'mock') {
          if (isSelected) {
            stateClass = 'is-selected';
          }
        }

        const isHighlightCorrect = stateClass.includes('is-correct');
        const isHighlightWrong = stateClass.includes('is-wrong');
        const optImg = optionImages[key] || optionImages[key.toLowerCase()];

        return `
          <div class="option-row ${stateClass} ${isMsq ? 'is-msq-row' : ''} ${isSelected ? 'row-selected' : ''}" data-key="${key}" data-qid="${question.id}">
            <span class="option-bullet ${isMsq ? 'msq-checkbox' : ''}">
              ${isMsq ? (isSelected ? '☑' : '☐') : key}
            </span>
            <div class="option-content-wrap">
              ${text ? `<span class="option-label-text">${escapeHtml(text)}</span>` : ''}
              ${optImg ? `<img src="${optImg}" alt="Option ${key} Diagram" class="option-diagram-img" loading="lazy" />` : ''}
            </div>
            ${mode !== 'mock' && isHighlightCorrect ? '<span class="status-icon correct-icon">✓ Correct</span>' : ''}
            ${mode !== 'mock' && isHighlightWrong ? '<span class="status-icon wrong-icon">✕ Incorrect</span>' : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderNatSection(question, mode, userAnswer) {
  const isStudy = (mode === 'study');
  const officialDisplay = question.nat_data?.display || String(question.answer || '');
  const userVal = (userAnswer !== null && userAnswer !== undefined) ? String(userAnswer) : '';

  let stateClass = '';
  let statusBadge = '';

  if (mode === 'practice' && userVal !== '') {
    const isCorrect = checkNatCorrectness(userVal, question);
    stateClass = isCorrect ? 'is-correct' : 'is-wrong';
    statusBadge = isCorrect
      ? `<span class="nat-status-badge correct">✓ Correct Answer! (+${question.marks || 1} Marks)</span>`
      : `<span class="nat-status-badge wrong">✕ Incorrect. Correct value: ${escapeHtml(officialDisplay)}</span>`;
  }

  return `
    <div class="nat-box ${stateClass}" data-qid="${question.id}">
      <div class="nat-header">
        <span class="nat-icon">🔢</span>
        <span class="nat-title">Numerical Answer Type (NAT)</span>
        <span class="nat-rules-pill">No Negative Marks</span>
      </div>

      <div class="nat-input-container">
        <label class="nat-field-label" for="nat-input-${question.id}">
          ${isStudy ? 'Official Evaluated Value:' : 'Enter your numerical answer:'}
        </label>
        <div class="nat-input-row">
          <input
            type="text"
            id="nat-input-${question.id}"
            class="nat-input-field ${isStudy ? 'readonly-mode' : ''}"
            placeholder="Type value (e.g. 47.5 or -16.66)"
            value="${isStudy ? escapeHtml(officialDisplay) : escapeHtml(userVal)}"
            ${isStudy ? 'readonly' : ''}
            data-qid="${question.id}"
          />
          ${mode === 'practice' ? `
            <button type="button" class="btn-nat-verify" data-action="verify-nat" data-qid="${question.id}">
              Verify
            </button>
          ` : ''}
        </div>
        ${statusBadge ? `<div class="nat-feedback-wrap">${statusBadge}</div>` : ''}
        ${isStudy ? `
          <div class="nat-study-meta">
            Official Answer: <strong>${escapeHtml(officialDisplay)}</strong>
            ${question.nat_data?.min !== null ? ` (Acceptable Range: ${question.nat_data.min} to ${question.nat_data.max})` : ''}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

function renderPracticeActionBar(question, mode, userAnswer, showExplanation) {
  if (mode === 'study') {
    return '';
  }

  if (mode !== 'practice') return '';

  const qType = (question.type || '').toLowerCase();
  const isAnswered = userAnswer !== null && userAnswer !== undefined && String(userAnswer).length > 0;
  
  let isCorrect = false;
  if (isAnswered) {
    if (qType === 'nat') {
      isCorrect = checkNatCorrectness(userAnswer, question);
    } else if (qType === 'msq') {
      const uKeys = Array.isArray(userAnswer) ? userAnswer.slice().sort().join(',') : String(userAnswer).split(',').map(s=>s.trim()).sort().join(',');
      const aKeys = Array.isArray(question.answer) ? question.answer.slice().sort().join(',') : String(question.answer).trim();
      isCorrect = (uKeys === aKeys);
    } else {
      isCorrect = (userAnswer === question.answer);
    }
  }

  const marks = question.marks || 1;
  const neg = question.negativeMarks || 0;

  return `
    <div class="practice-action-bar">
      ${isAnswered ? `
        <div class="practice-feedback-pill ${isCorrect ? 'correct' : 'wrong'}">
          ${isCorrect ? `🎉 Correct Answer (+${marks} Marks)` : `❌ Incorrect (-${neg} Marks)`}
        </div>
        <button type="button" class="btn-toggle-solution" data-action="toggle-explanation" data-qid="${question.id}">
          ${showExplanation ? '▲ Hide Solution' : '💡 View Detailed Derivation & Notes'}
        </button>
      ` : `
        <div class="tap-hint">
          ${qType === 'nat' ? 'Enter your numerical calculation and click Verify' : qType === 'msq' ? 'Select all correct options and view solution' : 'Tap any option above to verify your answer'}
        </div>
      `}
    </div>
  `;
}

function renderExplanationPanel(question, mode, userAnswer, showExplanation) {
  if (mode === 'mock') return '';

  const isHidden = (mode === 'practice' && !showExplanation) || (mode === 'study' && showExplanation === false);
  const qType = (question.type || '').toLowerCase();

  let answerDisplay = '';
  if (qType === 'nat') {
    answerDisplay = question.nat_data?.display || question.answer;
  } else if (qType === 'msq') {
    answerDisplay = Array.isArray(question.answer) ? question.answer.join(', ') : question.answer;
  } else {
    answerDisplay = question.answer;
  }

  // Solution Derivation Diagrams (if present)
  const solImages = question.solution_images;
  const solImagesHtml = (solImages && Array.isArray(solImages) && solImages.length > 0)
    ? `
      <div class="solution-diagrams-grid">
        ${solImages.map((imgSrc, i) => `
          <figure class="solution-diagram-figure">
            <img src="${imgSrc}" alt="Solution Derivation Diagram ${i + 1}" class="solution-diagram-img" loading="lazy" />
            <figcaption class="sol-diagram-caption">Derivation Schematic ${i + 1}</figcaption>
          </figure>
        `).join('')}
      </div>
    `
    : '';

  return `
    <div class="explanation-toggle-bar">
      <button type="button" class="btn-toggle-solution" data-action="toggle-explanation" data-qid="${question.id}">
        ${isHidden ? '💡 Show Step-by-Step Derivation & Formulae' : '▲ Hide Solution'}
      </button>
    </div>
    <div class="explanation-panel ${isHidden ? 'hidden' : ''} animate-fade-in" id="explanation-${question.id}">
      <div class="explanation-header">
        <span class="exp-badge">Official Solution &amp; Technical Analysis</span>
        <span class="exp-correct-tag">Correct: <strong>${escapeHtml(answerDisplay)}</strong></span>
      </div>
      <div class="explanation-body">
        <div class="exp-text">
          ${escapeHtml(question.explanation || question.solution || 'No detailed explanation provided.').replace(/\n\n/g, '<br/><br/>').replace(/\n/g, '<br/>')}
        </div>
        ${solImagesHtml}
      </div>
    </div>
  `;
}
