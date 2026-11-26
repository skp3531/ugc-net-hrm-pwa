/**
 * Pariksha High-Yield Revision Notes & Technical Study Guide View
 * Features:
 * - Chapter & section hierarchy (e.g. MADE EASY Electromagnetic Theory)
 * - Mathematical typesetting via KaTeX & MathJax
 * - Subsections, Equations, Alert Callouts (NOTE, Remember)
 * - Inline Responsive SVG Diagrams with Figure Captions
 * - Step-by-Step Worked Examples with Diagrams
 * - Student Assignment Problem Sets (Objective with interactive reveal & Subjective)
 * - Key Points & Terminology definition grids
 * - Responsive comparison tables
 * - Thinkers, Theorists & Core Contributions Matrix
 * - Interactive Quick-Revision Flashcards with reveal/hide
 * - Quick jump section table of contents
 * - Font size toggle (S / M / L) for comfortable reading
 */

import { state } from '../state.js';
import { dataLoader } from '../data-loader.js';
import { escapeHtml } from '../utils/helpers.js';
import { triggerMathTypeset } from '../utils/renderer.js';

export async function renderNotesView(container, router, params = {}) {
  const filePath = params.file || 'data/gate/ee/notes-electromagnetic-theory.json';

  container.innerHTML = `
    <div class="view-loading">
      <div class="spinner"></div>
      <p>Loading Revision Notes, Formulations &amp; Diagrams...</p>
    </div>
  `;

  let notesData;
  try {
    notesData = await dataLoader.loadPaper(filePath);
  } catch (err) {
    container.innerHTML = `
      <div class="empty-state-card">
        <span class="empty-icon">⚠️</span>
        <h3>Could not load Notes</h3>
        <p>${err.message}</p>
        <button type="button" class="btn-primary" id="btn-notes-fail-back">← Go Back</button>
      </div>
    `;
    container.querySelector('#btn-notes-fail-back')?.addEventListener('click', () => router.navigate('exams', { tab: 'notes' }));
    return;
  }

  const chapters = notesData.chapters || [];
  const sections = notesData.sections || [];
  const comparisonTables = notesData.comparisonTables || [];
  const theoristsMatrix = notesData.theoristsMatrix || [];
  const flashcards = notesData.quickRevisionFlashcards || [];
  const tags = notesData.tags || [];
  const meta = notesData.metadata || null;
  const bookToc = notesData.table_of_contents || [];
  const readTime = notesData.readTime || (notesData.estimatedReadMinutes ? `${notesData.estimatedReadMinutes} min read` : '');

  // Build TOC chips
  let tocItems = [];
  if (chapters.length > 0) {
    chapters.forEach(ch => {
      tocItems.push({ id: `chapter-${ch.chapter_number}`, title: `Ch.${ch.chapter_number}: ${ch.title}` });
    });
  } else {
    sections.forEach((sec, idx) => {
      tocItems.push({ id: sec.id || `sec-${idx}`, title: `${idx + 1}. ${sec.title || sec.badge || 'Section'}` });
    });
  }

  container.innerHTML = `
    <div class="view-notes animate-fade-in">
      <!-- Sticky Notes Header -->
      <header class="notes-top-bar">
        <button type="button" class="btn-icon" id="btn-notes-back" aria-label="Back">
          <svg viewBox="0 0 24 24" class="icon-back"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <div class="notes-header-info">
          <span class="notes-exam-tag">${notesData.exam || 'GATE / ESE'} · ${notesData.unit || notesData.subject || 'Electrical Engineering'}${readTime ? ` · ⏱️ ${readTime}` : ''}</span>
          <h1 class="notes-title">${notesData.title}</h1>
        </div>

        <!-- Font size controls for mobile reading comfort -->
        <div class="font-size-switcher">
          <button type="button" class="font-btn ${state.settings.fontSize === 'sm' ? 'active' : ''}" data-size="sm" title="Small Font">A-</button>
          <button type="button" class="font-btn ${state.settings.fontSize === 'md' ? 'active' : ''}" data-size="md" title="Standard Font">A</button>
          <button type="button" class="font-btn ${state.settings.fontSize === 'lg' ? 'active' : ''}" data-size="lg" title="Large Font">A+</button>
        </div>
      </header>

      <!-- Table of Contents Quick Jump Chips -->
      <section class="notes-toc-strip">
        <div class="toc-chips-scroll">
          ${bookToc.length > 0 ? `
            <a href="#book-toc-section" class="toc-chip" style="color: var(--color-accent); border-color: var(--color-accent);">
              📚 Full Syllabus Roadmap (${bookToc.length} Ch.)
            </a>
          ` : ''}
          ${tocItems.map(item => `
            <a href="#${item.id}" class="toc-chip">
              ${escapeHtml(item.title)}
            </a>
          `).join('')}
          ${comparisonTables.length > 0 ? `
            <a href="#comparison-tables-section" class="toc-chip" style="color: var(--color-accent); border-color: var(--color-accent);">
              📊 Comparison Tables (${comparisonTables.length})
            </a>
          ` : ''}
          ${theoristsMatrix.length > 0 ? `
            <a href="#theorists-matrix-section" class="toc-chip" style="color: #fbbf24; border-color: #fbbf24;">
              🎓 Theorists Matrix (${theoristsMatrix.length})
            </a>
          ` : ''}
          ${flashcards.length > 0 ? `
            <a href="#quick-flashcards-section" class="toc-chip" style="color: var(--color-success); border-color: var(--color-success);">
              ⚡ Flashcards (${flashcards.length})
            </a>
          ` : ''}
        </div>
      </section>

      <!-- Article Body -->
      <main class="notes-content-body">
        <!-- Intro & Metadata Banner -->
        <div class="notes-intro-banner">
          <span class="intro-icon">⚡</span>
          <div style="flex: 1;">
            <p style="margin: 0; font-weight: 500;">${notesData.subtitle || ''}</p>
            ${meta ? `
              <div class="notes-book-meta-chips">
                <span class="book-meta-chip">📖 ${escapeHtml(meta.publisher || 'MADE EASY Publications')}</span>
                <span class="book-meta-chip">🎓 Stream: ${escapeHtml(meta.stream || 'Electrical Engineering')}</span>
                <span class="book-meta-chip">🎯 Target: ${(meta.target_exams || ['GATE', 'IES', 'PSUs']).join(' · ')}</span>
                <span class="book-meta-chip">📅 Edition: ${meta.edition_year || 2016}</span>
              </div>
            ` : ''}
            ${tags.length > 0 ? `
              <div class="notes-tags-row">
                ${tags.map(t => `<span class="notes-tag-chip">#${escapeHtml(t)}</span>`).join('')}
              </div>
            ` : ''}
          </div>
        </div>

        <!-- Full Book Table of Contents Roadmap (if present) -->
        ${bookToc.length > 0 ? `
          <section class="notes-book-toc-section" id="book-toc-section">
            <header class="matrix-header">
              <span class="matrix-badge">📚 Book Syllabus &amp; Roadmap</span>
              <h3 class="matrix-title">Complete 6-Chapter Syllabus Matrix (${escapeHtml(meta?.series || 'MADE EASY SERIES')})</h3>
              <p class="matrix-sub">Comprehensive topic index covering Vector Analysis, Electrostatics, Magnetostatics, Time-Varying Fields, Waves, and Transmission Lines</p>
            </header>
            <div class="book-toc-grid">
              ${bookToc.map(ch => `
                <div class="book-toc-card ${ch.included_in_pdf === true ? 'status-included' : ch.included_in_pdf ? 'status-partial' : 'status-reference'}">
                  <div class="toc-card-header">
                    <span class="toc-ch-badge">Chapter ${ch.chapter}</span>
                    <span class="toc-page-pill">Page ${ch.start_page}</span>
                  </div>
                  <h4 class="toc-ch-title">${escapeHtml(ch.title)}</h4>
                  <div class="toc-status-row">
                    <span class="toc-status-indicator">
                      ${ch.included_in_pdf === true ? '✓ Complete Notes in this Module' : (typeof ch.included_in_pdf === 'string' ? `⚡ ${ch.included_in_pdf}` : '⏳ Extended Syllabus Reference')}
                    </span>
                  </div>
                  ${ch.topics && ch.topics.length > 0 ? `
                    <ul class="toc-topics-list">
                      ${ch.topics.slice(0, 5).map(top => `
                        <li><span class="sec-num">${top.section}</span> ${escapeHtml(top.title)}</li>
                      `).join('')}
                      ${ch.topics.length > 5 ? `<li class="toc-more-pill">+ ${ch.topics.length - 5} more sections</li>` : ''}
                    </ul>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Chapters View (For Rich Engineering / Science Content) -->
        ${chapters.length > 0 ? chapters.map((ch, chIdx) => renderChapterBlock(ch, chIdx)).join('') : ''}

        <!-- Legacy / Flat Sections View (For Standard Notes) -->
        ${chapters.length === 0 && sections.length > 0 ? sections.map((sec, idx) => renderSectionBlock(sec, idx)).join('') : ''}

        <!-- Top-level Comparison Tables -->
        ${comparisonTables.length > 0 ? `
          <section class="notes-comparison-section" id="comparison-tables-section">
            <header class="matrix-header">
              <span class="matrix-badge">📊 High-Yield Comparison Tables</span>
              <h3 class="matrix-title">Direct Distinctions &amp; Analytical Frameworks</h3>
              <p class="matrix-sub">Critical comparative frameworks for competitive exam assertion-reason &amp; differentiation questions</p>
            </header>
            ${comparisonTables.map(tbl => renderTableHtml(tbl)).join('')}
          </section>
        ` : ''}

        <!-- Theorists & Core Contributions Matrix -->
        ${theoristsMatrix.length > 0 ? `
          <section class="notes-theorists-section" id="theorists-matrix-section">
            <header class="matrix-header">
              <span class="matrix-badge">🎓 Thinkers &amp; Pioneers Matrix</span>
              <h3 class="matrix-title">Match-the-Following Master Matrix (${theoristsMatrix.length} Thinkers)</h3>
              <p class="matrix-sub">Essential theorist-concept-contribution mappings frequently tested in competitive exams</p>
            </header>
            <div class="notes-table-responsive-wrapper">
              <table class="notes-data-table theorists-table">
                <thead>
                  <tr>
                    <th style="width: 25%;">Theorist / Thinker</th>
                    <th style="width: 30%;">Core Concept / Theory</th>
                    <th>Key Contribution &amp; Exam Relevance</th>
                  </tr>
                </thead>
                <tbody>
                  ${theoristsMatrix.map(t => `
                    <tr>
                      <td class="cell-strong" style="color: var(--color-accent);">${escapeHtml(t.theorist)}</td>
                      <td class="cell-highlight">${escapeHtml(t.concept)}</td>
                      <td>${escapeHtml(t.keyContribution)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </section>
        ` : ''}

        <!-- Quick Revision Flashcards -->
        ${flashcards.length > 0 ? `
          <section class="notes-flashcards-section" id="quick-flashcards-section">
            <header class="flashcards-header">
              <div class="flashcards-header-row">
                <div>
                  <span class="matrix-badge">⚡ Interactive Flashcards</span>
                  <h3 class="matrix-title">Quick Recall Flashcards (${flashcards.length} Cards)</h3>
                  <p class="matrix-sub">Tap any question card to reveal or hide the official answer</p>
                </div>
                <button type="button" class="btn-toggle-all-cards" id="btn-toggle-all-flashcards">
                  👁️ Reveal All Answers
                </button>
              </div>
            </header>

            <div class="flashcards-grid">
              ${flashcards.map((fc, i) => `
                <div class="flashcard-item" data-index="${i}">
                  <div class="flashcard-q">
                    <span class="fc-badge">Q${i + 1}</span>
                    <span>${fc.q}</span>
                  </div>
                  <button type="button" class="btn-reveal-answer" data-target="fc-ans-${i}">
                    👁️ Reveal Answer
                  </button>
                  <div class="flashcard-a hidden" id="fc-ans-${i}">
                    <span class="fc-ans-label">Correct Answer:</span>
                    <p style="margin: 0;">${fc.a}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}
      </main>
    </div>
  `;

  // Attach event handlers
  container.querySelector('#btn-notes-back')?.addEventListener('click', () => {
    router.navigate('exams', { tab: 'notes' });
  });

  // Font size buttons
  container.querySelectorAll('.font-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const size = btn.getAttribute('data-size');
      state.setFontSize(size);
      container.querySelectorAll('.font-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Flashcards reveal handlers
  container.querySelectorAll('.btn-reveal-answer').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const ansDiv = container.querySelector(`#${targetId}`);
      if (ansDiv) {
        const isHidden = ansDiv.classList.contains('hidden');
        if (isHidden) {
          ansDiv.classList.remove('hidden');
          btn.textContent = '🙈 Hide Answer';
        } else {
          ansDiv.classList.add('hidden');
          btn.textContent = '👁️ Reveal Answer';
        }
      }
    });
  });

  // Toggle all flashcards handler
  let allRevealed = false;
  const toggleAllBtn = container.querySelector('#btn-toggle-all-flashcards');
  toggleAllBtn?.addEventListener('click', () => {
    allRevealed = !allRevealed;
    container.querySelectorAll('.flashcard-a').forEach(ans => {
      if (allRevealed) {
        ans.classList.remove('hidden');
      } else {
        ans.classList.add('hidden');
      }
    });
    container.querySelectorAll('.btn-reveal-answer').forEach(btn => {
      btn.textContent = allRevealed ? '🙈 Hide Answer' : '👁️ Reveal Answer';
    });
    toggleAllBtn.textContent = allRevealed ? '🙈 Hide All Answers' : '👁️ Reveal All Answers';
  });

  // Interactive Student Assignment Answer Toggles
  container.querySelectorAll('.btn-assignment-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const targetEl = container.querySelector(`#${targetId}`);
      if (targetEl) {
        targetEl.classList.toggle('hidden');
        btn.textContent = targetEl.classList.contains('hidden') ? '👁️ Show Answer' : '🙈 Hide Answer';
      }
    });
  });

  // Trigger Math Typesetting for LaTeX formulas ($...$ and $$...$$)
  triggerMathTypeset(container);
}

/**
 * Render a complete Chapter block containing its sections, subsections,
 * equations, diagrams, examples, and assignments.
 */
function renderChapterBlock(ch, chIdx) {
  return `
    <section class="notes-chapter-block" id="chapter-${ch.chapter_number}">
      <header class="chapter-block-header">
        <div class="chapter-header-badge">Chapter ${ch.chapter_number}</div>
        <h2 class="chapter-title">${escapeHtml(ch.title)}</h2>
        <span class="chapter-pages-tag">Pages ${ch.book_pages || ''}</span>
      </header>

      <!-- Sections -->
      ${(ch.sections || []).map(sec => renderSectionContent(sec)).join('')}

      <!-- Student Assignments (if present in chapter) -->
      ${ch.student_assignments ? renderStudentAssignments(ch.student_assignments) : ''}
    </section>
  `;
}

/**
 * Render an individual section with all its rich subcomponents.
 */
function renderSectionContent(sec) {
  return `
    <article class="notes-section-card" id="sec-${sec.section_id}">
      <header class="section-card-header">
        <span class="section-badge">Section ${sec.section_id}</span>
        <h3 class="section-heading">${escapeHtml(sec.title)}</h3>
        ${sec.book_page ? `<span class="section-page-pill">Page ${sec.book_page}</span>` : ''}
      </header>

      <!-- Lead Notes / Paragraphs -->
      ${(sec.notes || []).map(p => `
        <div class="section-lead-p">
          <p>${p}</p>
        </div>
      `).join('')}

      ${(sec.content || sec.summary) ? `
        <div class="section-lead-p">
          <p>${sec.content || sec.summary}</p>
        </div>
      ` : ''}

      <!-- Section Callouts -->
      ${(sec.callouts || []).map(c => renderCallout(c)).join('')}

      <!-- Section Diagrams -->
      ${(sec.diagrams || []).map(d => renderDiagram(d)).join('')}

      <!-- Section Equations -->
      ${(sec.equations || []).map(eq => renderEquation(eq)).join('')}

      <!-- Section Tables -->
      ${(sec.tables || []).map(tbl => renderTableHtml(tbl)).join('')}

      <!-- Section Examples -->
      ${(sec.examples || []).map(ex => renderExample(ex)).join('')}

      <!-- Subsections -->
      ${(sec.subsections || []).map(sub => renderSubsection(sub)).join('')}

      <!-- Key Takeaways -->
      ${sec.keyTakeaways && sec.keyTakeaways.length > 0 ? `
        <div class="key-takeaways-box">
          <div class="takeaways-header">
            <span>⚡ Key Takeaways for GATE / ESE</span>
          </div>
          <ul class="takeaways-list">
            ${sec.keyTakeaways.map(t => `<li>${t}</li>`).join('')}
          </ul>
        </div>
      ` : ''}
    </article>
  `;
}

/**
 * Render a subsection
 */
function renderSubsection(sub) {
  return `
    <div class="notes-subsection-card" id="subsec-${sub.section_id}">
      <header class="subsec-header">
        <span class="subsec-id-badge">${sub.section_id}</span>
        <h4 class="subsec-title">${escapeHtml(sub.title)}</h4>
        ${sub.book_pages || sub.book_page ? `<span class="subsec-page-pill">Page ${sub.book_pages || sub.book_page}</span>` : ''}
      </header>

      <!-- Subsection Notes -->
      ${(sub.notes || []).map(p => `
        <div class="subsec-p"><p>${p}</p></div>
      `).join('')}

      <!-- Callouts -->
      ${(sub.callouts || []).map(c => renderCallout(c)).join('')}

      <!-- Diagrams -->
      ${(sub.diagrams || []).map(d => renderDiagram(d)).join('')}

      <!-- Equations -->
      ${(sub.equations && sub.equations.length > 0) ? `
        <div class="equations-grid">
          ${sub.equations.map(eq => renderEquation(eq)).join('')}
        </div>
      ` : ''}

      <!-- Tables -->
      ${(sub.tables || []).map(tbl => renderTableHtml(tbl)).join('')}

      <!-- Examples -->
      ${(sub.examples || []).map(ex => renderExample(ex)).join('')}
    </div>
  `;
}

/**
 * Render a mathematical equation card
 */
function renderEquation(eq) {
  return `
    <div class="notes-equation-card">
      <div class="eq-card-header">
        <span class="eq-number-pill">Eq. ${eq.number}</span>
        ${eq.description ? `<span class="eq-desc-label">${escapeHtml(eq.description)}</span>` : ''}
      </div>
      <div class="eq-latex-body">
        $$${eq.latex}$$
      </div>
    </div>
  `;
}

/**
 * Render an Alert Callout (NOTE, Remember, etc.)
 */
function renderCallout(c) {
  const typeLower = (c.type || 'note').toLowerCase();
  const icon = typeLower === 'remember' ? '🧠' : typeLower === 'warning' ? '⚠️' : '💡';
  return `
    <div class="notes-callout-card callout-${typeLower}">
      <div class="callout-icon">${icon}</div>
      <div class="callout-content">
        <strong class="callout-type">${escapeHtml(c.type || 'NOTE')}</strong>
        <p class="callout-text">${c.text}</p>
      </div>
    </div>
  `;
}

/**
 * Render an inline SVG diagram with caption
 */
function renderDiagram(diag) {
  return `
    <div class="notes-diagram-card" id="${diag.id || ''}">
      <div class="diagram-svg-wrap">
        ${diag.svg}
      </div>
      <div class="diagram-caption">
        <strong>${escapeHtml(diag.figure_number || 'Figure')}:</strong> ${diag.caption || ''}
      </div>
    </div>
  `;
}

/**
 * Render a step-by-step worked example
 */
function renderExample(ex) {
  return `
    <div class="notes-example-card">
      <div class="example-top-bar">
        <span class="example-badge">Example ${ex.example_number}</span>
        ${ex.book_page || ex.book_pages ? `<span class="example-page">Book Page ${ex.book_pages || ex.book_page}</span>` : ''}
      </div>
      <div class="example-question-box">
        <strong>Question:</strong>
        <p>${ex.question}</p>
      </div>
      ${ex.diagram ? `
        <div class="example-diagram-wrap">
          ${ex.diagram.svg}
        </div>
      ` : ''}
      <div class="example-solution-box">
        <div class="solution-heading">✓ Step-by-Step Solution:</div>
        <ol class="solution-steps-list">
          ${(ex.solution || []).map(step => `<li>${step}</li>`).join('')}
        </ol>
      </div>
    </div>
  `;
}

/**
 * Render Student Assignments (Objective & Subjective)
 */
function renderStudentAssignments(assign) {
  const objQuestions = assign.set_1_objective?.questions || [];
  const subjQuestions = assign.set_2_subjective?.questions || [];

  return `
    <div class="notes-assignments-section" id="student-assignments-section">
      <header class="assignments-header">
        <span class="assignments-badge">✍️ Student Practice Assignments</span>
        <h3 class="assignments-title">Chapter End Practice Sets (Objective &amp; Subjective)</h3>
        <p class="assignments-sub">Standard MADE EASY series assignment problems for IES, GATE &amp; PSU exam preparation</p>
      </header>

      <!-- Set 1: Objective Questions -->
      ${objQuestions.length > 0 ? `
        <div class="assignment-set-card">
          <h4 class="set-title">Set 1: Objective Questions (${objQuestions.length} Questions)</h4>
          <div class="assignment-questions-list">
            ${objQuestions.map((q, qIdx) => `
              <div class="assignment-item-card">
                <div class="assignment-q-row">
                  <span class="assignment-q-num">${q.question_number}</span>
                  <div class="assignment-q-text">${q.question}</div>
                </div>

                ${q.diagram ? `
                  <div class="assignment-diagram-wrap">
                    ${q.diagram.svg}
                  </div>
                ` : ''}

                ${q.match_lists ? `
                  <div class="match-table-wrapper" style="margin: 0.75rem 0;">
                    <table class="match-table">
                      <thead><tr><th>List-I</th><th>List-II</th></tr></thead>
                      <tbody>
                        ${Object.keys(q.match_lists['List-I'] || {}).map(k => `
                          <tr>
                            <td><strong>${k}:</strong> ${q.match_lists['List-I'][k]}</td>
                            <td><strong>${k}:</strong> ${q.match_lists['List-II'][k] || ''}</td>
                          </tr>
                        `).join('')}
                      </tbody>
                    </table>
                  </div>
                ` : ''}

                <div class="assignment-options-grid">
                  ${Object.keys(q.options || {}).map(optKey => `
                    <div class="assignment-option-chip">
                      <strong>(${optKey})</strong> ${q.options[optKey]}
                    </div>
                  `).join('')}
                </div>

                <div class="assignment-action-row">
                  <button type="button" class="btn-assignment-toggle" data-target="assign-ans-obj-${qIdx}">
                    👁️ Show Answer
                  </button>
                  <div class="assignment-ans-drawer hidden" id="assign-ans-obj-${qIdx}">
                    <span class="ans-pill">Answer: <strong>${q.answer}</strong></span>
                    ${q.errata_note ? `<span class="errata-inline">ℹ️ ${escapeHtml(q.errata_note)}</span>` : ''}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <!-- Set 2: Subjective Questions -->
      ${subjQuestions.length > 0 ? `
        <div class="assignment-set-card" style="margin-top: 1.5rem;">
          <h4 class="set-title">Set 2: Subjective Questions (${subjQuestions.length} Questions)</h4>
          <div class="assignment-questions-list">
            ${subjQuestions.map((q, qIdx) => `
              <div class="assignment-item-card">
                <div class="assignment-q-row">
                  <span class="assignment-q-num">${q.question_number}</span>
                  <div class="assignment-q-text">${q.question}</div>
                </div>

                ${q.diagram ? `
                  <div class="assignment-diagram-wrap">
                    ${q.diagram.svg}
                  </div>
                ` : ''}

                <div class="assignment-action-row">
                  <button type="button" class="btn-assignment-toggle" data-target="assign-ans-subj-${qIdx}">
                    👁️ Show Answer
                  </button>
                  <div class="assignment-ans-drawer hidden" id="assign-ans-subj-${qIdx}">
                    <span class="ans-pill">Answer: <strong>${q.answer}</strong></span>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Legacy block renderer for flat UGC NET style sections
 */
function renderSectionBlock(sec, idx) {
  return `
    <article class="notes-section-card" id="${sec.id || `sec-${idx}`}">
      <header class="section-card-header">
        <span class="section-badge">${sec.badge || (sec.sectionNumber ? `Section ${sec.sectionNumber}` : `Part ${idx + 1}`)}</span>
        <h2 class="section-heading">${escapeHtml(sec.title || '')}</h2>
      </header>

      ${(sec.content || sec.summary) ? `
        <div class="section-lead-p">
          <p>${escapeHtml(sec.content || sec.summary)}</p>
        </div>
      ` : ''}

      <!-- Responsive In-Section Tables -->
      ${(sec.tables || []).map(tbl => renderTableHtml(tbl)).join('')}

      <!-- Key Takeaways Highlight Box -->
      ${sec.keyTakeaways && sec.keyTakeaways.length > 0 ? `
        <div class="key-takeaways-box">
          <div class="takeaways-header">
            <span>⚡ Essential Exam Takeaways</span>
          </div>
          <ul class="takeaways-list">
            ${sec.keyTakeaways.map(t => `<li>${escapeHtml(t)}</li>`).join('')}
          </ul>
        </div>
      ` : ''}
    </article>
  `;
}

function renderTableHtml(tbl) {
  if (!tbl) return '';
  const title = tbl.title || tbl.caption || '';
  const headers = tbl.headers || [];
  const rows = tbl.rows || [];

  return `
    <div class="notes-table-block" ${tbl.id ? `id="${tbl.id}"` : ''}>
      ${title ? `<div class="notes-table-caption">📊 ${title}</div>` : ''}
      <div class="notes-table-responsive-wrapper">
        <table class="notes-data-table">
          ${headers.length > 0 ? `
            <thead>
              <tr>
                ${headers.map(h => `<th>${h}</th>`).join('')}
              </tr>
            </thead>
          ` : ''}
          <tbody>
            ${rows.map(row => `
              <tr>
                ${row.map((cell, cIdx) => `
                  <td class="${cIdx === 0 ? 'cell-strong' : ''}">${cell}</td>
                `).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}
