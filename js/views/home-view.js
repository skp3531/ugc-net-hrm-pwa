/**
 * Pariksha Home View
 * Features:
 * - Phase 8: Continue Learning card, Exam Readiness % ring
 * - Phase 2: AI Study Insights ("Focus Today" intelligent recommendations)
 * - Phase 10: Gamification level, XP progress bar, badges pill
 * - Phase 11: Exam Countdown widget (Days remaining, weekly & monthly goals)
 * - Daily study streak with accurately tracked calendar dots
 * - Quick access to PYQs, MCQs, Mocks, Notes, Mistakes, and Bookmarks.
 */

import { state } from '../state.js';
import { dataLoader } from '../data-loader.js';
import { getWeekDates, getDaysRemaining, escapeHtml } from '../utils/helpers.js';
import { renderRadialProgress, renderProgressBar } from '../utils/charts.js';

export async function renderHomeView(container, router) {
  const catalog = await dataLoader.loadCatalog(true);
  const activeExamId = state.settings.activeExam || 'ugc-net';
  const activeSubjectId = state.settings.activeSubject || 'hrm-code-55';

  const exam = catalog.exams.find(e => e.id === activeExamId) || catalog.exams[0];
  const subject = (exam && exam.subjects) ? (exam.subjects.find(s => s.id === activeSubjectId) || exam.subjects[0]) : null;

  const streak = state.streakData;
  const mistakesCount = Object.keys(state.mistakes).length;
  const bookmarksCount = Object.keys(state.bookmarks).length;
  const solvedCount = streak.totalQuestionsSolved || 0;
  const accuracy = state.getAccuracy();

  // Find latest PYQ, MCQ, Mock and Notes
  const pyqList = (subject && subject.categories && subject.categories.pyq) ? subject.categories.pyq : [];
  const mcqList = (subject && subject.categories && subject.categories.mcq) ? subject.categories.mcq : [];
  const mockList = (subject && subject.categories && subject.categories.mock) ? subject.categories.mock : [];
  const notesList = (subject && subject.categories && subject.categories.notes) ? subject.categories.notes : [];

  const firstPyq = pyqList.find(p => p.id === 'pyq-june-2025') || pyqList[0];
  const firstMock = mockList[0];
  const firstNote = notesList[0];
  const firstMcq = mcqList[0];

  // Phase 8: Continue Learning & Exam Readiness
  const lastActivity = state.getLastActivity();
  const readiness = state.getExamReadiness();

  // Phase 2: Focus Today recommendations
  const focusRecs = state.getFocusRecommendations();

  // Phase 10: Gamification
  const level = state.gamification.level || 1;
  const levelTitle = state.getLevelTitle();
  const levelProgress = state.getLevelProgress();
  const badges = state.getBadges().filter(b => b.unlocked);

  // Phase 11: Exam Countdown
  const targetExamDate = state.settings.examDate || '2026-06-15';
  const daysLeft = getDaysRemaining(targetExamDate);
  const weekly = state.getWeeklyProgress();
  const monthly = state.getMonthlyProgress();

  const topicChips = exam?.id === 'powergrid'
    ? [
        { label: 'CEA Regulations 2010', query: 'CEA Regulations' },
        { label: 'HVDC & GIS Milestones', query: 'HVDC' },
        { label: 'VSC vs LCC Technology', query: 'VSC' },
        { label: 'ESG & Net Zero 2047', query: 'Net Zero' },
        { label: 'RoW Clearances', query: 'Right of Way' },
        { label: 'ISO 55001 Asset Mgmt', query: 'ISO 55001' }
      ]
    : exam?.id === 'gate'
    ? [
        { label: 'Electromagnetic Theory', query: 'Electromagnetic' },
        { label: 'Vector Analysis', query: 'Vector' },
        { label: 'Electrostatics', query: 'Electrostatics' },
        { label: 'Electrical Machines', query: 'Electrical Machines' },
        { label: 'Power Systems', query: 'Power Systems' },
        { label: 'Electric Circuits', query: 'Electric Circuits' },
        { label: 'Power Electronics', query: 'Power Electronics' },
        { label: 'Engineering Mathematics', query: 'Engineering Mathematics' },
        { label: 'Control Systems', query: 'Control Systems' },
        { label: 'Signals & Systems', query: 'Signals & Systems' }
      ]
    : [
        { label: 'Factories Act 1948', query: 'Factories Act' },
        { label: '4 Labour Codes 2019-20', query: 'Code on Wages' },
        { label: 'Industrial Disputes Act', query: 'Industrial Disputes' },
        { label: 'OB Theorists & Models', query: 'Theorist' },
        { label: 'Trade Unions Act 1926', query: 'Trade Unions' }
      ];

  container.innerHTML = `
    <div class="view-home animate-fade-in">
      <!-- Target Examination Switcher Bar (Quick 1-Tap Switch) -->
      <section class="home-exam-switcher-bar">
        <div class="exam-switcher-header">
          <span class="exam-switcher-label">Target Examination:</span>
          <span class="active-badge" style="font-size: 11px; font-weight: 700; color: #e11d48;">Active: ${exam ? exam.badge : 'GATE 2026'}</span>
        </div>
        <div class="exam-switcher-pills">
          ${catalog.exams.map(e => `
            <button type="button" class="home-exam-pill ${e.id === activeExamId ? 'active' : ''}" data-exam-id="${e.id}">
              <span class="pill-icon">${e.icon || '🎓'}</span>
              <span>${e.name}</span>
              ${e.id === 'gate' ? '<span class="pill-new-tag">NEW 2026</span>' : ''}
            </button>
          `).join('')}
        </div>
      </section>

      <!-- Top Streak & Gamification Level Banner -->
      <section class="home-gamification-strip">
        <div class="user-level-pill clickable" id="strip-goto-analytics" title="View Gamification & Analytics">
          <div class="level-badge-avatar">Lv.${level}</div>
          <div class="level-info-mini">
            <span class="level-title-mini">${levelTitle}</span>
            <div class="xp-mini-bar">
              ${renderProgressBar(levelProgress.percent, { color: '#8b5cf6', height: 4 })}
            </div>
          </div>
          <span class="badges-pill-mini">🏆 ${badges.length}</span>
        </div>

        <div class="streak-flame-pill clickable" id="strip-goto-streak" title="Daily study streak">
          <span class="flame-emoji">🔥</span>
          <span class="streak-num">${streak.currentStreak}d</span>
        </div>
      </section>

      <!-- Exam Countdown & Readiness Widget (Phase 11 & Phase 8) -->
      <section class="home-countdown-widget">
        <div class="countdown-main">
          <div class="countdown-days-box">
            <span class="days-big">${daysLeft != null && daysLeft >= 0 ? daysLeft : '—'}</span>
            <span class="days-label">Days to Exam</span>
          </div>
          <div class="countdown-target-info">
            <div class="target-exam-name">${exam ? exam.name : 'UGC NET'} (June 2026 Cycle)</div>
            <div class="target-sub-text">Readiness: <strong>${readiness.overall}%</strong> · ${readiness.overall >= 70 ? 'High Confidence' : readiness.overall >= 40 ? 'On Track' : 'Needs Practice'}</div>
            <div class="goals-mini-row">
              <span title="Weekly target">Week: <strong>${weekly.completed}/${weekly.goal}</strong> Qs</span>
              <span title="Monthly target">Month: <strong>${monthly.completed}/${monthly.goal}</strong> Qs</span>
            </div>
          </div>
          <div class="countdown-ring">
            ${renderRadialProgress(readiness.overall, {
              size: 54,
              strokeWidth: 5,
              color: readiness.overall >= 70 ? '#10b981' : '#8b5cf6'
            })}
          </div>
        </div>
      </section>

      <!-- Phase 8: Continue Learning Card -->
      ${lastActivity ? `
      <section class="home-continue-section">
        <div class="continue-learning-card" id="card-continue-learning">
          <div class="continue-icon">⏯️</div>
          <div class="continue-info">
            <div class="continue-tag">CONTINUE LEARNING</div>
            <h3 class="continue-title">${lastActivity.paperId.replace(/^data\/.*\//, '').replace(/\.json$/, '').replace(/-/g, ' ').toUpperCase()}</h3>
            <div class="continue-meta">
              <span>${Object.keys(lastActivity.answers || {}).length} Answered</span>
              <span>·</span>
              <span>Page ${lastActivity.lastPage || 1}</span>
            </div>
          </div>
          <button type="button" class="btn-resume-cta" id="btn-resume-learning">Resume →</button>
        </div>
      </section>
      ` : ''}

      <!-- Top Streak & Daily Target Card -->
      <section class="home-streak-card">
        <div class="streak-header">
          <div class="streak-flame-box">
            <span class="flame-emoji">🔥</span>
            <div>
              <div class="streak-title">${streak.currentStreak} Day Study Streak</div>
              <div class="streak-subtitle">${streak.currentStreak > 1 ? 'Keep the momentum going strong!' : 'Start your daily preparation habit!'}</div>
            </div>
          </div>
          <div class="streak-badge-pill">Best: ${streak.bestStreak || streak.currentStreak}d</div>
        </div>

        <!-- Weekly Activity Dots (Accurately Tracked) -->
        <div class="streak-week-track">
          ${renderStreakDots(streak.studyDays)}
        </div>
      </section>

      <!-- Phase 2: AI Study Insights ("Focus Today") -->
      ${focusRecs.length > 0 ? `
      <section class="home-focus-section">
        <div class="section-header-flex">
          <h2 class="section-heading">🎯 Focus Today</h2>
          <span class="focus-pill-tag">AI Study Insights</span>
        </div>
        <div class="focus-cards-scroll">
          ${focusRecs.map(rec => `
            <div class="focus-rec-card clickable" data-action="focus-rec" data-type="${rec.type}" data-title="${escapeHtml(rec.title)}">
              <div class="focus-card-icon">${rec.icon}</div>
              <div class="focus-card-body">
                <div class="focus-rec-title">${escapeHtml(rec.title)}</div>
                <div class="focus-rec-msg">${escapeHtml(rec.message)}</div>
              </div>
              <div class="focus-card-arrow">→</div>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <!-- Active Exam Selector Hero -->
      <section class="exam-hero-card">
        <div class="exam-hero-header">
          <div class="exam-pill-tag">${exam ? exam.badge : 'CBT Exam'}</div>
          <button type="button" class="btn-switch-exam" id="btn-switch-exam">
            <span>Change Exam</span>
            <svg viewBox="0 0 20 20" class="icon-swap"><path d="M5 8l5-5 5 5H5zm10 4l-5 5-5-5h10z"/></svg>
          </button>
        </div>

        <h1 class="exam-title">${subject ? subject.name : 'UGC NET HRM'}</h1>
        <p class="exam-desc">${subject ? subject.description : 'Paper II Subject Core'}</p>

        <!-- Quick Stats Pill Row -->
        <div class="stats-pills-grid">
          <div class="stat-pill-item clickable" id="pill-goto-analytics-solved">
            <span class="stat-value">${solvedCount}</span>
            <span class="stat-label">Solved</span>
          </div>
          <div class="stat-pill-item clickable" id="pill-goto-analytics-acc">
            <span class="stat-value">${accuracy}%</span>
            <span class="stat-label">Accuracy</span>
          </div>
          <div class="stat-pill-item clickable" id="pill-goto-mistakes">
            <span class="stat-value text-red">${mistakesCount}</span>
            <span class="stat-label">Mistakes ⚠️</span>
          </div>
          <div class="stat-pill-item clickable" id="pill-goto-bookmarks">
            <span class="stat-value text-gold">${bookmarksCount}</span>
            <span class="stat-label">Bookmarks ⭐</span>
          </div>
        </div>
      </section>

      <!-- Solved PYQ Papers Section -->
      ${pyqList.length > 0 ? `
      <section class="home-actions-section">
        <div class="section-header-flex">
          <h2 class="section-heading">Previous Year Solved Papers (100 Qs)</h2>
          <button type="button" class="btn-text-link" id="btn-see-all-pyqs">View All (${pyqList.length}) →</button>
        </div>
        
        <div class="action-card-grid">
          ${pyqList.map((pyq, idx) => `
            <div class="action-hero-card pyq-hero clickable" data-action="open-pyq" data-file="${pyq.file}" data-title="${pyq.title}">
              <div class="card-icon-badge pyq-badge">📑</div>
              <div class="card-info">
                <div class="card-tag-row">
                  <span class="card-tag">${pyq.id.includes('dec') ? '🔥 LATEST EXAM' : 'PREVIOUS EXAM'}</span>
                  <span class="card-sub-pill">${pyq.totalQuestions || 100} Questions</span>
                </div>
                <h3 class="card-title">${pyq.title}</h3>
                <p class="card-sub">${pyq.subtitle || '100% Solved with Explanations'}</p>
              </div>
              <div class="card-arrow">→</div>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <!-- CBT Mock & Revision Section -->
      <section class="home-actions-section">
        <h2 class="section-heading">${exam?.id === 'powergrid' ? 'POWERGRID CBT Simulator & Standards' : 'CBT Simulator & Revision'}</h2>
        
        <div class="action-card-grid">
          <!-- Timed Mock Test Card -->
          ${firstMock ? `
            <div class="action-hero-card mock-hero clickable" id="card-start-mock">
              <div class="card-icon-badge mock-badge">⏱️</div>
              <div class="card-info">
                <span class="card-tag">${exam?.badge || 'CBT Simulator'}</span>
                <h3 class="card-title">${firstMock.title}</h3>
                <p class="card-sub">Timed ${firstMock.durationMinutes} Mins · ${firstMock.totalQuestions} Questions · +${firstMock.marksPerQuestion || 2} / -${firstMock.negativeMarks || 0}</p>
              </div>
              <div class="card-arrow">→</div>
            </div>
          ` : ''}

          <!-- High-Yield Revision Notes Card -->
          ${firstNote ? `
            <div class="action-hero-card notes-hero clickable" id="card-start-notes">
              <div class="card-icon-badge notes-badge">📖</div>
              <div class="card-info">
                <span class="card-tag">Master Revision Notes</span>
                <h3 class="card-title">${firstNote.title}</h3>
                <p class="card-sub">${firstNote.subtitle || 'High-Yield Comparison Tables & Cheat Sheet'}</p>
              </div>
              <div class="card-arrow">→</div>
            </div>
          ` : ''}

          <!-- Topic Practice Card -->
          ${firstMcq ? `
            <div class="action-hero-card pyq-hero clickable" id="card-start-mcq">
              <div class="card-icon-badge" style="background: rgba(14, 165, 233, 0.15); color: #0284c7;">📝</div>
              <div class="card-info">
                <span class="card-tag">Topic-wise Practice</span>
                <h3 class="card-title">${firstMcq.title}</h3>
                <p class="card-sub">Interactive MCQs · ${firstMcq.totalQuestions} Questions · Instant Explanations</p>
              </div>
              <div class="card-arrow">→</div>
            </div>
          ` : ''}
        </div>
      </section>

      <!-- Quick Revision Topics -->
      <section class="home-topics-section">
        <div class="section-header-flex">
          <h2 class="section-heading">High-Yield ${exam ? exam.name : 'Competitive'} Topics</h2>
          <button type="button" class="btn-text-link" id="btn-see-all-exams">Browse All →</button>
        </div>

        <div class="topic-chips-scroll">
          ${topicChips.map(chip => `
            <div class="topic-chip clickable" data-search="${chip.query}">
              <span class="chip-dot"></span> ${chip.label}
            </div>
          `).join('')}
        </div>
      </section>
    </div>
  `;

  // Attach event handlers
  container.querySelectorAll('.home-exam-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const examId = btn.getAttribute('data-exam-id');
      const selectedExam = catalog.exams.find(e => e.id === examId);
      const subId = selectedExam?.subjects?.[0]?.id || '';
      state.setActiveSubject(examId, subId);
      const topSelect = document.getElementById('top-exam-select');
      if (topSelect) topSelect.value = examId;
      const topBadge = document.getElementById('top-bar-exam-badge');
      if (topBadge) {
        if (examId === 'gate') topBadge.textContent = 'GATE EE 2026';
        else if (examId === 'powergrid') topBadge.textContent = 'POWERGRID';
        else topBadge.textContent = 'UGC NET 55';
      }
      renderHomeView(container, router);
    });
  });

  document.getElementById('btn-switch-exam')?.addEventListener('click', () => {
    router.navigate('exams');
  });

  document.getElementById('btn-see-all-exams')?.addEventListener('click', () => {
    router.navigate('exams');
  });

  document.getElementById('btn-see-all-pyqs')?.addEventListener('click', () => {
    router.navigate('exams', { tab: 'pyq' });
  });

  // Resume learning click
  const resumeHandler = () => {
    if (lastActivity) {
      router.navigate('reader', {
        file: lastActivity.paperId,
        mode: 'practice',
        page: lastActivity.lastPage || 1
      });
    }
  };
  document.getElementById('card-continue-learning')?.addEventListener('click', resumeHandler);
  document.getElementById('btn-resume-learning')?.addEventListener('click', (e) => {
    e.stopPropagation();
    resumeHandler();
  });

  // Gamification & Analytics shortcuts
  document.getElementById('strip-goto-analytics')?.addEventListener('click', () => {
    router.navigate('analytics');
  });
  document.getElementById('strip-goto-streak')?.addEventListener('click', () => {
    router.navigate('analytics');
  });
  document.getElementById('pill-goto-analytics-solved')?.addEventListener('click', () => {
    router.navigate('analytics');
  });
  document.getElementById('pill-goto-analytics-acc')?.addEventListener('click', () => {
    router.navigate('analytics');
  });

  // Focus recommendations action
  container.querySelectorAll('[data-action="focus-rec"]').forEach(card => {
    card.addEventListener('click', () => {
      const type = card.getAttribute('data-type');
      const title = card.getAttribute('data-title');
      if (type === 'revision_due' || type === 'mistake_concentration') {
        router.navigate('saved', { tab: 'mistakes' });
      } else {
        router.navigate('search', { query: title });
      }
    });
  });

  // Attach click for all PYQ cards - Default to 'study' mode (direct answers revealed)
  container.querySelectorAll('[data-action="open-pyq"]').forEach(card => {
    card.addEventListener('click', () => {
      const file = card.getAttribute('data-file');
      const title = card.getAttribute('data-title');
      router.navigate('reader', { file, title, mode: 'study' });
    });
  });

  document.getElementById('card-start-mock')?.addEventListener('click', () => {
    if (firstMock) {
      router.navigate('mock', { file: firstMock.file, title: firstMock.title });
    }
  });

  document.getElementById('card-start-notes')?.addEventListener('click', () => {
    if (firstNote) {
      router.navigate('notes', { file: firstNote.file, title: firstNote.title });
    }
  });

  document.getElementById('card-start-mcq')?.addEventListener('click', () => {
    if (firstMcq) {
      router.navigate('reader', { file: firstMcq.file, title: firstMcq.title, mode: 'practice' });
    }
  });

  document.getElementById('pill-goto-mistakes')?.addEventListener('click', () => {
    router.navigate('saved', { tab: 'mistakes' });
  });

  document.getElementById('pill-goto-bookmarks')?.addEventListener('click', () => {
    router.navigate('saved', { tab: 'bookmarks' });
  });

  // Topic search chips
  container.querySelectorAll('.topic-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const term = chip.getAttribute('data-search');
      router.navigate('search', { query: term });
    });
  });
}

function renderStreakDots(studyDays = []) {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const weekDates = getWeekDates();
  const today = new Date();
  const currentDayOfWeek = (today.getDay() + 6) % 7; // Monday = 0

  return days.map((dayLabel, idx) => {
    const dateStr = weekDates[idx];
    const isStudied = Array.isArray(studyDays) && studyDays.includes(dateStr);
    const isToday = idx === currentDayOfWeek;
    const isFuture = idx > currentDayOfWeek;

    return `
      <div class="week-day-col ${isToday ? 'is-today' : ''} ${isFuture ? 'is-future' : ''}">
        <span class="day-letter">${dayLabel}</span>
        <div class="day-dot ${isStudied ? 'active' : ''}">
          ${isStudied ? '✓' : ''}
        </div>
      </div>
    `;
  }).join('');
}
