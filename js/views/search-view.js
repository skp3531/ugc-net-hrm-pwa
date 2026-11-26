/**
 * Pariksha Global Search & Filter View
 * Instantly searches all indexed questions by keyword, Act name, Section number, or Theorist.
 */

import { dataLoader } from '../data-loader.js';
import { renderQuestionCard } from '../utils/renderer.js';

export async function renderSearchView(container, router, params = {}) {
  let query = params.query || '';
  let selectedTopic = 'all';
  let selectedType = 'all';

  container.innerHTML = `
    <div class="view-loading">
      <div class="spinner"></div>
      <p>Indexing question database for instant search...</p>
    </div>
  `;

  // Pre-index all available questions from catalog
  await dataLoader.preindexAll();
  const topics = dataLoader.getAllTopics();

  function renderView() {
    const results = query.trim().length > 0 ? dataLoader.search(query, {
      topic: selectedTopic,
      type: selectedType
    }) : [];

    container.innerHTML = `
      <div class="view-search animate-fade-in">
        <!-- Top Search Box Header -->
        <header class="search-top-bar">
          <div class="search-input-wrapper">
            <span class="search-input-icon">🔍</span>
            <input type="search" id="global-search-input" class="search-input" placeholder="Search Act name, Section (e.g. 25F), Theorist (Herzberg)..." value="${escapeHtml(query)}" autofocus />
            ${query ? '<button type="button" class="btn-clear-search" id="btn-clear-search">✕</button>' : ''}
          </div>
        </header>

        <!-- Filter Chips Strip -->
        <section class="search-filters-bar">
          <!-- Topic Filter Dropdown -->
          <select id="filter-topic" class="search-filter-select">
            <option value="all">All Topics (${topics.length})</option>
            ${topics.map(t => `<option value="${t}" ${selectedTopic === t ? 'selected' : ''}>${t}</option>`).join('')}
          </select>

          <!-- Question Format Filter -->
          <select id="filter-type" class="search-filter-select">
            <option value="all" ${selectedType === 'all' ? 'selected' : ''}>All Question Types</option>
            <option value="mcq" ${selectedType === 'mcq' ? 'selected' : ''}>Standard MCQ</option>
            <option value="assertion-reason" ${selectedType === 'assertion-reason' ? 'selected' : ''}>Assertion &amp; Reason</option>
            <option value="match" ${selectedType === 'match' ? 'selected' : ''}>Match List-I &amp; II</option>
            <option value="statements" ${selectedType === 'statements' ? 'selected' : ''}>Multiple Statements</option>
            <option value="comprehension" ${selectedType === 'comprehension' ? 'selected' : ''}>Passage Case Study</option>
          </select>
        </section>

        <!-- Search Results Count Banner -->
        <div class="search-status-bar">
          ${query.trim().length > 0 ? `
            <span class="result-count-label">Found <strong>${results.length}</strong> question(s) matching "<em>${escapeHtml(query)}</em>"</span>
          ` : `
            <span class="search-prompt-label">💡 Type keywords above or try common exam searches:</span>
          `}
        </div>

        <!-- Suggestions chips if query is empty -->
        ${query.trim().length === 0 ? `
          <div class="search-suggestions-box">
            <div class="suggest-chip" data-query="Factories Act">Factories Act 1948</div>
            <div class="suggest-chip" data-query="Section 25F">Section 25F Retrenchment</div>
            <div class="suggest-chip" data-query="Industrial Relations Code">IR Code 2020</div>
            <div class="suggest-chip" data-query="Code on Wages">Code on Wages 2019</div>
            <div class="suggest-chip" data-query="Dunlop">Dunlop IR System</div>
            <div class="suggest-chip" data-query="Herzberg">Herzberg Two-Factor</div>
            <div class="suggest-chip" data-query="Gratuity">Payment of Gratuity</div>
            <div class="suggest-chip" data-query="ILO">ILO Core Conventions</div>
          </div>
        ` : ''}

        <!-- Results List -->
        <main class="search-results-list">
          ${query.trim().length > 0 && results.length === 0 ? `
            <div class="empty-state-card">
              <span class="empty-icon">🔍</span>
              <h3>No matching questions found</h3>
              <p>Try searching for broader keywords like "Wages", "Section", "Council", or "Theorist".</p>
            </div>
          ` : results.map((item, idx) => {
            return `
              <div class="search-item-wrapper">
                <div class="search-paper-source-pill">
                  Source: <strong>${escapeHtml(item.paperTitle)}</strong>
                </div>
                ${renderQuestionCard(item.questionData, idx, {
                  mode: 'study',
                  paperId: item.paperId
                })}
              </div>
            `;
          }).join('')}
        </main>
      </div>
    `;

    attachEventHandlers();
  }

  function attachEventHandlers() {
    const input = container.querySelector('#global-search-input');
    input?.addEventListener('input', (e) => {
      query = e.target.value;
      renderView();
      // Keep focus on input after re-render
      const newInput = container.querySelector('#global-search-input');
      if (newInput) {
        newInput.focus();
        newInput.setSelectionRange(newInput.value.length, newInput.value.length);
      }
    });

    container.querySelector('#btn-clear-search')?.addEventListener('click', () => {
      query = '';
      renderView();
    });

    container.querySelector('#filter-topic')?.addEventListener('change', (e) => {
      selectedTopic = e.target.value;
      renderView();
    });

    container.querySelector('#filter-type')?.addEventListener('change', (e) => {
      selectedType = e.target.value;
      renderView();
    });

    container.querySelectorAll('.suggest-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        query = chip.getAttribute('data-query');
        renderView();
      });
    });
  }

  renderView();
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
