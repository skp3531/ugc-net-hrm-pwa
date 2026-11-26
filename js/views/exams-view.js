/**
 * Pariksha Exams Explorer View
 * Navigates hierarchy:
 * Exam -> Subject -> [Learning Path, Notes, MCQ, PYQ, Mock Test]
 * Upgraded with Phase 7: Recommended 4-Step Learning Path System with progress tracking
 */

import { state } from '../state.js';
import { dataLoader } from '../data-loader.js';
import { escapeHtml } from '../utils/helpers.js';
import { renderProgressBar } from '../utils/charts.js';

export async function renderExamsView(container, router, params = {}) {
  const catalog = await dataLoader.loadCatalog(true);
  const exams = catalog.exams || [];

  let selectedExamId = params.examId || state.settings.activeExam || (exams[0] ? exams[0].id : '');
  let currentExam = exams.find(e => e.id === selectedExamId) || exams[0];

  const subjects = (currentExam && currentExam.subjects) ? currentExam.subjects : [];
  let selectedSubjectId = params.subjectId || state.settings.activeSubject || (subjects[0] ? subjects[0].id : '');
  let currentSubject = subjects.find(s => s.id === selectedSubjectId) || subjects[0];

  // Active category tab: 'path' | 'pyq' | 'mcq' | 'mock' | 'notes'
  let activeTab = params.tab || 'path';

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

      <!-- Content Categories Tabs (Learning Flow, PYQ, MCQ, Mock Test, Notes) -->
      <section class="content-tabs-container">
        <div class="category-tabs-bar" role="tablist">
          <button type="button" class="cat-tab-btn ${activeTab === 'path' ? 'active' : ''}" data-tab="path" role="tab">
            <span class="tab-icon">🗺️</span>
            <span class="tab-text">Learning Flow</span>
            <span class="tab-badge badge-accent">4 Steps</span>
          </button>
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
          ${activeTab === 'path' ? renderLearningPath(currentSubject) : renderCategoryCards(currentSubject, activeTab)}
        </div>
      </section>
    </div>
  `;

  // Attach event handlers
  // 1. Exam switch pills
  container.querySelectorAll('.exam-select-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const eId = pill.getAttribute('data-exam-id');
      const targetExam = exams.find(e => e.id === eId);
      const targetSub = targetExam?.subjects?.[0]?.id || '';
      state.setActiveSubject(eId, targetSub);
      renderExamsView(container, router, { examId: eId, subjectId: targetSub, tab: activeTab });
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
        if (tab === 'path') {
          pane.innerHTML = renderLearningPath(currentSubject);
          attachPathListeners(pane, router, currentSubject);
        } else {
          pane.innerHTML = renderCategoryCards(currentSubject, tab);
          attachCardListeners(pane, router, tab);
        }
      }
    });
  });

  const pane = container.querySelector('#category-content-pane');
  if (pane) {
    if (activeTab === 'path') {
      attachPathListeners(pane, router, currentSubject);
    } else {
      attachCardListeners(pane, router, activeTab);
    }
  }
}

function renderLearningPath(subject) {
  const topics = [
    { id: 'management-functions', name: 'Principles & Functions of Management', notesFile: 'data/ugc-net/hrm-code-55/notes-management-and-its-functions.json' },
    { id: 'human-resource-mgmt', name: 'Human Resource Management & Talent Acquisition', notesFile: 'data/ugc-net/hrm-code-55/notes-management-and-its-functions.json' },
    { id: 'human-resource-dev', name: 'Human Resource Development (HRD) & OD', notesFile: 'data/ugc-net/hrm-code-55/notes-management-and-its-functions.json' },
    { id: 'org-behaviour', name: 'Organizational Behaviour, Motivation & Leadership', notesFile: 'data/ugc-net/hrm-code-55/notes-management-and-its-functions.json' },
    { id: 'industrial-relations', name: 'Industrial Relations & Trade Unions Act 1926', notesFile: 'data/ugc-net/hrm-code-55/notes-management-and-its-functions.json' },
    { id: 'labour-legislation', name: 'Labour Legislation & 4 New Labour Codes 2019-20', notesFile: 'data/ugc-net/hrm-code-55/notes-management-and-its-functions.json' }
  ];

  return `
    <div class="learning-path-container">
      <div class="path-intro-box">
        <div class="path-intro-header">
          <span class="path-star-icon">⭐</span>
          <div>
            <h3 class="path-intro-title">Recommended Study Flow</h3>
            <p class="path-intro-sub">Master every unit through our scientifically structured 4-step sequence</p>
          </div>
        </div>
        <div class="path-steps-legend">
          <span class="step-pill">1. Read Notes</span>
          <span class="step-arrow">→</span>
          <span class="step-pill">2. Topic MCQ</span>
          <span class="step-arrow">→</span>
          <span class="step-pill">3. PYQ</span>
          <span class="step-arrow">→</span>
          <span class="step-pill">4. Mock CBT</span>
        </div>
      </div>

      <div class="topics-path-list">
        ${topics.map((t, idx) => {
          const prog = state.getTopicLearningProgress(t.id);
          return `
            <div class="topic-path-card" id="path-topic-${t.id}">
              <div class="topic-path-header">
                <div class="tph-left">
                  <span class="unit-num-badge">Unit ${idx + 1}</span>
                  <h4 class="topic-path-name">${escapeHtml(t.name)}</h4>
                </div>
                <div class="tph-right">
                  <span class="prog-pct-pill ${prog.percentage === 100 ? 'done' : ''}">${prog.percentage}% Complete</span>
                </div>
              </div>

              <div class="topic-path-bar">
                ${renderProgressBar(prog.percentage, { color: prog.percentage === 100 ? '#10b981' : '#6366f1', height: 6 })}
              </div>

              <!-- 4 Interactive Steps -->
              <div class="path-steps-grid">
                <div class="path-step-item ${prog.notes ? 'step-completed' : ''}" data-step="notes" data-topic="${t.id}" data-file="${t.notesFile}">
                  <span class="step-num-icon">${prog.notes ? '✓' : '1'}</span>
                  <div class="step-content">
                    <span class="step-action-label">Step 1</span>
                    <span class="step-title">Read Notes</span>
                  </div>
                </div>

                <div class="path-step-item ${prog.mcq ? 'step-completed' : ''}" data-step="mcq" data-topic="${t.id}">
                  <span class="step-num-icon">${prog.mcq ? '✓' : '2'}</span>
                  <div class="step-content">
                    <span class="step-action-label">Step 2</span>
                    <span class="step-title">Topic MCQ</span>
                  </div>
                </div>

                <div class="path-step-item ${prog.pyq ? 'step-completed' : ''}" data-step="pyq" data-topic="${t.id}">
                  <span class="step-num-icon">${prog.pyq ? '✓' : '3'}</span>
                  <div class="step-content">
                    <span class="step-action-label">Step 3</span>
                    <span class="step-title">Solve PYQ</span>
                  </div>
                </div>

                <div class="path-step-item ${prog.mock ? 'step-completed' : ''}" data-step="mock" data-topic="${t.id}">
                  <span class="step-num-icon">${prog.mock ? '✓' : '4'}</span>
                  <div class="step-content">
                    <span class="step-action-label">Step 4</span>
                    <span class="step-title">CBT Mock</span>
                  </div>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function attachPathListeners(pane, router, subject) {
  pane.querySelectorAll('.path-step-item').forEach(stepBtn => {
    stepBtn.addEventListener('click', () => {
      const step = stepBtn.getAttribute('data-step');
      const topicId = stepBtn.getAttribute('data-topic');
      const notesFile = stepBtn.getAttribute('data-file');

      // Toggle step completion status
      const currentProg = state.getTopicLearningProgress(topicId);
      const isDone = !currentProg[step];
      state.updateLearningPath(topicId, step, isDone);

      // Launch corresponding resource
      if (step === 'notes' && notesFile) {
        router.navigate('notes', { file: notesFile });
      } else if (step === 'mcq') {
        const firstMcq = subject?.categories?.mcq?.[0];
        if (firstMcq) router.navigate('reader', { file: firstMcq.file, title: firstMcq.title, mode: 'practice' });
      } else if (step === 'pyq') {
        const firstPyq = subject?.categories?.pyq?.[0];
        if (firstPyq) router.navigate('reader', { file: firstPyq.file, title: firstPyq.title, mode: 'study' });
      } else if (step === 'mock') {
        const firstMock = subject?.categories?.mock?.[0];
        if (firstMock) router.navigate('mock', { file: firstMock.file, title: firstMock.title });
      }
    });
  });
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
        router.navigate('reader', { file, title, mode: 'study' });
      }
    });
  });
}
