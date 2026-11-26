/**
 * Pariksha Exams Explorer View
 * Navigates hierarchy:
 * Exam -> Subject -> [Notes, MCQ, PYQ, Mock Test]
 */

import { state } from '../state.js';
import { dataLoader } from '../data-loader.js';

export async function renderExamsView(container, router, params = {}) {
  const catalog = await dataLoader.loadCatalog(true);
  const exams = catalog.exams || [];

  let selectedExamId = params.examId || state.settings.activeExam || (exams[0] ? exams[0].id : '');
  let currentExam = exams.find(e => e.id === selectedExamId) || exams[0];

  const subjects = (currentExam && currentExam.subjects) ? currentExam.subjects : [];
  let selectedSubjectId = params.subjectId || state.settings.activeSubject || (subjects[0] ? subjects[0].id : '');
  let currentSubject = subjects.find(s => s.id === selectedSubjectId) || subjects[0];

  // Active category tab: 'pyq' | 'mcq' | 'mock' | 'notes'
  let activeTab = params.tab || 'pyq';

  container.innerHTML = `
    <div class="view-exams animate-fade-in">
      <!-- Exam Selector Bar -->
      <section class="exam-selector-strip">
        <label class="field-label">Target Examination:</label>
        <div class="exam-pills-row">
          ${exams.map(e => `
            <button type="button" class="exam-select-pill ${e.id === currentExam.id ? 'active' : ''}" data-exam-id="${e.id}">
              <span class="pill-icon">${e.icon || '🎓'}</span>
              <span>${e.name}</span>
            </button>
          `).join('')}
        </div>
      </section>

      <!-- Subject Switcher Card -->
      <section class="subject-picker-card">
        <div class="subject-card-inner">
          <div class="subject-icon-box">📋</div>
          <div class="subject-info-box">
            <span class="subject-code-tag">${currentSubject ? currentSubject.code : 'Code 55'} · ${currentSubject ? currentSubject.paper : 'Paper II'}</span>
            <h2 class="subject-title">${currentSubject ? currentSubject.name : 'HRM & Labour Welfare'}</h2>
            <p class="subject-summary">${currentSubject ? currentSubject.description : ''}</p>
          </div>
        </div>

        ${subjects.length > 1 ? `
          <div class="subject-dropdown-row">
            <label for="select-subject">Switch Subject:</label>
            <select id="select-subject" class="styled-select">
              ${subjects.map(s => `
                <option value="${s.id}" ${s.id === currentSubject.id ? 'selected' : ''}>${s.name} (${s.code})</option>
              `).join('')}
            </select>
          </div>
        ` : ''}
      </section>

      <!-- Content Categories Tabs (PYQ, MCQ, Mock Test, Notes) -->
      <section class="content-tabs-container">
        <div class="category-tabs-bar" role="tablist">
          <button type="button" class="cat-tab-btn ${activeTab === 'pyq' ? 'active' : ''}" data-tab="pyq" role="tab">
            <span class="tab-icon">📑</span>
            <span class="tab-text">PYQs</span>
            <span class="tab-badge">${(currentSubject?.categories?.pyq || []).length}</span>
          </button>
          <button type="button" class="cat-tab-btn ${activeTab === 'mcq' ? 'active' : ''}" data-tab="mcq" role="tab">
            <span class="tab-icon">📝</span>
            <span class="tab-text">Topic MCQs</span>
            <span class="tab-badge">${(currentSubject?.categories?.mcq || []).length}</span>
          </button>
          <button type="button" class="cat-tab-btn ${activeTab === 'mock' ? 'active' : ''}" data-tab="mock" role="tab">
            <span class="tab-icon">⏱️</span>
            <span class="tab-text">Mock Tests</span>
            <span class="tab-badge">${(currentSubject?.categories?.mock || []).length}</span>
          </button>
          <button type="button" class="cat-tab-btn ${activeTab === 'notes' ? 'active' : ''}" data-tab="notes" role="tab">
            <span class="tab-icon">📖</span>
            <span class="tab-text">Notes</span>
            <span class="tab-badge">${(currentSubject?.categories?.notes || []).length}</span>
          </button>
        </div>

        <!-- Category Content Cards List -->
        <div class="category-content-pane" id="category-content-pane">
          ${renderCategoryCards(currentSubject, activeTab)}
        </div>
      </section>
    </div>
  `;

  // Attach event handlers
  // 1. Exam switch pills
  container.querySelectorAll('.exam-select-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const eId = pill.getAttribute('data-exam-id');
      state.setActiveSubject(eId, currentSubject?.id);
      renderExamsView(container, router, { examId: eId, tab: activeTab });
    });
  });

  // 2. Subject dropdown
  const subSelect = container.querySelector('#select-subject');
  subSelect?.addEventListener('change', (e) => {
    const sId = e.target.value;
    state.setActiveSubject(currentExam.id, sId);
    renderExamsView(container, router, { examId: currentExam.id, subjectId: sId, tab: activeTab });
  });

  // 3. Category tabs
  container.querySelectorAll('.cat-tab-btn').forEach(tabBtn => {
    tabBtn.addEventListener('click', () => {
      const tab = tabBtn.getAttribute('data-tab');
      container.querySelectorAll('.cat-tab-btn').forEach(b => b.classList.remove('active'));
      tabBtn.classList.add('active');
      const pane = container.querySelector('#category-content-pane');
      if (pane) {
        pane.innerHTML = renderCategoryCards(currentSubject, tab);
        attachCardListeners(pane, router, tab);
      }
    });
  });

  const pane = container.querySelector('#category-content-pane');
  if (pane) {
    attachCardListeners(pane, router, activeTab);
  }
}

