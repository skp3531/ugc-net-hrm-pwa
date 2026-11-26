/**
 * Pariksha PYQ & MCQ Reader View (Paginated 10 Questions Per Page)
 * Features:
 * - 10 questions/page with quick-jump page pills and Prev/Next buttons
 * - Dual Mode: Study Mode (answers & explanations revealed) vs Practice Mode (interactive green/red feedback)
 * - Live page score pill in Practice mode
 * - Personal note editor modal & bookmark toggle
 * - Instant mistake notebook collection
 */

import { state } from '../state.js';
import { dataLoader } from '../data-loader.js';
import { renderQuestionCard } from '../utils/renderer.js';

const QUESTIONS_PER_PAGE = 10;

export async function renderReaderView(container, router, params = {}) {
  const filePath = params.file || 'data/ugc-net/hrm-code-55/pyq-dec-2025.json';
  
  container.innerHTML = `
    <div class="view-loading">
      <div class="spinner"></div>
      <p>Loading questions &amp; solutions...</p>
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

  const questions = paperData.questions || [];
  const totalQuestions = questions.length;
  const totalPages = Math.max(1, Math.ceil(totalQuestions / QUESTIONS_PER_PAGE));

  // Retrieve saved progress or default
  const savedProg = state.getPaperProgress(paperData.paperId || filePath) || {};
  let currentPage = params.page ? parseInt(params.page, 10) : (savedProg.lastPage || 1);
  if (currentPage > totalPages) currentPage = totalPages;
  if (currentPage < 1) currentPage = 1;

  // Default mode is 'study' (direct answer & solutions revealed)
  let mode = params.mode || savedProg.mode || 'study'; // 'study' | 'practice'
  const userAnswers = savedProg.answers || {}; // { [qid]: 'A' }
  const explanationsOpen = {}; // { [qid]: true/false }

  function renderView() {
    const startIndex = (currentPage - 1) * QUESTIONS_PER_PAGE;
    const endIndex = Math.min(startIndex + QUESTIONS_PER_PAGE, totalQuestions);
    const pageQuestions = questions.slice(startIndex, endIndex);

    // Calculate Page Score for Practice Mode
    let pageCorrect = 0;
    let pageWrong = 0;
    let pageAnswered = 0;

    pageQuestions.forEach(q => {
      const ans = userAnswers[q.id];
      if (ans) {
        pageAnswered++;
        if (ans === q.answer) pageCorrect++;
        else pageWrong++;
      }
    });

    const pageScore = (pageCorrect * 2) - (pageWrong * (paperData.negativeMarks || 0));

    container.innerHTML = `
      <div class="view-reader animate-fade-in">
        <!-- Top Sticky Header -->
        <header class="reader-top-bar">
          <div class="reader-nav-left">
            <button type="button" class="btn-icon" id="btn-reader-back" aria-label="Back">
              <svg viewBox="0 0 24 24" class="icon-back"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
            </button>
            <div class="reader-title-box">
              <h1 class="reader-paper-title">${paperData.title}</h1>
              <span class="reader-paper-sub">${totalQuestions} Questions · Page ${currentPage} of ${totalPages} (Q${startIndex + 1}–Q${endIndex})</span>
            </div>
          </div>

          <!-- Dual Mode Toggle (Study vs Practice) -->
          <div class="mode-toggle-switch">
            <button type="button" class="mode-btn ${mode === 'study' ? 'active' : ''}" data-mode="study" title="Directly show correct answers and explanations">
              📖 Study Mode
            </button>
            <button type="button" class="mode-btn ${mode === 'practice' ? 'active' : ''}" data-mode="practice" title="Interactive self-test mode">
              🎯 Practice Mode
            </button>
          </div>
        </header>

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
              <strong class="score-pill-value">${pageScore} Marks</strong>
            </div>
            <div class="score-pill-right">
              <span class="score-chip green">✓ ${pageCorrect} Correct</span>
              <span class="score-chip red">✕ ${pageWrong} Wrong</span>
              <span class="score-chip grey">⏳ ${pageQuestions.length - pageAnswered} Left</span>
            </div>
          </div>
        ` : `
          <div class="reader-study-hint">
            <div class="study-hint-badge">✓ DIRECT ANSWER MODE</div>
            <div class="study-hint-text">Correct answers are highlighted in <strong>green</strong> with full legal explanations below. Switch to <strong>Practice Mode</strong> anytime to test yourself.</div>
          </div>
        `}

        <!-- Questions List for Current Page (10 per page) -->
        <main class="reader-questions-container" id="reader-questions-container">
          ${pageQuestions.map((q, idx) => {
            const actualIndex = startIndex + idx;
            const uAns = userAnswers[q.id] || null;
            // In study mode, showExplanation is true by default unless explicitly toggled off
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
        <footer class="reader-bottom-nav">
          <button type="button" class="btn-prev-page ${currentPage === 1 ? 'disabled' : ''}" id="btn-prev-page" ${currentPage === 1 ? 'disabled' : ''}>
            ← Previous Page
          </button>
          <span class="page-indicator">Q ${startIndex + 1}–${endIndex} of ${totalQuestions}</span>
          <button type="button" class="btn-next-page ${currentPage === totalPages ? 'disabled' : ''}" id="btn-next-page" ${currentPage === totalPages ? 'disabled' : ''}>
            Next Page →
          </button>
        </footer>

        <!-- Personal Note Modal (Hidden by default) -->
        <div class="note-modal-overlay hidden" id="note-modal-overlay">
          <div class="note-modal-card animate-scale-up">
            <div class="note-modal-header">
              <h3 class="modal-title">Personal Revision Note / Mnemonic</h3>
              <button type="button" class="btn-close-modal" id="btn-close-note-modal">✕</button>
            </div>
            <div class="note-modal-body">
              <p class="modal-sub">Add a 1-line key takeaway, section mnemonic, or memory hook for this question:</p>
              <textarea id="note-modal-input" class="note-textarea" rows="3" placeholder="e.g. Remember: Sec 40B Safety Officer = 1000 workers; Welfare Officer = 500 workers..."></textarea>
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

    // 3. Quick-jump Page Pills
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

    // 4. Prev / Next Buttons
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

    // 5. Option Selection in Practice Mode
    if (mode === 'practice') {
      container.querySelectorAll('.option-row').forEach(row => {
        row.addEventListener('click', () => {
          const qId = row.getAttribute('data-qid');
          const key = row.getAttribute('data-key');
          const question = questions.find(q => q.id === qId);
          if (!question) return;

          // If already answered, allow re-attempt or update
          const alreadyAnswered = userAnswers[qId] !== undefined;
          const isCorrect = (key === question.answer);
          userAnswers[qId] = key;

          // Save answer in progress and update stats / mistakes
          state.recordAnswer({
            isCorrect,
            question,
            paperId: paperData.paperId || filePath,
            selectedOption: key,
            skipDuplicate: alreadyAnswered
          });

          state.savePaperProgress(paperData.paperId || filePath, {
            answers: userAnswers,
            lastPage: currentPage
          });

          // Re-render card with instant green/red feedback
          renderView();
        });
      });
    }

    // 6. Toggle Solution button
    container.querySelectorAll('[data-action="toggle-explanation"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qId = btn.getAttribute('data-qid');
        if (mode === 'study') {
          // In study mode, default was open (true) unless set to false
          const currentlyOpen = explanationsOpen[qId] !== false;
          explanationsOpen[qId] = !currentlyOpen;
        } else {
          // In practice mode, default was closed (false) unless set to true
          const currentlyOpen = explanationsOpen[qId] === true;
          explanationsOpen[qId] = !currentlyOpen;
        }
        renderView();
      });
    });

    // 7. Toggle Bookmark
    container.querySelectorAll('[data-action="toggle-bookmark"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qId = btn.getAttribute('data-qid');
        const question = questions.find(q => q.id === qId);
        if (question) {
          const isSaved = state.toggleBookmark(question, paperData.paperId || filePath);
          btn.classList.toggle('active', isSaved);
          btn.innerHTML = `<svg viewBox="0 0 24 24" class="icon-star"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
        }
      });
    });

    // 8. Personal Note Modal
    let targetNoteQid = null;
    const noteModal = container.querySelector('#note-modal-overlay');
    const noteInput = container.querySelector('#note-modal-input');

    container.querySelectorAll('[data-action="edit-note"]').forEach(btn => {
      btn.addEventListener('click', () => {
        targetNoteQid = btn.getAttribute('data-qid');
        const question = questions.find(q => q.id === targetNoteQid);
        if (question) {
          // If not yet bookmarked, bookmark it first
          if (!state.isBookmarked(targetNoteQid)) {
            state.toggleBookmark(question, paperData.paperId || filePath);
          }
          const existing = state.bookmarks[targetNoteQid]?.personalNote || '';
          noteInput.value = existing;
          noteModal.classList.remove('hidden');
          noteInput.focus();
        }
      });
    });

    container.querySelector('#btn-close-note-modal')?.addEventListener('click', () => {
      noteModal.classList.add('hidden');
    });
    container.querySelector('#btn-cancel-note')?.addEventListener('click', () => {
      noteModal.classList.add('hidden');
    });

    container.querySelector('#btn-save-note')?.addEventListener('click', () => {
      if (targetNoteQid) {
        state.updateBookmarkNote(targetNoteQid, noteInput.value);
        noteModal.classList.add('hidden');
        renderView();
      }
    });
  }

  // Initial render
  renderView();
}
