/**
 * Pariksha Post-Mock Analytics Dashboard
 * Features:
 * - Score Hero (Total marks, accuracy %, time spent)
 * - Topic-wise Strength & Weakness Breakdown (visual meters)
 * - Question-by-Question Solution Review with filter tabs (All, Incorrect, Unattempted, Correct)
 * - 1-Click Bookmark and Note from review
 */

import { state } from '../state.js';
import { renderQuestionCard, triggerMathTypeset } from '../utils/renderer.js';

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
    if (accuracy >= 80) return { text: '🌟 Excellent! JRF Candidate Tier', class: 'grade-jrf', tier: 'Excellent' };
    if (accuracy >= 60) return { text: '⚡ Good! NET Qualified Tier', class: 'grade-net', tier: 'Good' };
    if (accuracy >= 40) return { text: '📈 Average: Foundation Building', class: 'grade-mod', tier: 'Average' };
    return { text: '⚠️ Needs Improvement: Focus on Basics', class: 'grade-low', tier: 'Needs Improvement' };
  }

  const perf = getPerformanceBadge(result.accuracy);

  // Compute Strong vs Weak topics and Improvement suggestions
  const topicEntries = Object.entries(result.topicStats || {}).map(([name, s]) => ({
    name,
    total: s.total,
    correct: s.correct,
    wrong: s.wrong,
    accuracy: s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0
  }));

  const strongList = topicEntries.filter(t => t.accuracy >= 70);
  const weakList = topicEntries.filter(t => t.accuracy < 60);

  // Time per question
  const secPerQ = result.totalQuestions > 0 ? Math.round(result.timeTakenSeconds / result.totalQuestions) : 0;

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
            <div class="metric-box">
              <span class="metric-val text-purple">⚡ ${secPerQ}s</span>
              <span class="metric-label">Pace / Question</span>
            </div>
          </div>
        </section>

        <!-- Strong & Weak Topic Detection & Strategic Advice -->
        <section class="topic-insights-banner">
          ${weakList.length > 0 ? `
          <div class="diagnosis-box box-weak">
            <div class="diagnosis-header">
              <span class="diag-icon">🎯</span>
              <div>
                <h4 class="diag-title">Priority Focus Areas</h4>
                <p class="diag-sub">Topics requiring revision before your next mock</p>
              </div>
            </div>
            <div class="diag-tags-list">
              ${weakList.map(t => `
                <div class="diag-tag-pill pill-danger">
                  <strong>${t.name}</strong>: ${t.correct}/${t.total} (${t.accuracy}%)
                </div>
              `).join('')}
            </div>
          </div>
          ` : ''}

          ${strongList.length > 0 ? `
          <div class="diagnosis-box box-strong">
            <div class="diagnosis-header">
              <span class="diag-icon">💪</span>
              <div>
                <h4 class="diag-title">Your Strongholds</h4>
                <p class="diag-sub">High accuracy achieved in this test</p>
              </div>
            </div>
            <div class="diag-tags-list">
              ${strongList.map(t => `
                <div class="diag-tag-pill pill-success">
                  <strong>${t.name}</strong>: ${t.correct}/${t.total} (${t.accuracy}%)
                </div>
              `).join('')}
            </div>
          </div>
          ` : ''}

          <!-- Improvement Suggestions -->
          <div class="diagnosis-box" style="background: rgba(99, 102, 241, 0.08); border-color: rgba(99, 102, 241, 0.25);">
            <div class="diagnosis-header">
              <span class="diag-icon">💡</span>
              <div>
                <h4 class="diag-title">Strategic Improvement Next Steps</h4>
                <p class="diag-sub">Tailored recommendation based on your exam results</p>
              </div>
            </div>
            <ul class="improvement-tips-list" style="margin: 8px 0 0 20px; font-size: 13px; color: var(--text-main); line-height: 1.6;">
              ${weakList.length > 0 ? `
                <li>Open the <strong>Mistake Notebook</strong> to re-attempt the ${result.wrongCount} question(s) answered incorrectly.</li>
                <li>Review the statutory notes and cheat sheets for <strong>${weakList.map(t => t.name).join(', ')}</strong>.</li>
              ` : `
                <li>Great accuracy across all topics! Maintain momentum by solving previous year papers under strict time limits.</li>
              `}
              ${result.unattemptedCount > 10 ? `
                <li>You skipped ${result.unattemptedCount} questions. Remember that UGC NET has <strong>zero negative marking</strong> — attempt every question!</li>
              ` : ''}
              ${secPerQ > 90 ? `
                <li>Your pace was ${secPerQ}s per question. Target under 72 seconds per question to finish with a 15-minute buffer.</li>
              ` : ''}
            </ul>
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
    triggerMathTypeset(container);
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