function renderCategoryCards(subject, category) {
  if (!subject || !subject.categories || !subject.categories[category]) {
    return `
      <div class="empty-state-card">
        <span class="empty-icon">📂</span>
        <h3>No content added yet</h3>
        <p>Drop a formatted JSON into <code>/data/</code> to make it appear here instantly!</p>
      </div>
    `;
  }

  const items = subject.categories[category];
  if (items.length === 0) {
    return `
      <div class="empty-state-card">
        <span class="empty-icon">📭</span>
        <h3>No ${category.toUpperCase()} items available yet</h3>
        <p>Drop a formatted JSON into <code>/data/</code> to index it.</p>
      </div>
    `;
  }

  return items.map((item, idx) => {
    const isPyqOrMcq = (category === 'pyq' || category === 'mcq');
    return `
      <div class="content-item-card" data-file="${item.file}" data-id="${item.id}" data-category="${category}">
        <div class="item-card-left">
          <div class="item-index-badge">${idx + 1}</div>
          <div class="item-meta">
            <div class="item-category-tag">${category.toUpperCase()} • UGC NET CODE 55</div>
            <h3 class="item-title">${item.title}</h3>
            <p class="item-subtitle">${item.subtitle || ''}</p>
            <div class="item-pills-row">
              ${item.totalQuestions ? `<span class="item-pill">📝 ${item.totalQuestions} Questions</span>` : ''}
              ${item.durationMinutes ? `<span class="item-pill">⏱️ ${item.durationMinutes} Mins</span>` : ''}
              ${item.readTime ? `<span class="item-pill">⌛ ${item.readTime}</span>` : ''}
              <span class="item-pill marks">+${item.marksPerQuestion || 2} / -${item.negativeMarks || 0}</span>
              ${category === 'pyq' ? '<span class="item-pill badge-verified">✓ 100% Official Solved</span>' : ''}
            </div>
          </div>
        </div>

        <div class="item-card-action">
          ${isPyqOrMcq ? `
            <div class="action-buttons-group">
              <button type="button" class="btn-action-primary btn-study-direct" data-file="${item.file}" data-title="${item.title}">
                📖 Solved (Direct Answers)
              </button>
              <button type="button" class="btn-action-secondary btn-practice-interactive" data-file="${item.file}" data-title="${item.title}">
                🎯 Practice Test
              </button>
            </div>
          ` : category === 'mock' ? `
            <button type="button" class="btn-action-cbt btn-launch-mock" data-file="${item.file}" data-title="${item.title}">
              ⏱️ Launch NTA CBT Mock →
            </button>
          ` : `
            <button type="button" class="btn-action-primary btn-read-notes" data-file="${item.file}" data-title="${item.title}">
              📖 Read Revision Notes →
            </button>
          `}
        </div>
      </div>
    `;
  }).join('');
}

function attachCardListeners(pane, router, category) {
  // Study Direct (All Answers revealed)
  pane.querySelectorAll('.btn-study-direct').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const file = btn.getAttribute('data-file');
      const title = btn.getAttribute('data-title') || '';
      router.navigate('reader', { file, title, mode: 'study' });
    });
  });

  // Practice Interactive
  pane.querySelectorAll('.btn-practice-interactive').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const file = btn.getAttribute('data-file');
      const title = btn.getAttribute('data-title') || '';
      router.navigate('reader', { file, title, mode: 'practice' });
    });
  });

  // Launch Mock CBT
  pane.querySelectorAll('.btn-launch-mock').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const file = btn.getAttribute('data-file');
      const title = btn.getAttribute('data-title') || '';
      router.navigate('mock', { file, title });
    });
  });

  // Read Notes
  pane.querySelectorAll('.btn-read-notes').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const file = btn.getAttribute('data-file');
      const title = btn.getAttribute('data-title') || '';
      router.navigate('notes', { file, title });
    });
  });

  // Entire card click fallback
  pane.querySelectorAll('.content-item-card').forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't duplicate if a button was clicked
      if (e.target.closest('button')) return;
      const file = card.getAttribute('data-file');
      const title = card.querySelector('.item-title')?.textContent || '';
      
      if (category === 'mock') {
        router.navigate('mock', { file, title });
      } else if (category === 'notes') {
        router.navigate('notes', { file, title });
      } else {
        // Default to study mode (direct answers revealed)
        router.navigate('reader', { file, title, mode: 'study' });
      }
    });
  });
}
