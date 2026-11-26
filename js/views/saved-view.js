/**
 * Pariksha Saved View
 * Combines:
 * 1. Mistake Notebook (Auto-collected incorrect questions with re-attempt capability)
 * 2. Bookmarks & Personal Notes (Star items with custom memory mnemonics)
 */

import { state } from '../state.js';
import { renderQuestionCard } from '../utils/renderer.js';

export function renderSavedView(container, router, params = {}) {
  let activeTab = params.tab || 'mistakes'; // 'mistakes' | 'bookmarks'

  function renderView() {
    const mistakesList = Object.values(state.mistakes);
    const bookmarksList = Object.values(state.bookmarks);

    container.innerHTML = `
      <div class="view-saved animate-fade-in">
        <!-- Top Sticky Sub-Navigation -->
        <header class="saved-top-bar">
          <div class="saved-tabs-row" role="tablist">
            <button type="button" class="saved-tab-btn ${activeTab === 'mistakes' ? 'active' : ''}" data-tab="mistakes">
              <span>⚠️ Mistake Notebook</span>
              <span class="tab-badge-count ${mistakesList.length > 0 ? 'badge-red' : ''}">${mistakesList.length}</span>
            </button>
            <button type="button" class="saved-tab-btn ${activeTab === 'bookmarks' ? 'active' : ''}" data-tab="bookmarks">
              <span>⭐ Bookmarks &amp; Notes</span>
              <span class="tab-badge-count ${bookmarksList.length > 0 ? 'badge-gold' : ''}">${bookmarksList.length}</span>
            </button>
          </div>
        </header>

        <!-- Main Content Area based on Tab -->
        <main class="saved-content-container">
          ${activeTab === 'mistakes' ? renderMistakesTab(mistakesList) : renderBookmarksTab(bookmarksList)}
        </main>
      </div>
    `;

    attachEventHandlers();
  }

  function renderMistakesTab(mistakesList) {
    if (mistakesList.length === 0) {
      return `
        <div class="empty-state-card">
          <span class="empty-icon">🎯</span>
          <h3>Your Mistake Notebook is Clean!</h3>
          <p>Every time you answer a question incorrectly in Practice Mode or CBT Mock Tests, it gets automatically saved here for targeted revision.</p>
          <button type="button" class="btn-primary" id="btn-practice-now">Practice Questions Now</button>
        </div>
      `;
    }

    return `
      <div class="mistakes-pane">
        <div class="pane-action-header">
          <div>
            <h2 class="pane-title">Auto-Collected Weak Questions</h2>
            <p class="pane-sub">Review and re-attempt questions to turn your weaknesses into strengths.</p>
          </div>
          <button type="button" class="btn-text-danger" id="btn-clear-all-mistakes">Clear All</button>
        </div>

        <div class="mistakes-cards-list">
          ${mistakesList.map((item, idx) => {
            const q = item.question;
            return `
              <div class="saved-item-container" id="mistake-wrap-${q.id}">
                <div class="mistake-item-banner">
                  <span class="wrong-badge">Your Last Choice: Option ${item.userAnswer || 'Skipped'}</span>
                  <span class="attempts-count">Attempts: ${item.attempts || 1}</span>
                  <button type="button" class="btn-remove-item" data-action="remove-mistake" data-qid="${q.id}">
                    Remove ✓
                  </button>
                </div>
                ${renderQuestionCard(q, idx, {
                  mode: 'study',
                  userAnswer: item.userAnswer,
                  paperId: item.paperId
                })}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderBookmarksTab(bookmarksList) {
    if (bookmarksList.length === 0) {
      return `
        <div class="empty-state-card">
          <span class="empty-icon">⭐</span>
          <h3>No Bookmarked Questions Yet</h3>
          <p>Tap the star icon on any question to bookmark it and attach custom 1-line revision mnemonics!</p>
          <button type="button" class="btn-primary" id="btn-browse-exams">Explore Solved Papers</button>
        </div>
      `;
    }

    return `
      <div class="bookmarks-pane">
        <div class="pane-action-header">
          <div>
            <h2 class="pane-title">Saved Questions &amp; Mnemonics</h2>
            <p class="pane-sub">Personalized revision list with your attached notes.</p>
          </div>
        </div>

        <div class="bookmarks-cards-list">
          ${bookmarksList.map((item, idx) => {
            const q = item.question;
            return `
              <div class="saved-item-container" id="bookmark-wrap-${q.id}">
                <!-- Personal Mnemonic Note Box -->
                <div class="saved-note-editor-box">
                  <div class="note-box-header">
                    <span class="note-box-label">📌 Personal Mnemonic / Note</span>
                    <button type="button" class="btn-edit-inline-note" data-action="toggle-edit-note" data-qid="${q.id}">Edit</button>
                  </div>
                  <div class="note-box-display" id="note-display-${q.id}">
                    ${item.personalNote ? escapeHtml(item.personalNote) : '<em class="text-muted">No personal note added. Tap Edit to write a quick mnemonic!</em>'}
                  </div>
                  <div class="note-box-edit-wrap hidden" id="note-edit-wrap-${q.id}">
                    <textarea class="note-inline-input" rows="2" placeholder="Write your memory hook...">${escapeHtml(item.personalNote || '')}</textarea>
                    <div class="note-btn-row">
                      <button type="button" class="btn-save-inline" data-action="save-inline-note" data-qid="${q.id}">Save</button>
                    </div>
                  </div>
                </div>

                ${renderQuestionCard(q, idx, {
                  mode: 'study',
                  paperId: item.paperId
                })}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function attachEventHandlers() {
    // 1. Tab switching
    container.querySelectorAll('.saved-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.getAttribute('data-tab');
        renderView();
      });
    });

    // 2. Empty state buttons
    container.querySelector('#btn-practice-now')?.addEventListener('click', () => {
      router.navigate('exams', { tab: 'mcq' });
    });
    container.querySelector('#btn-browse-exams')?.addEventListener('click', () => {
      router.navigate('exams', { tab: 'pyq' });
    });

    // 3. Clear All mistakes
    container.querySelector('#btn-clear-all-mistakes')?.addEventListener('click', () => {
      if (confirm('Clear all questions from your Mistake Notebook?')) {
        state.clearAllMistakes();
        renderView();
      }
    });

    // 4. Remove single mistake
    container.querySelectorAll('[data-action="remove-mistake"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qId = btn.getAttribute('data-qid');
        state.removeMistake(qId);
        const card = container.querySelector(`#mistake-wrap-${qId}`);
        if (card) {
          card.classList.add('animate-fade-out');
          setTimeout(() => renderView(), 250);
        }
      });
    });

    // 5. Bookmark toggle in saved view
    container.querySelectorAll('[data-action="toggle-bookmark"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qId = btn.getAttribute('data-qid');
        const item = state.bookmarks[qId];
        if (item) {
          state.toggleBookmark(item.question, item.paperId);
          renderView();
        }
      });
    });

    // 6. Inline note editing
    container.querySelectorAll('[data-action="toggle-edit-note"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qId = btn.getAttribute('data-qid');
        const display = container.querySelector(`#note-display-${qId}`);
        const editWrap = container.querySelector(`#note-edit-wrap-${qId}`);
        display?.classList.toggle('hidden');
        editWrap?.classList.toggle('hidden');
      });
    });

    container.querySelectorAll('[data-action="save-inline-note"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qId = btn.getAttribute('data-qid');
        const editWrap = container.querySelector(`#note-edit-wrap-${qId}`);
        const input = editWrap?.querySelector('.note-inline-input');
        if (input) {
          state.updateBookmarkNote(qId, input.value);
          renderView();
        }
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
