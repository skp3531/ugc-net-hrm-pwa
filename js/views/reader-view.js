/**
 * Pariksha PYQ & MCQ Reader View (Paginated 10 Questions Per Page)
 * Features:
 * - 10 questions/page with quick-jump page pills and Prev/Next buttons
 * - Dual Mode: Study Mode (answers & explanations revealed) vs Practice Mode (interactive green/red feedback)
 * - Subject & Topic Tag Filtering: Filter paper dynamically by Subject (Electrical Machines, Power Systems, Circuits, etc.) or Question Type (MCQ, MSQ, NAT)
 * - Multi-Select (MSQ) & Numerical Answer (NAT) interactive support
 * - Circuit & Scientific Diagrams rendering
 * - LaTeX typesetting with MathJax 3
 * - Live page score pill in Practice mode
 * - Personal note editor modal & bookmark toggle
 * - Instant mistake notebook collection
 */

import { state } from '../state.js';
import { dataLoader } from '../data-loader.js';
import { renderQuestionCard, triggerMathTypeset, checkNatCorrectness } from '../utils/renderer.js';
import { escapeHtml } from '../utils/helpers.js';

const QUESTIONS_PER_PAGE = 10;

export async function renderReaderView(container, router, params = {}) {
  const filePath = params.file || 'data/gate/ee/pyq-gate-2026-ee.json';
  
  container.innerHTML = `
    <div class="view-loading">
      <div class="spinner"></div>
      <p>Loading questions, diagrams &amp; solutions...</p>
    </div>
  `;

  let paperData;
  if (params.questions && Array.isArray(params.questions)) {
    paperData = {
      paperId: params.paperId || 'revision-session',
      title: params.title || 'Revision Session',
      subtitle: params.subtitle || 'Targeted Practice · Mistake Mastery',
      questions: params.questions
    };
  } else {
    try {
      paperData = await dataLoader.loadPaper(filePath);
    } catch (err) {
      container.innerHTML = `
        <div class="empty-state-card">
          <span class="empty-icon">⚠️</span>
          <h3>Could not load paper</h3>
          <p>${err.message}</p>
          <button type="button" class="btn-primary" id="btn-reader-back">← Go Back</button>
        </div>
      `;
      container.querySelector('#btn-reader-back')?.addEventListener('click', () => router.navigate('exams'));
      return;
    }
  }

  const rawQuestions = paperData.questions || [];
  
  // Collect unique subjects and types for filtering
  const allSubjects = Array.from(new Set(rawQuestions.map(q => q.subject).filter(Boolean))).sort();
  const allTypes = Array.from(new Set(rawQuestions.map(q => (q.type || 'mcq').toUpperCase()))).sort();

  let selectedSubjectFilter = params.filterSubject || '';
  let selectedTypeFilter = params.filterType || '';
  let selectedTagFilter = params.filterTag || '';

  // Retrieve saved progress or default
  const savedProg = state.getPaperProgress(paperData.paperId || filePath);
  let currentPage = params.page || savedProg.lastPage || 1;
  let mode = params.mode || savedProg.mode || 'study'; // 'study' | 'practice'
  const userAnswers = savedProg.answers || {}; // { [qid]: 'A' | ['A','B'] | '12.5' }
  const explanationsOpen = {}; // { [qid]: true/false }

  function getFilteredQuestions() {
    return rawQuestions.filter(q => {
      if (selectedSubjectFilter && q.subject !== selectedSubjectFilter) return false;
      if (selectedTypeFilter && (q.type || 'mcq').toUpperCase() !== selectedTypeFilter) return false;
      if (selectedTagFilter && (!q.tags || !q.tags.includes(selectedTagFilter))) return false;
      return true;
    });
  }

  function renderView() {
    const questions = getFilteredQuestions();
    const totalQuestions = questions.length;
    const totalPages = Math.max(1, Math.ceil(totalQuestions / QUESTIONS_PER_PAGE));
    if (currentPage > totalPages) currentPage = 1;

    const startIndex = (currentPage - 1) * QUESTIONS_PER_PAGE;
    const endIndex = Math.min(startIndex + QUESTIONS_PER_PAGE, totalQuestions);
    const pageQuestions = questions.slice(startIndex, endIndex);

    // Calculate Page Score for Practice Mode
    let pageCorrect = 0;
    let pageWrong = 0;
    let pageAnswered = 0;

    pageQuestions.forEach(q => {
      const ans = userAnswers[q.id];
      if (ans !== undefined && ans !== null && String(ans).length > 0) {
        pageAnswered++;
        const qType = (q.type || '').toLowerCase();
        let isCorrect = false;
        if (qType === 'nat') {
          isCorrect = checkNatCorrectness(ans, q);
        } else if (qType === 'msq') {
          const uKeys = Array.isArray(ans) ? ans.slice().sort().join(',') : String(ans).split(',').map(s=>s.trim()).sort().join(',');
          const aKeys = Array.isArray(q.answer) ? q.answer.slice().sort().join(',') : String(q.answer).trim();
          isCorrect = (uKeys === aKeys);
        } else {
          isCorrect = (ans === q.answer);
        }

        if (isCorrect) pageCorrect++;
        else pageWrong++;
      }
    });

    const pageScore = (pageCorrect * (paperData.defaultMarks || 1)) - (pageWrong * (paperData.negativeMarks || 0));

    container.innerHTML = `
      <div class="view-reader animate-fade-in">
        <!-- Top Sticky Header -->
        <header class="reader-top-bar">
          <div class="reader-nav-left">
            <button type="button" class="btn-icon" id="btn-reader-back" aria-label="Back">
              <svg viewBox="0 0 24 24" class="icon-back"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
            </button>
            <div class="reader-title-box">
              <h1 class="reader-paper-title">${escapeHtml(paperData.title)}</h1>
              <span class="reader-paper-sub">${totalQuestions} Questions ${selectedSubjectFilter ? `(Filtered: ${escapeHtml(selectedSubjectFilter)})` : ''} · Page ${currentPage} of ${totalPages}</span>
            </div>
          </div>

          <!-- Dual Mode Toggle (Study vs Practice) -->
          <div class="mode-toggle-switch">
            <button type="button" class="mode-btn ${mode === 'study' ? 'active' : ''}" data-mode="study" title="Directly show correct answers, derivations, and solutions">
              📖 Study Mode
            </button>
            <button type="button" class="mode-btn ${mode === 'practice' ? 'active' : ''}" data-mode="practice" title="Interactive self-test with score calculation">
              🎯 Practice Mode
            </button>
          </div>
        </header>

        <!-- Dynamic Subject & Type Filter Toolbar -->
        <section class="reader-filters-bar">
          <div class="filter-controls-group">
            <div class="filter-select-wrap">
              <label for="filter-subject" class="filter-label">Subject:</label>
              <select id="filter-subject" class="filter-dropdown">
                <option value="">All Subjects (${rawQuestions.length})</option>
                ${allSubjects.map(sub => {
                  const count = rawQuestions.filter(q => q.subject === sub).length;
                  return `<option value="${escapeHtml(sub)}" ${selectedSubjectFilter === sub ? 'selected' : ''}>${escapeHtml(sub)} (${count})</option>`;
                }).join('')}
              </select>
            </div>

            <div class="filter-select-wrap">
              <label for="filter-type" class="filter-label">Type:</label>
              <select id="filter-type" class="filter-dropdown">
                <option value="">All Types (MCQ, MSQ, NAT)</option>
                ${allTypes.map(t => {
                  const count = rawQuestions.filter(q => (q.type || 'mcq').toUpperCase() === t).length;
                  return `<option value="${t}" ${selectedTypeFilter === t ? 'selected' : ''}>${t} (${count})</option>`;
                }).join('')}
              </select>
            </div>

            ${selectedTagFilter ? `
              <div class="active-tag-chip">
                <span>#${escapeHtml(selectedTagFilter)}</span>
                <button type="button" class="btn-clear-tag" id="btn-clear-tag" title="Clear tag filter">✕</button>
              </div>
            ` : ''}
          </div>
        </section>

        <!-- Horizontal Quick-Jump Page Pills -->
        <section class="reader-pagination-strip">
          <div class="page-pills-scroll">
            ${Array.from({ length: totalPages }, (_, i) => {
              const pNum = i + 1;
              const pStart = (i * QUESTIONS_PER_PAGE) + 1;
              const pEnd = Math.min((i + 1) * QUESTIONS_PER_PAGE, totalQuestions);
              return `
                <button type="button" class="page-pill ${pNum === currentPage ? 'active' : ''}" data-page="${pNum}">
                  P${pNum} <span class="range">(${pStart}–${pEnd})</span>
                </button>
              `;
            }).join('')}
          </div>
        </section>

        <!-- Live Score Banner in Practice Mode / Study Mode Header Banner -->
        ${mode === 'practice' ? `
          <div class="reader-score-banner">
            <div class="score-pill-left">
              <span class="score-pill-label">Page ${currentPage} Score:</span>
              <strong class="score-pill-value">${pageScore.toFixed(2)} Marks</strong>
            </div>
            <div class="score-pill-right">
              <span class="score-chip green">✓ ${pageCorrect} Correct</span>
              <span class="score-chip red">✕ ${pageWrong} Wrong</span>
              <span class="score-chip grey">⏳ ${pageQuestions.length - pageAnswered} Left</span>
            </div>
          </div>
        ` : `
          <div class="reader-study-hint">
            <div class="study-hint-badge">✓ DIRECT ANSWER &amp; SOLUTION MODE</div>
            <div class="study-hint-text">Correct options and derivations are displayed directly below. Switch to <strong>Practice Mode</strong> to test your problem solving with instant feedback.</div>
          </div>
        `}

        <!-- Questions List for Current Page (10 per page) -->
        <main class="reader-questions-container" id="reader-questions-container">
          ${totalQuestions === 0 ? `
            <div class="empty-state-card">
              <span class="empty-icon">🔍</span>
              <h3>No questions match filter</h3>
              <p>No questions found for the chosen subject or type filter.</p>
              <button type="button" class="btn-secondary" id="btn-reset-filters">Reset Filters</button>
            </div>
          ` : pageQuestions.map((q, idx) => {
            const actualIndex = startIndex + idx;
            const uAns = userAnswers[q.id] || null;
            const isExpOpen = (mode === 'study')
              ? (explanationsOpen[q.id] !== false)
              : (explanationsOpen[q.id] === true);

            return renderQuestionCard(q, actualIndex, {
              mode,
              userAnswer: uAns,
              showExplanation: isExpOpen,
              paperId: paperData.paperId || filePath,
              totalQuestions
            });
          }).join('')}
        </main>

        <!-- Bottom Prev / Next Navigation Bar -->
        ${totalPages > 1 ? `
          <footer class="reader-bottom-nav">
            <button type="button" class="btn-prev-page ${currentPage === 1 ? 'disabled' : ''}" id="btn-prev-page" ${currentPage === 1 ? 'disabled' : ''}>
              ← Previous Page
            </button>
            <span class="page-indicator">Q ${startIndex + 1}–${endIndex} of ${totalQuestions}</span>
            <button type="button" class="btn-next-page ${currentPage === totalPages ? 'disabled' : ''}" id="btn-next-page" ${currentPage === totalPages ? 'disabled' : ''}>
              Next Page →
            </button>
          </footer>
        ` : ''}

        <!-- Personal Note Modal (Hidden by default) -->
        <div class="note-modal-overlay hidden" id="note-modal-overlay">
          <div class="note-modal-card animate-scale-up">
            <div class="note-modal-header">
              <h3 class="modal-title">Personal Technical Note / Formula Hook</h3>
              <button type="button" class="btn-close-modal" id="btn-close-note-modal">✕</button>
            </div>
            <div class="note-modal-body">
              <p class="modal-sub">Add a 1-line key formula, trap reminder, or derivation trick for this question:</p>
              <textarea id="note-modal-input" class="note-textarea" rows="3" placeholder="e.g. In an autotransformer, copper saving = (1 - 1/a) * 100%..."></textarea>
            </div>
            <div class="note-modal-footer">
              <button type="button" class="btn-secondary" id="btn-cancel-note">Cancel</button>
              <button type="button" class="btn-primary" id="btn-save-note">Save Note</button>
            </div>
          </div>
        </div>
      </div>
    `;

    attachEventHandlers();
    triggerMathTypeset(container);
  }

  function attachEventHandlers() {
    // 1. Back Button
    container.querySelector('#btn-reader-back')?.addEventListener('click', () => {
      router.navigate('exams');
    });

    // 2. Mode Toggle (Study vs Practice)
    container.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-mode');
        state.savePaperProgress(paperData.paperId || filePath, {
          mode,
          lastPage: currentPage,
          answers: userAnswers
        });
        renderView();
      });
    });

    // 3. Subject and Type Filters
    container.querySelector('#filter-subject')?.addEventListener('change', (e) => {
      selectedSubjectFilter = e.target.value;
      currentPage = 1;
      renderView();
    });

    container.querySelector('#filter-type')?.addEventListener('change', (e) => {
      selectedTypeFilter = e.target.value;
      currentPage = 1;
      renderView();
    });

    container.querySelector('#btn-clear-tag')?.addEventListener('click', () => {
      selectedTagFilter = '';
      currentPage = 1;
      renderView();
    });

    container.querySelector('#btn-reset-filters')?.addEventListener('click', () => {
      selectedSubjectFilter = '';
      selectedTypeFilter = '';
      selectedTagFilter = '';
      currentPage = 1;
      renderView();
    });

    // Clicking a Tag pill anywhere filters by that tag
    container.querySelectorAll('.q-tag-pill').forEach(pill => {
      pill.addEventListener('click', (e) => {
        const tag = pill.getAttribute('data-tag');
        if (tag) {
          selectedTagFilter = tag;
          currentPage = 1;
          renderView();
        }
      });
    });

    // 4. Quick-jump Page Pills
    container.querySelectorAll('.page-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        currentPage = parseInt(pill.getAttribute('data-page'), 10);
        state.savePaperProgress(paperData.paperId || filePath, {
          lastPage: currentPage,
          answers: userAnswers
        });
        renderView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // 5. Prev / Next Buttons
    container.querySelector('#btn-prev-page')?.addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage--;
        state.savePaperProgress(paperData.paperId || filePath, {
          lastPage: currentPage,
          answers: userAnswers
        });
        renderView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    container.querySelector('#btn-next-page')?.addEventListener('click', () => {
      const filtered = getFilteredQuestions();
      const totalPages = Math.ceil(filtered.length / QUESTIONS_PER_PAGE);
      if (currentPage < totalPages) {
        currentPage++;
        state.savePaperProgress(paperData.paperId || filePath, {
          lastPage: currentPage,
          answers: userAnswers
        });
        renderView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    // 6. Option Selection in Practice Mode (MCQ & MSQ)
    if (mode === 'practice') {
      container.querySelectorAll('.option-row').forEach(row => {
        row.addEventListener('click', () => {
          const qId = row.getAttribute('data-qid');
          const key = row.getAttribute('data-key');
          const question = rawQuestions.find(q => q.id === qId);
          if (!question) return;

          const qType = (question.type || '').toLowerCase();

          if (qType === 'msq') {
            // MSQ: Toggle selection
            let currentSelected = [];
            if (Array.isArray(userAnswers[qId])) {
              currentSelected = [...userAnswers[qId]];
            } else if (typeof userAnswers[qId] === 'string' && userAnswers[qId]) {
              currentSelected = userAnswers[qId].split(',').map(s=>s.trim());
            }

            if (currentSelected.includes(key)) {
              currentSelected = currentSelected.filter(k => k !== key);
            } else {
              currentSelected.push(key);
            }
            currentSelected.sort();
            userAnswers[qId] = currentSelected;

            // Check correctness
            const aKeys = Array.isArray(question.answer) ? question.answer.slice().sort().join(',') : String(question.answer).trim();
            const isCorrect = (currentSelected.join(',') === aKeys);

            state.recordAnswer({
              isCorrect,
              question,
              paperId: paperData.paperId || filePath,
              selectedOption: currentSelected.join(','),
              skipDuplicate: true
            });
          } else {
            // MCQ: Single selection
            const isCorrect = (key === question.answer);
            userAnswers[qId] = key;

            state.recordAnswer({
              isCorrect,
              question,
              paperId: paperData.paperId || filePath,
              selectedOption: key,
              skipDuplicate: false
            });
          }

          state.savePaperProgress(paperData.paperId || filePath, {
            answers: userAnswers,
            lastPage: currentPage
          });

          renderView();
        });
      });

      // NAT Input submission in Practice Mode
      container.querySelectorAll('[data-action="verify-nat"]').forEach(btn => {
        btn.addEventListener('click', () => {
          const qId = btn.getAttribute('data-qid');
          const inputEl = container.querySelector(`#nat-input-${qId}`);
          if (!inputEl) return;
          const val = inputEl.value.trim();
          if (!val) return;

          const question = rawQuestions.find(q => q.id === qId);
          if (!question) return;

          userAnswers[qId] = val;
          const isCorrect = checkNatCorrectness(val, question);

          state.recordAnswer({
            isCorrect,
            question,
            paperId: paperData.paperId || filePath,
            selectedOption: val,
            skipDuplicate: false
          });

          state.savePaperProgress(paperData.paperId || filePath, {
            answers: userAnswers,
            lastPage: currentPage
          });

          renderView();
        });
      });

      container.querySelectorAll('.nat-input-field').forEach(input => {
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            const qId = input.getAttribute('data-qid');
            const verifyBtn = container.querySelector(`[data-action="verify-nat"][data-qid="${qId}"]`);
            verifyBtn?.click();
          }
        });
      });
    }

    // 7. Toggle Solution button
    container.querySelectorAll('[data-action="toggle-explanation"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qId = btn.getAttribute('data-qid');
        if (mode === 'study') {
          const currentlyOpen = explanationsOpen[qId] !== false;
          explanationsOpen[qId] = !currentlyOpen;
        } else {
          explanationsOpen[qId] = !explanationsOpen[qId];
        }
        const expEl = container.querySelector(`#explanation-${qId}`);
        if (expEl) {
          expEl.classList.toggle('hidden');
          triggerMathTypeset(expEl);
        }
      });
    });

    // 8. Bookmark toggle
    container.querySelectorAll('[data-action="toggle-bookmark"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qId = btn.getAttribute('data-qid');
        const question = rawQuestions.find(q => q.id === qId);
        if (question) {
          state.toggleBookmark(question, paperData.paperId || filePath);
          btn.classList.toggle('active', state.isBookmarked(qId));
        }
      });
    });

    // 9. Personal Note Modal
    let activeNoteQid = null;
    const noteModal = container.querySelector('#note-modal-overlay');
    const noteInput = container.querySelector('#note-modal-input');

    container.querySelectorAll('[data-action="edit-note"]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeNoteQid = btn.getAttribute('data-qid');
        const bookmark = state.bookmarks[activeNoteQid];
        noteInput.value = bookmark ? bookmark.personalNote : '';
        noteModal.classList.remove('hidden');
        noteInput.focus();
      });
    });

    container.querySelector('#btn-close-note-modal')?.addEventListener('click', () => {
      noteModal.classList.add('hidden');
    });
    container.querySelector('#btn-cancel-note')?.addEventListener('click', () => {
      noteModal.classList.add('hidden');
    });

    container.querySelector('#btn-save-note')?.addEventListener('click', () => {
      if (activeNoteQid) {
        const noteText = noteInput.value.trim();
        const question = rawQuestions.find(q => q.id === activeNoteQid);
        state.savePersonalNote(activeNoteQid, noteText, question, paperData.paperId || filePath);
        noteModal.classList.add('hidden');
        renderView();
      }
    });
  }

  // Initial render
  renderView();
}
