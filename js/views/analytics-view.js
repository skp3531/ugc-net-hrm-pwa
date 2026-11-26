/**
 * Pariksha Performance Analytics Dashboard View
 * Phase 1: Complete analytics engine with visual SVG charts, topic mastery,
 * study time tracking, daily/weekly/monthly trends, and revision priority.
 */

import { state } from '../state.js';
import { formatTime, formatDateShort, percentOf, escapeHtml } from '../utils/helpers.js';
import { renderRadialProgress, renderMiniBarChart, renderSparkline, renderProgressBar } from '../utils/charts.js';

export function renderAnalyticsView(container, router) {
  // Period filter: '7d' | '30d'
  let currentPeriod = '7d';

  function renderView() {
    const streak = state.streakData;
    const solved = streak.totalQuestionsSolved || 0;
    const correct = streak.totalCorrect || 0;
    const wrong = streak.totalWrong || 0;
    const accuracy = state.getAccuracy();
    const avgScore = state.getAverageScore();
    const studyTime = formatTime(state.settings.studyTimeTotalSeconds || 0);
    const testsCount = state.mockHistory.length;
    const currentStreak = streak.currentStreak || 0;
    const bestStreak = streak.bestStreak || 0;

    const readiness = state.getExamReadiness();
    const strongTopics = state.getStrongTopics();
    const weakTopics = state.getWeakTopics();
    const revisionTopics = state.getTopicsNeedingRevision();

    // Activity trend data
    const periodDays = currentPeriod === '7d' ? 7 : 30;
    const activityData = state.getActivityForPeriod(periodDays);

    const questionsChartData = activityData.map(d => ({
      label: formatDateShort(d.date),
      value: d.questionsAttempted,
      color: '#818cf8'
    }));

    const accuracyValues = activityData
      .filter(d => d.questionsAttempted > 0)
      .map(d => Math.round((d.correct / d.questionsAttempted) * 100));

    // Mock history progress
    const mockScores = state.mockHistory.map(m => m.accuracy || 0);

    // Gamification level
    const level = state.gamification.level || 1;
    const levelTitle = state.getLevelTitle();
    const levelProgress = state.getLevelProgress();
    const earnedBadges = state.getBadges().filter(b => b.unlocked);

    container.innerHTML = `
      <div class="view-analytics animate-fade-in">
        <!-- Top Sticky Header -->
        <header class="analytics-header">
          <div class="analytics-header-left">
            <h1 class="analytics-title">📊 Performance Analytics</h1>
            <p class="analytics-sub">Deep insights, topic mastery &amp; exam readiness</p>
          </div>
          <div class="period-toggle-group" role="group" aria-label="Time period">
            <button type="button" class="btn-period ${currentPeriod === '7d' ? 'active' : ''}" data-period="7d">7 Days</button>
            <button type="button" class="btn-period ${currentPeriod === '30d' ? 'active' : ''}" data-period="30d">30 Days</button>
          </div>
        </header>

        <!-- Exam Readiness & Level Banner -->
        <section class="readiness-level-banner">
          <div class="readiness-card">
            <div class="readiness-ring-wrap">
              ${renderRadialProgress(readiness.overall, {
                size: 96,
                strokeWidth: 8,
                color: readiness.overall >= 70 ? '#10b981' : readiness.overall >= 45 ? '#f59e0b' : '#8b5cf6',
                label: 'Readiness'
              })}
            </div>
            <div class="readiness-info">
              <div class="readiness-tag">Exam Preparedness</div>
              <h2 class="readiness-status">
                ${readiness.overall >= 80 ? '🎯 High Probability of JRF' : readiness.overall >= 60 ? '⚡ Strong Net Qualified Pace' : readiness.overall >= 40 ? '📈 Building Core Foundation' : '🌱 Early Preparation Phase'}
              </h2>
              <div class="readiness-factors">
                <span title="Question practice accuracy">Accuracy: <strong>${readiness.accuracy}%</strong></span>
                <span title="Topic syllabus coverage">Coverage: <strong>${readiness.coverageScore}%</strong></span>
                <span title="Mock tests completed">Mocks: <strong>${readiness.mocksCompleted}</strong></span>
              </div>
            </div>
          </div>

          <!-- Gamification Level Card -->
          <div class="level-card">
            <div class="level-top-row">
              <div class="level-badge-pill">Level ${level}</div>
              <div class="level-title-text">${levelTitle}</div>
              <div class="level-xp-text">${state.gamification.xp || 0} XP</div>
            </div>
            <div class="level-bar-wrap">
              ${renderProgressBar(levelProgress.percent, { color: '#ec4899', height: 6 })}
            </div>
            <div class="level-bottom-meta">
              <span>${levelProgress.xpIntoLevel} / ${levelProgress.xpNeeded} XP to Level ${level + 1}</span>
              <span class="badges-counter-tag clickable" id="btn-view-badges">🏆 ${earnedBadges.length} Badges</span>
            </div>
          </div>
        </section>

        <!-- Key Metrics 8-Grid -->
        <section class="metrics-grid">
          <div class="metric-card">
            <div class="metric-icon">📝</div>
            <div class="metric-value">${solved}</div>
            <div class="metric-label">Questions Attempted</div>
          </div>

          <div class="metric-card">
            <div class="metric-icon text-green">✓</div>
            <div class="metric-value text-green">${correct}</div>
            <div class="metric-label">Correct Answers</div>
          </div>

          <div class="metric-card">
            <div class="metric-icon text-red">✗</div>
            <div class="metric-value text-red">${wrong}</div>
            <div class="metric-label">Wrong Answers</div>
          </div>

          <div class="metric-card">
            <div class="metric-icon text-purple">🎯</div>
            <div class="metric-value">${accuracy}%</div>
            <div class="metric-label">Overall Accuracy</div>
          </div>

          <div class="metric-card">
            <div class="metric-icon">⏱️</div>
            <div class="metric-value">${studyTime}</div>
            <div class="metric-label">Study Time</div>
          </div>

          <div class="metric-card">
            <div class="metric-icon">🏆</div>
            <div class="metric-value">${avgScore}%</div>
            <div class="metric-label">Average Score</div>
          </div>

          <div class="metric-card">
            <div class="metric-icon">🔥</div>
            <div class="metric-value">${currentStreak} <span class="metric-sub">days</span></div>
            <div class="metric-label">Current Streak</div>
          </div>

          <div class="metric-card">
            <div class="metric-icon">⚡</div>
            <div class="metric-value">${bestStreak} <span class="metric-sub">days</span></div>
            <div class="metric-label">Best Streak</div>
          </div>
        </section>

        <!-- Activity Trends Charts -->
        <section class="charts-section">
          <div class="chart-card">
            <div class="chart-header">
              <div>
                <h3 class="chart-title">Daily Questions Attempted</h3>
                <p class="chart-sub">Volume trend for the last ${periodDays} days</p>
              </div>
              <span class="chart-highlight">${activityData.reduce((acc, d) => acc + d.questionsAttempted, 0)} Total</span>
            </div>
            <div class="chart-container">
              ${renderMiniBarChart(questionsChartData, { width: 340, height: 90, barColor: '#6366f1' })}
            </div>
          </div>

          ${accuracyValues.length > 1 ? `
          <div class="chart-card">
            <div class="chart-header">
              <div>
                <h3 class="chart-title">Accuracy Trend</h3>
                <p class="chart-sub">Daily precision rate</p>
              </div>
              <span class="chart-highlight text-green">${accuracy}% Avg</span>
            </div>
            <div class="chart-container sparkline-container">
              ${renderSparkline(accuracyValues, { width: 320, height: 50, color: '#10b981' })}
            </div>
          </div>
          ` : ''}

          ${mockScores.length > 0 ? `
          <div class="chart-card">
            <div class="chart-header">
              <div>
                <h3 class="chart-title">CBT Mock Test Scores</h3>
                <p class="chart-sub">${mockScores.length} test(s) completed</p>
              </div>
              <span class="chart-highlight text-purple">Latest: ${mockScores[mockScores.length - 1]}%</span>
            </div>
            <div class="chart-container sparkline-container">
              ${renderSparkline(mockScores, { width: 320, height: 50, color: '#8b5cf6' })}
            </div>
          </div>
          ` : ''}
        </section>

        <!-- Topic Mastery & Diagnosis -->
        <section class="topic-mastery-section">
          <h2 class="section-heading">🧠 Topic-wise Diagnosis</h2>

          <!-- Needs Immediate Revision Alert -->
          ${revisionTopics.length > 0 ? `
          <div class="diagnosis-box box-urgent">
            <div class="diagnosis-header">
              <span class="diag-icon">🚨</span>
              <div>
                <h4 class="diag-title">Needs Immediate Revision</h4>
                <p class="diag-sub">Topics with low accuracy or high mistake recurrence</p>
              </div>
            </div>
            <div class="diag-tags-list">
              ${revisionTopics.map(t => `
                <div class="diag-tag-pill pill-danger">
                  <span class="tag-name">${escapeHtml(t.name)}</span>
                  <span class="tag-stat">${t.accuracy}% acc · ${t.wrong} wrong</span>
                </div>
              `).join('')}
            </div>
          </div>
          ` : ''}

          <div class="mastery-columns-grid">
            <!-- Strong Areas -->
            <div class="diagnosis-box box-strong">
              <div class="diagnosis-header">
                <span class="diag-icon">💪</span>
                <div>
                  <h4 class="diag-title">Strong Areas (≥ 70%)</h4>
                  <p class="diag-sub">Topics where you have high confidence</p>
                </div>
              </div>
              ${strongTopics.length > 0 ? `
              <div class="topic-progress-list">
                ${strongTopics.map(t => `
                  <div class="topic-progress-item">
                    <div class="tp-info">
                      <span class="tp-name">${escapeHtml(t.name)}</span>
                      <span class="tp-score text-green">${t.accuracy}%</span>
                    </div>
                    ${renderProgressBar(t.accuracy, { color: '#10b981', height: 5 })}
                    <div class="tp-meta">${t.correct}/${t.attempted} correct</div>
                  </div>
                `).join('')}
              </div>
              ` : '<p class="empty-hint">Solve more topic MCQs to identify your strong areas.</p>'}
            </div>

            <!-- Weak Areas -->
            <div class="diagnosis-box box-weak">
              <div class="diagnosis-header">
                <span class="diag-icon">🎯</span>
                <div>
                  <h4 class="diag-title">Weak Areas (&lt; 60%)</h4>
                  <p class="diag-sub">Priority target for your next study sessions</p>
                </div>
              </div>
              ${weakTopics.length > 0 ? `
              <div class="topic-progress-list">
                ${weakTopics.map(t => `
                  <div class="topic-progress-item">
                    <div class="tp-info">
                      <span class="tp-name">${escapeHtml(t.name)}</span>
                      <span class="tp-score text-red">${t.accuracy}%</span>
                    </div>
                    ${renderProgressBar(t.accuracy, { color: '#ef4444', height: 5 })}
                    <div class="tp-meta">${t.wrong} mistake(s) across ${t.attempted} attempts</div>
                  </div>
                `).join('')}
              </div>
              ` : '<p class="empty-hint">Great job! No critically weak topics detected so far.</p>'}
            </div>
          </div>
        </section>

        <!-- Achievements & Badges Modal / Preview -->
        <section class="badges-section">
          <div class="section-header-flex">
            <h2 class="section-heading">🏆 Achievements &amp; Badges</h2>
            <span class="badges-count-label">${earnedBadges.length} / ${state.getBadges().length} Unlocked</span>
          </div>
          <div class="badges-grid-preview">
            ${state.getBadges().map(b => `
              <div class="badge-card ${b.unlocked ? 'unlocked' : 'locked'}" title="${b.description}">
                <div class="badge-icon">${b.icon}</div>
                <div class="badge-name">${b.title}</div>
                <div class="badge-desc">${b.description}</div>
                ${b.unlocked ? '<span class="badge-unlocked-tag">✓ Unlocked</span>' : '<span class="badge-locked-tag">🔒 Locked</span>'}
              </div>
            `).join('')}
          </div>
        </section>
      </div>
    `;

    attachHandlers();
  }

  function attachHandlers() {
    // Period buttons
    container.querySelectorAll('.btn-period').forEach(btn => {
      btn.addEventListener('click', () => {
        currentPeriod = btn.getAttribute('data-period');
        renderView();
      });
    });

    // View badges scroll
    container.querySelector('#btn-view-badges')?.addEventListener('click', () => {
      container.querySelector('.badges-section')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  renderView();
}
