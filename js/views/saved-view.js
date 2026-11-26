/**
 * Pariksha Saved View
 * Upgraded with:
 * Phase 3 - Advanced Mistake Notebook (status tracking, mastery rule, revision session)
 * Phase 4 - Spaced Repetition Queue (due today, pending, mastered)
 * Phase 9 - Bookmark & Notes Enhancement (search questions & notes, filter by topic)
 */

import { state, MISTAKE_STATUS } from '../state.js';
import { renderQuestionCard, triggerMathTypeset } from '../utils/renderer.js';
import { escapeHtml, formatDateShort, debounce } from '../utils/helpers.js';

export function renderSavedView(container, router, params = {}) {
  let activeTab = params.tab || 'mistakes'; // 'mistakes' | 'bookmarks'
  let mistakeFilter = 'all'; // 'all' | 'new' | 'weak' | 'mastered'
  let bookmarkSearchQuery = '';
  let bookmarkSelectedTopic = 'all';

  function renderView() {
    const mistakesList = state.getMistakesByFilter(mistakeFilter);
    const totalMistakes = Object.keys(state.mistakes).length;
    const dueList = state.getDueForReview();
    const masteredCount = state.getMasteredCount();
    const pendingCount = state.getPendingReviewCount();

    // Bookmarks filtering
    let bookmarksList = Object.values(state.bookmarks);
    if (bookmarkSearchQuery) {
      bookmarksList = state.searchBookmarks(bookmarkSearchQuery);
    }
    if (bookmarkSelectedTopic !== 'all') {
      bookmarksList = bookmarksList.filter(b => (b.question.topic || 'General') === bookmarkSelectedTopic);
    }
    const bookmarkTopics = state.getBookmarkTopics();

    container.innerHTML = `
      <div class="view-saved animate-fade-in">
        <!-- Top Sticky Sub-Navigation -->
        <header class="saved-top-bar">
          <div class="saved-tabs-row" role="tablist">
            <button type="button" class="saved-tab-btn ${activeTab === 'mistakes' ? 'active' : ''}" data-tab="mistakes">
              <span>⚠️ Mistake Notebook</span>
              <span class="tab-badge-count ${totalMistakes > 0 ? 'badge-red' : ''}">${totalMistakes}</span>
            </button>
            <button type="button" class="saved-tab-btn ${activeTab === 'bookmarks' ? 'active' : ''}" data-tab="bookmarks">
              <span>⭐ Bookmarks &amp; Notes</span>
              <span class="tab-badge-count ${Object.keys(state.bookmarks).length > 0 ? 'badge-gold' : ''}">${Object.keys(state.bookmarks).length}</span>
            </button>
          </div>
        </header>

        <!-- Main Content Area based on Tab -->
        <main class="saved-content-container">
          ${activeTab === 'mistakes' ? renderMistakesTab(mistakesList, totalMistakes, dueList, masteredCount, pendingCount) : renderBookmarksTab(bookmarksList, bookmarkTopics)}
        </main>
      </div>
    `;

    attachEventHandlers();
    triggerMathTypeset(container);
  }

  function getStatusBadge(status) {
    switch (status) {
      case MISTAKE_STATUS.MASTERED:
        return '<span class="status-badge status-mastered">🏆 Mastered</span>';
      case MISTAKE_STATUS.STRONG:
        return '<span class="status-badge status-strong">💪 Strong</span>';
      case MISTAKE_STATUS.IMPROVING:
        return '<span class="status-badge status-improving">⚡ Improving</span>';
      case MISTAKE_STATUS.LEARNING:
        return '<span class="status-badge status-learning">📖 Learning</span>';
      case MISTAKE_STATUS.NEW:
      default:
        return '<span class="status-badge status-new">🌱 New</span>';
    }
  }

  function renderMistakesTab(mistakesList, totalMistakes, dueList, masteredCount, pendingCount) {
    if (totalMistakes === 0) {
      return `
        <div class="empty-state-card">
          <span class="empty-icon">🎯</span>
          <h3>Your Mistake Notebook is Clean!</h3>
          <p>Every time you answer a question incorrectly in Practice Mode or CBT Mock Tests, it gets automatically saved here for spaced repetition revision.</p>
          <button type="button" class="btn-primary" id="btn-practice-now">Practice Questions Now</button>
        </div>
      `;
    }

    return `
      <div class="mistakes-pane">
        <!-- Spaced Repetition Queue Banner (Phase 4) -->
        <section class="spaced-queue-banner">
          <div class="queue-header">
            <span class="queue-icon">🔄</span>
            <div>
              <h3 class="queue-title">Today's Spaced Revision Queue</h3>
              <p class="queue-sub">Anki-style review schedule based on your past recall performance</p>
            </div>
          </div>
          <div class="queue-stats-row">
            <div class="queue-stat-pill ${dueList.length > 0 ? 'pill-urgent' : ''}">
              <span class="stat-number">${dueList.length}</span>
              <span class="stat-name">Due Today</span>
            </div>
            <div class="queue-stat-pill">
              <span class="stat-number">${pendingCount}</span>
              <span class="stat-name">In Progress</span>
            </div>
            <div class="queue-stat-pill pill-success">
              <span class="stat-number">${masteredCount}</span>
              <span class="stat-name">Mastered</span>
            </div>
          </div>
          ${dueList.length > 0 ? `
            <button type="button" class="btn-start-revision" id="btn-start-due-session">
              ⚡ Start Today's Revision (${dueList.length} Questions)
            </button>
          ` : `
            <div class="queue-done-msg">✓ All spaced reviews for today are complete!</div>
          `}
        </section>

        <!-- Mistake Notebook Filter & Actions Bar -->
        <div class="pane-action-header">
          <div>
            <h2 class="pane-title">Mistake Notebook (${mistakesList.length})</h2>
            <p class="pane-sub">Answer correctly 3 consecutive times to mark as <strong>Mastered</strong>.</p>
          </div>
          <div class="header-btns-row">
            ${mistakesList.length > 0 ? `
              <button type="button" class="btn-revision-session" id="btn-start-weak-session" title="Practice filtered mistakes">
                📝 Practice These
              </button>
            ` : ''}
            <button type="button" class="btn-text-danger" id="btn-clear-all-mistakes">Clear All</button>
          </div>
        </div>

        <!-- Filter Pills Row -->
        <div class="mistake-filter-pills" role="tablist">
          <button type="button" class="filter-pill ${mistakeFilter === 'all' ? 'active' : ''}" data-filter="all">All (${totalMistakes})</button>
          <button type="button" class="filter-pill ${mistakeFilter === 'new' ? 'active' : ''}" data-filter="new">New</button>
          <button type="button" class="filter-pill ${mistakeFilter === 'weak' ? 'active' : ''}" data-filter="weak">Weak / Learning</button>
          <button type="button" class="filter-pill ${mistakeFilter === 'mastered' ? 'active' : ''}" data-filter="mastered">Mastered (${masteredCount})</button>
        </div>

        <!-- Questions List -->
        <div class="mistakes-cards-list">
          ${mistakesList.length === 0 ? `
            <div class="empty-filter-notice">
              <span>No questions found under this filter.</span>
            </div>
          ` : mistakesList.map((item, idx) => {
            const q = item.question;
            const totalAttempts = (item.wrongAttempts || 1) + (item.correctAttempts || 0);
            const successRate = Math.round(((item.correctAttempts || 0) / totalAttempts) * 100);

            return `
              <div class="saved-item-container" id="mistake-wrap-${q.id}">
                <div class="mistake-item-banner">
                  <div class="banner-left">
                    ${getStatusBadge(item.status)}
                    <span class="attempts-count">Success: <strong>${successRate}%</strong> (${item.correctAttempts || 0}✓ / ${item.wrongAttempts || 1}✗)</span>
                    <span class="consecutive-tag">Streak: ${item.consecutiveCorrect || 0}/3</span>
                  </div>
                  <div class="banner-right">
                    ${item.lastAttemptDate ? `<span class="last-attempt-tag">Last: ${formatDateShort(item.lastAttemptDate)}</span>` : ''}
                    <button type="button" class="btn-remove-item" data-action="remove-mistake" data-qid="${q.id}" title="Remove from Mistake Notebook">
                      ✕
                    </button>
                  </div>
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

  function renderBookmarksTab(bookmarksList, bookmarkTopics) {
    return `
      <div class="bookmarks-pane">
        <div class="pane-action-header">
          <div>
            <h2 class="pane-title">Saved Questions &amp; Memory Mnemonics</h2>
            <p class="pane-sub">Search your saved questions or filter by chapter topic.</p>
          </div>
        </div>

        <!-- Search & Topic Filter Bar (Phase 9) -->
        <div class="bookmarks-filter-bar">
          <div class="search-input-wrap">
            <span class="search-icon">🔍</span>
            <input type="text" class="bookmark-search-input" id="input-bookmark-search"
              placeholder="Search saved questions &amp; personal notes..."
              value="${escapeHtml(bookmarkSearchQuery)}" />
            ${bookmarkSearchQuery ? '<button type="button" class="btn-clear-search" id="btn-clear-bm-search">✕</button>' : ''}
          </div>

          ${bookmarkTopics.length > 0 ? `
          <div class="topic-filter-dropdown-wrap">
            <select class="bookmark-topic-select" id="select-bookmark-topic" aria-label="Filter by Topic">
              <option value="all" ${bookmarkSelectedTopic === 'all' ? 'selected' : ''}>All Topics (${Object.keys(state.bookmarks).length})</option>
              ${bookmarkTopics.map(t => `
                <option value="${escapeHtml(t.name)}" ${bookmarkSelectedTopic === t.name ? 'selected' : ''}>
                  ${escapeHtml(t.name)} (${t.count})
                </option>
              `).join('')}
            </select>
          </div>
          ` : ''}
        </div>

        <!-- Bookmarks List -->
        <div class="bookmarks-cards-list">
          ${bookmarksList.length === 0 ? `
            <div class="empty-state-card">
              <span class="empty-icon">⭐</span>
              <h3>${bookmarkSearchQuery || bookmarkSelectedTopic !== 'all' ? 'No matching bookmarks found' : 'No Bookmarked Questions Yet'}</h3>
              <p>${bookmarkSearchQuery ? 'Try another search query or clear the filter.' : 'Tap the star icon on any question to bookmark it and attach custom 1-line revision mnemonics!'}</p>
              ${!bookmarkSearchQuery && bookmarkSelectedTopic === 'all' ? '<button type="button" class="btn-primary" id="btn-browse-exams">Explore Solved Papers</button>' : ''}
            </div>
          ` : bookmarksList.map((item, idx) => {
            const q = item.question;
            return `
              <div class="saved-item-container" id="bookmark-wrap-${q.id}">
                <!-- Personal Mnemonic Note Box (Phase 9) -->
                <div class="saved-note-editor-box">
                  <div class="note-box-header">
                    <span class="note-box-label">📌 Personal Mnemonic / Revision Hook</span>
                    <button type="button" class="btn-edit-inline-note" data-action="toggle-edit-note" data-qid="${q.id}">Edit</button>
                  </div>
                  <div class="note-box-display" id="note-display-${q.id}">
                    ${item.personalNote ? escapeHtml(item.personalNote) : '<em class="text-muted">No memory hook added yet. Tap Edit to write a quick mnemonic!</em>'}
                  </div>
                  <div class="note-box-edit-wrap hidden" id="note-edit-wrap-${q.id}">
                    <textarea class="note-inline-input" rows="2" placeholder="e.g. S-31: Minimum wages, think 31 days in a month...">${escapeHtml(item.personalNote || '')}</textarea>
                    <div class="note-btn-row">
                      <button type="button" class="btn-save-inline" data-action="save-inline-note" data-qid="${q.id}">Save Mnemonic</button>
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
      if (confirm('Clear all questions from your Mistake Notebook? This will reset all mastery progress.')) {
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
          setTimeout(() => renderView(), 200);
        }
      });
    });

    // 5. Filter pills for mistakes
    container.querySelectorAll('.filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        mistakeFilter = pill.getAttribute('data-filter');
        renderView();
      });
    });

    // 6. Start Revision Session for Due questions (Phase 4)
    container.querySelector('#btn-start-due-session')?.addEventListener('click', () => {
      const due = state.getDueForReview();
      if (due.length > 0) {
        const questions = due.map(d => d.question);
        router.navigate('reader', {
          questions,
          paperId: 'spaced-revision-due',
          title: "Today's Spaced Revision",
          subtitle: `${questions.length} Due Questions · Recall Practice`,
          mode: 'practice'
        });
      }
    });

    // 7. Start Revision Session for filtered mistakes (Phase 3)
    container.querySelector('#btn-start-weak-session')?.addEventListener('click', () => {
      const currentList = state.getMistakesByFilter(mistakeFilter);
      if (currentList.length > 0) {
        const questions = currentList.map(m => m.question);
        router.navigate('reader', {
          questions,
          paperId: 'mistake-revision-session',
          title: `Mistakes Revision (${mistakeFilter})`,
          subtitle: `${questions.length} Targeted Questions · Practice Mode`,
          mode: 'practice'
        });
      }
    });

    // 8. Bookmark search input (Phase 9)
    const searchInput = container.querySelector('#input-bookmark-search');
    if (searchInput) {
      searchInput.addEventListener('input', debounce((e) => {
        bookmarkSearchQuery = e.target.value;
        renderView();
      }, 250));
    }

    container.querySelector('#btn-clear-bm-search')?.addEventListener('click', () => {
      bookmarkSearchQuery = '';
      renderView();
    });

    // 9. Bookmark topic filter dropdown
    container.querySelector('#select-bookmark-topic')?.addEventListener('change', (e) => {
      bookmarkSelectedTopic = e.target.value;
      renderView();
    });

    // 10. Bookmark toggle in saved view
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

    // 11. Inline note editing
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
