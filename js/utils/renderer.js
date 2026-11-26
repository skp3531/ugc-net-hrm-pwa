/**
 * Pariksha Question Renderer Utility
 * Supports all Indian competitive exam formats:
 * - Standard 4-option MCQ
 * - Multiple-statement selection (A, B, C, D, E)
 * - Assertion (A) & Reason (R)
 * - Match List-I with List-II (responsive table)
 * - Comprehension / Case Study Passages
 */

import { state } from '../state.js';

export function renderQuestionCard(question, index, options = {}) {
  const {
    mode = 'study',          // 'study' | 'practice' | 'mock'
    userAnswer = null,       // 'A', 'B', 'C', 'D'
    showExplanation = false, // boolean
    onOptionSelect = null,   // callback(optionKey)
    paperId = '',
    totalQuestions = null
  } = options;

  const qNum = question.num || (index + 1);
  let qType = question.type;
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
  if (qType === 'assertion-reason') typeBadge = 'Assertion & Reason';
  else if (qType === 'match') typeBadge = 'Match List-I & II';
  else if (qType === 'statements') typeBadge = 'Multiple Statements';
  else if (qType === 'comprehension') typeBadge = 'Passage Case Study';

  // Marks pill
  const marksPill = `+${question.marks || 2} / -${question.negativeMarks || 0}`;

  return `
    <article class="question-card ${mode}-mode" id="q-card-${question.id}" data-qid="${question.id}">
      <!-- Question Header -->
      <header class="q-header">
        <div class="q-meta-left">
          <span class="q-number-badge">Q ${qNum}${totalQuestions ? ` / ${totalQuestions}` : ''}</span>
          <span class="q-type-badge">${typeBadge}</span>
          ${question.topic ? `<span class="q-topic-badge" title="${escapeHtml(question.topic)}">${escapeHtml(question.topic)}</span>` : ''}
        </div>
        <div class="q-meta-right">
          <span class="q-marks-pill" title="Marking Scheme">${marksPill}</span>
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

      <!-- Options List -->
      <div class="options-container" data-qid="${question.id}" data-answer="${question.answer}">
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

  // Main Lead text
  const leadText = question.text || question.question || '';
  if (leadText) {
    html += `<div class="q-lead-text">${escapeHtml(leadText)}</div>`;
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

function renderOptions(question, mode, userAnswer) {
  const options = question.options || {};
  const optionEntries = Array.isArray(options)
    ? options.map(o => [o.key || o.label, o.text])
    : Object.entries(options);

  const correctAnswer = question.answer;

  return optionEntries.map(([key, text]) => {
    let stateClass = '';
    let isChecked = (userAnswer === key);

    if (mode === 'study') {
      // Study mode: Always highlight correct answer directly with green card & badge!
      if (key === correctAnswer) {
        stateClass = 'is-correct default-highlight';
      }
    } else if (mode === 'practice') {
      if (userAnswer) {
        if (key === correctAnswer) {
          stateClass = 'is-correct';
        } else if (key === userAnswer) {
          stateClass = 'is-wrong';
        }
      }
    } else if (mode === 'mock') {
      if (isChecked) {
        stateClass = 'is-selected';
      }
    }

    const isHighlightCorrect = stateClass.includes('is-correct');
    const isHighlightWrong = stateClass.includes('is-wrong');

    return `
      <div class="option-row ${stateClass}" data-key="${key}" data-qid="${question.id}">
        <span class="option-bullet">${key}</span>
        <span class="option-label-text">${escapeHtml(text)}</span>
        ${mode !== 'mock' && isHighlightCorrect ? '<span class="status-icon correct-icon">✓ Correct Answer</span>' : ''}
        ${mode !== 'mock' && isHighlightWrong ? '<span class="status-icon wrong-icon">✕ Incorrect</span>' : ''}
      </div>
    `;
  }).join('');
}

function renderPracticeActionBar(question, mode, userAnswer, showExplanation) {
  if (mode === 'study') {
    return '';
  }

  if (mode !== 'practice') return '';

  const isAnswered = !!userAnswer;
  const isCorrect = userAnswer === question.answer;

  return `
    <div class="practice-action-bar">
      ${isAnswered ? `
        <div class="practice-feedback-pill ${isCorrect ? 'correct' : 'wrong'}">
          ${isCorrect ? '🎉 Correct Answer (+2 Marks)' : `❌ Incorrect (Correct is Option ${question.answer})`}
        </div>
        <button type="button" class="btn-toggle-solution" data-action="toggle-explanation" data-qid="${question.id}">
          ${showExplanation ? '▲ Hide Solution' : '💡 View Detailed Solution & Notes'}
        </button>
      ` : `
        <div class="tap-hint">Tap any option above to verify your answer</div>
      `}
    </div>
  `;
}

function renderExplanationPanel(question, mode, userAnswer, showExplanation) {
  // In Study mode: Always open by default!
  // In Practice mode: Shown if answered and user toggled showExplanation
  // In Mock mode: Hidden during test
  if (mode === 'mock') return '';

  const isHidden = (mode === 'practice' && !showExplanation) || (mode === 'study' && showExplanation === false);

  return `
    <div class="explanation-toggle-bar">
      <button type="button" class="btn-toggle-solution" data-action="toggle-explanation" data-qid="${question.id}">
        ${isHidden ? '💡 Show Solution & Legal Notes' : '▲ Hide Solution'}
      </button>
    </div>
    <div class="explanation-panel ${isHidden ? 'hidden' : ''} animate-fade-in" id="explanation-${question.id}">
      <div class="explanation-header">
        <span class="exp-badge">Official Solution &amp; Statutory Notes</span>
        <span class="exp-correct-tag">Correct Option: <strong>Option ${question.answer}</strong></span>
      </div>
      <div class="explanation-body">
        <p>${escapeHtml(question.explanation || question.solution || 'No detailed explanation provided.').replace(/\n\n/g, '</p><p>').replace(/\n/g, '<br/>')}</p>
      </div>
    </div>
  `;
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
