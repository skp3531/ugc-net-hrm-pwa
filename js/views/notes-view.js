/**
 * Pariksha High-Yield Revision Notes & Statutory Cheat Sheets View
 * Features:
 * - Chapter-wise concise summaries
 * - Key Points & Terminology definition grids
 * - Categories & Process Steps timelines
 * - Responsive comparison tables (zero mobile overflow)
 * - Thinkers, Theorists & Core Contributions Matrix
 * - Interactive Quick-Revision Flashcards with reveal/hide
 * - Quick jump section table of contents
 * - Font size toggle (S / M / L) for comfortable reading
 */

import { state } from '../state.js';
import { dataLoader } from '../data-loader.js';

export async function renderNotesView(container, router, params = {}) {
  const filePath = params.file || 'data/ugc-net/hrm-code-55/notes-management-and-its-functions.json';

  container.innerHTML = `
    <div class="view-loading">
      <div class="spinner"></div>
      <p>Loading Revision Notes &amp; Statutory Tables...</p>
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

  const sections = notesData.sections || [];
  const comparisonTables = notesData.comparisonTables || [];
  const theoristsMatrix = notesData.theoristsMatrix || [];
  const flashcards = notesData.quickRevisionFlashcards || [];
  const tags = notesData.tags || [];
  const readTime = notesData.readTime || (notesData.estimatedReadMinutes ? `${notesData.estimatedReadMinutes} min read` : '');

  container.innerHTML = `
    <div class="view-notes animate-fade-in">
      <!-- Sticky Notes Header -->
      <header class="notes-top-bar">
        <button type="button" class="btn-icon" id="btn-notes-back" aria-label="Back">
          <svg viewBox="0 0 24 24" class="icon-back"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <div class="notes-header-info">
          <span class="notes-exam-tag">${notesData.exam || 'UGC NET'} · ${notesData.unit || notesData.subject || 'Code 55'}${readTime ? ` · ⏱️ ${readTime}` : ''}</span>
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
          ${sections.map((sec, idx) => `
            <a href="#${sec.id || `sec-${idx}`}" class="toc-chip">
              ${idx + 1}. ${escapeHtml(sec.title || sec.badge || 'Section')}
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
        <div class="notes-intro-banner">
          <span class="intro-icon">💡</span>
          <div style="flex: 1;">
            <p style="margin: 0;">${notesData.subtitle || ''}</p>
            ${tags.length > 0 ? `
              <div class="notes-tags-row">
                ${tags.map(t => `<span class="notes-tag-chip">#${escapeHtml(t)}</span>`).join('')}
              </div>
            ` : ''}
          </div>
        </div>

        <!-- Section Articles -->
        ${sections.map((sec, idx) => `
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

            <!-- Key Points / Definitions Grid -->
            ${(sec.keyPoints && sec.keyPoints.length > 0) ? `
              <div class="notes-keypoints-grid">
                ${sec.keyPoints.map(kp => {
                  if (typeof kp === 'object' && kp.term) {
                    return `
                      <div class="keypoint-card">
                        <strong class="keypoint-term">${escapeHtml(kp.term)}</strong>
                        <p class="keypoint-def">${escapeHtml(kp.definition || '')}</p>
                      </div>
                    `;
                  } else {
                    return `
                      <div class="keypoint-card">
                        <p class="keypoint-def">${escapeHtml(typeof kp === 'string' ? kp : JSON.stringify(kp))}</p>
                      </div>
                    `;
                  }
                }).join('')}
              </div>
            ` : ''}

            <!-- Categories / Sub-classifications -->
            ${(sec.categories && sec.categories.length > 0) ? `
              <div class="notes-categories-list">
                ${sec.categories.map(cat => `
                  <div class="category-item-card">
                    <h4 class="category-title">${escapeHtml(cat.name || '')}</h4>
                    ${cat.description ? `<p class="category-desc">${escapeHtml(cat.description)}</p>` : ''}
                    ${(cat.examples && cat.examples.length > 0) ? `
                      <div class="category-examples-chips">
                        ${cat.examples.map(ex => `<span class="example-chip">${escapeHtml(ex)}</span>`).join('')}
                      </div>
                    ` : ''}
                  </div>
                `).join('')}
              </div>
            ` : ''}

            <!-- Steps / Process Timeline -->
            ${(sec.steps && sec.steps.length > 0) ? `
              <div class="notes-steps-timeline">
                ${sec.steps.map(s => `
                  <div class="step-card">
                    <div class="step-badge">${s.step || '✓'}</div>
                    <div class="step-content">
                      <h4 class="step-name">${escapeHtml(s.name || `Step ${s.step}`)}</h4>
                      <p class="step-detail">${escapeHtml(s.detail || '')}</p>
                    </div>
                  </div>
                `).join('')}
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
        `).join('')}

        <!-- Top-level Comparison Tables -->
        ${comparisonTables.length > 0 ? `
          <section class="notes-comparison-section" id="comparison-tables-section">
            <header class="matrix-header">
              <span class="matrix-badge">📊 High-Yield Comparison Tables</span>
              <h3 class="matrix-title">Direct Distinctions &amp; Analytical Frameworks</h3>
              <p class="matrix-sub">Critical comparative frameworks for UGC NET assertion-reason &amp; differentiation questions</p>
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
              <p class="matrix-sub">Essential theorist-concept-contribution mappings frequently tested in UGC NET Paper II</p>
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
                    <span>${escapeHtml(fc.q)}</span>
                  </div>
                  <button type="button" class="btn-reveal-answer" data-target="fc-ans-${i}">
                    👁️ Reveal Answer
                  </button>
                  <div class="flashcard-a hidden" id="fc-ans-${i}">
                    <span class="fc-ans-label">Correct Answer:</span>
                    <p style="margin: 0;">${escapeHtml(fc.a)}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}
      </main>
    </div>
  `;

  // Attach handlers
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
}

function renderTableHtml(tbl) {
  if (!tbl) return '';
  const title = tbl.title || tbl.caption || '';
  const headers = tbl.headers || [];
  const rows = tbl.rows || [];

  return `
    <div class="notes-table-block" ${tbl.id ? `id="${tbl.id}"` : ''}>
      ${title ? `<div class="notes-table-caption">📊 ${escapeHtml(title)}</div>` : ''}
      <div class="notes-table-responsive-wrapper">
        <table class="notes-data-table">
          ${headers.length > 0 ? `
            <thead>
              <tr>
                ${headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}
              </tr>
            </thead>
          ` : ''}
          <tbody>
            ${rows.map(row => `
              <tr>
                ${row.map((cell, cIdx) => `
                  <td class="${cIdx === 0 ? 'cell-strong' : ''}">${escapeHtml(cell)}</td>
                `).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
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
