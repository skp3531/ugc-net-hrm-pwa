/**
 * Pariksha Post-Mock Analytics Dashboard
 * Features:
 * - Score Hero (Total marks, accuracy %, time spent)
 * - Topic-wise Strength & Weakness Breakdown (visual meters)
 * - Question-by-Question Solution Review with filter tabs (All, Incorrect, Unattempted, Correct)
 * - 1-Click Bookmark and Note from review
 */

import { state } from '../state.js';
import { renderQuestionCard } from '../utils/renderer.js';

export function renderResultView(container, router, params = {}) {
  // Can pass resultData directly or load latest from history
  const result = params.resultData || (state.mockHistory.length > 0 ? state.mockHistory[0] : null);

  if (!result) {
    container.innerHTML = `
      <div class="empty-state-card animate-fade-in">
        <span class="empty-icon">📊</span>
        <h3>No Mock Test Results Available</h3>
        <p>Attempt a mock test to view detailed performance analytics and solutions.</p>
        <button type="button" class="btn-primary" id="btn-goto-mocks">Take a Mock Test</button>
      </div>
    `;
    container.querySelector('#btn-goto-mocks')?.addEventListener('click', () => router.navigate('exams', { tab: 'mock' }));
    return;
  }

  // Active solution filter tab: 'all' | 'incorrect' | 'unattempted' | 'correct'
  let activeFilter = 'all';

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  }

  function getPerformanceBadge(accuracy) {
    if (accuracy >= 80) return { text: 'Outstanding! JRF Tier', class: 'grade-jrf' };
    if (accuracy >= 60) return { text: 'Good! NET Qualified Tier', class: 'grade-net' };
    if (accuracy >= 40) return { text: 'Moderate: Needs Focus', class: 'grade-mod' };
    return { text: 'Needs Improvement', class: 'grade-low' };
  }

  const perf = getPerformanceBadge(result.accuracy);

  function renderDashboard() {
    const filteredResults = result.questionResults.filter(item => {
      if (activeFilter === 'incorrect') return item.isAttempted && !item.isCorrect;
      if (activeFilter === 'unattempted') return !item.isAttempted;
      if (activeFilter === 'correct') return item.isCorrect;
      return true; // 'all'
    });

    container.innerHTML = `
      <div class="view-result animate-fade-in">
        <!-- Top App Bar -->
        <header class="result-top-bar">
          <button type="button" class="btn-icon" id="btn-result-home" aria-label="Home">
            <svg viewBox="0 0 24 24" class="icon-home"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
          </button>
          <div class="result-title-box">
            <h1 class="result-heading">Performance Analytics</h1>
            <span class="result-sub">${result.title}</span>
          </div>
          <button type="button" class="btn-primary-sm" id="btn-retake-mock">Retake</button>
        </header>

        <!-- Score Hero Card -->
        <section class="result-hero-card">
          <div class="hero-badge-tier ${perf.class}">${perf.text}</div>

          <div class="hero-score-ring-wrap">
            <div class="score-number-display">
              <span class="score-big">${result.score}</span>
              <span class="score-total">/ ${result.maxMarks}</span>
            </div>
            <div class="score-caption">Total Score</div>
          </div>

          <!-- Quick Metrics Bar -->
          <div class="hero-metrics-grid">
            <div class="metric-box">
              <span class="metric-val text-green">✓ ${result.correctCount}</span>
              <span class="metric-label">Correct</span>
            </div>
            <div class="metric-box">
              <span class="metric-val text-red">✕ ${result.wrongCount}</span>
              <span class="metric-label">Incorrect</span>
            </div>
            <div class="metric-box">
              <span class="metric-val text-muted">⏳ ${result.unattemptedCount}</span>
              <span class="metric-label">Skipped</span>
            </div>
            <div class="metric-box">
              <span class="metric-val text-blue">${result.accuracy}%</span>
              <span class="metric-label">Accuracy</span>
            </div>
            <div class="metric-box">
              <span class="metric-val text-gold">⏱️ ${formatTime(result.timeTakenSeconds)}</span>
              <span class="metric-label">Time Taken</span>
            </div>
          </div>
        </section>

        <!-- Topic Strength & Weakness Breakdown -->
        <section class="topic-analysis-section">
          <h2 class="section-title">Topic-wise Performance Breakdown</h2>
          <div class="topic-bars-card">
            ${Object.entries(result.topicStats || {}).map(([topicName, stats]) => {
              const topicAcc = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
              const isWeak = topicAcc < 50;
              return `
                <div class="topic-progress-row">
                  <div class="topic-row-header">
                    <span class="topic-name">${topicName}</span>
                    <span class="topic-score-badge ${isWeak ? 'weak' : 'strong'}">
                      ${stats.correct}/${stats.total} (${topicAcc}%)
                    </span>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill ${isWeak ? 'fill-red' : 'fill-green'}" style="width: ${topicAcc}%"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <!-- Solution Review Section -->
        <section class="solution-review-section">
          <div class="solution-header-row">
            <h2 class="section-title">Question-by-Question Solution Review</h2>
          </div>

          <!-- Filter Pills -->
          <div class="solution-filter-pills" role="tablist">
            <button type="button" class="sol-pill ${activeFilter === 'all' ? 'active' : ''}" data-filter="all">
              All (${result.totalQuestions})
            </button>
            <button type="button" class="sol-pill pill-wrong ${activeFilter === 'incorrect' ? 'active' : ''}" data-filter="incorrect">
              Incorrect (${result.wrongCount})
            </button>
            <button type="button" class="sol-pill pill-skip ${activeFilter === 'unattempted' ? 'active' : ''}" data-filter="unattempted">
              Unattempted (${result.unattemptedCount})
            </button>
            <button type="button" class="sol-pill pill-correct ${activeFilter === 'correct' ? 'active' : ''}" data-filter="correct">
              Correct (${result.correctCount})
            </button>
          </div>

          <!-- Questions Review List -->
          <div class="review-questions-list">
            ${filteredResults.length === 0 ? `
              <div class="empty-filter-notice">
                <span>🎉 No questions in this category!</span>
              </div>
            ` : filteredResults.map((item, idx) => {
              return renderQuestionCard(item.question, idx, {
                mode: 'study', // Study mode shows correct answer & detailed solution
                userAnswer: item.userAnswer,
                paperId: result.paperId,
                totalQuestions: result.totalQuestions
              });
            }).join('')}
          </div>
        </section>
      </div>
    `;

    attachHandlers();
  }

  function attachHandlers() {
    container.querySelector('#btn-result-home')?.addEventListener('click', () => {
      router.navigate('home');
    });

    container.querySelector('#btn-retake-mock')?.addEventListener('click', () => {
      router.navigate('mock', { file: result.paperId, title: result.title });
    });

    // Solution filter pills
    container.querySelectorAll('.sol-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        activeFilter = pill.getAttribute('data-filter');
        renderDashboard();
      });
    });

    // Bookmark toggles in review
    container.querySelectorAll('[data-action="toggle-bookmark"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qId = btn.getAttribute('data-qid');
        const item = result.questionResults.find(r => r.question.id === qId);
        if (item) {
          const isSaved = state.toggleBookmark(item.question, result.paperId);
          btn.classList.toggle('active', isSaved);
        }
      });
    });
  }

  renderDashboard();
}
