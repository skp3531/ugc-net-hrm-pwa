/**
 * Pariksha High-Yield Revision Notes & Statutory Cheat Sheets View
 * Features:
 * - Chapter-wise concise summaries
 * - Responsive comparison tables (zero mobile overflow)
 * - Key takeaways cards
 * - Quick jump section table of contents
 * - Font size toggle (S / M / L) for comfortable mobile reading
 */

import { state } from '../state.js';
import { dataLoader } from '../data-loader.js';

export async function renderNotesView(container, router, params = {}) {
  const filePath = params.file || 'data/ugc-net/hrm-code-55/notes-labour-codes.json';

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
    container.querySelector('#btn-notes-fail-back')?.addEventListener('click', () => router.navigate('exams'));
    return;
  }

  const sections = notesData.sections || [];

  container.innerHTML = `
    <div class="view-notes animate-fade-in">
      <!-- Sticky Notes Header -->
      <header class="notes-top-bar">
        <button type="button" class="btn-icon" id="btn-notes-back" aria-label="Back">
          <svg viewBox="0 0 24 24" class="icon-back"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <div class="notes-header-info">
          <span class="notes-exam-tag">${notesData.exam || 'UGC NET'} · ${notesData.subject || 'Code 55'}</span>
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
            <a href="#${sec.id}" class="toc-chip">
              ${idx + 1}. ${sec.badge || 'Section'}
            </a>
          `).join('')}
        </div>
      </section>

      <!-- Article Body -->
      <main class="notes-content-body">
        <div class="notes-intro-banner">
          <span class="intro-icon">💡</span>
          <p>${notesData.subtitle}</p>
        </div>

        ${sections.map((sec, idx) => `
          <article class="notes-section-card" id="${sec.id}">
            <header class="section-card-header">
              <span class="section-badge">${sec.badge || `Part ${idx + 1}`}</span>
              <h2 class="section-heading">${sec.title}</h2>
            </header>

            <div class="section-lead-p">
              <p>${escapeHtml(sec.content || '')}</p>
            </div>

            <!-- Responsive Comparison Tables -->
            ${(sec.tables || []).map(tbl => `
              <div class="notes-table-block">
                ${tbl.caption ? `<div class="notes-table-caption">📊 ${escapeHtml(tbl.caption)}</div>` : ''}
                <div class="notes-table-responsive-wrapper">
                  <table class="notes-data-table">
                    <thead>
                      <tr>
                        ${(tbl.headers || []).map(h => `<th>${escapeHtml(h)}</th>`).join('')}
                      </tr>
                    </thead>
                    <tbody>
                      ${(tbl.rows || []).map(row => `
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
            `).join('')}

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
