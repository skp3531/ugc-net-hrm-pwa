/**
 * Pariksha Home View
 * Features: Daily study streak, quick stats ring, exam/subject hero, resume buttons,
 * quick access to PYQs, MCQs, Mocks, Notes, Mistakes, and Bookmarks.
 */

import { state } from '../state.js';
import { dataLoader } from '../data-loader.js';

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
  const accuracy = solvedCount > 0 ? Math.round((streak.totalCorrect / solvedCount) * 100) : 0;

  // Find latest PYQ and Mock (prioritizing full 100-Q June 2025 paper)
  const pyqList = (subject && subject.categories && subject.categories.pyq) ? subject.categories.pyq : [];
  const mockList = (subject && subject.categories && subject.categories.mock) ? subject.categories.mock : [];
  const notesList = (subject && subject.categories && subject.categories.notes) ? subject.categories.notes : [];

  const firstPyq = pyqList.find(p => p.id === 'pyq-june-2025') || pyqList[0];
  const firstMock = mockList[0];
  const firstNote = notesList[0];

  container.innerHTML = `
    <div class="view-home animate-fade-in">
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
          <div class="streak-badge-pill">Daily Goal</div>
        </div>

        <!-- Weekly Activity Dots -->
        <div class="streak-week-track">
          ${renderStreakDots(streak.studyDays)}
        </div>
      </section>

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
          <div class="stat-pill-item">
            <span class="stat-value">${solvedCount}</span>
            <span class="stat-label">Solved</span>
          </div>
          <div class="stat-pill-item">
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

      <!-- CBT Mock & Revision Section -->
      <section class="home-actions-section">
        <h2 class="section-heading">NTA CBT Simulator &amp; Revision</h2>
        
        <div class="action-card-grid">
          <!-- Timed Mock Test Card -->
          ${firstMock ? `
            <div class="action-hero-card mock-hero clickable" id="card-start-mock">
              <div class="card-icon-badge mock-badge">⏱️</div>
              <div class="card-info">
                <span class="card-tag">NTA Computer Based Test</span>
                <h3 class="card-title">${firstMock.title}</h3>
                <p class="card-sub">Timed ${firstMock.durationMinutes} Mins · ${firstMock.totalQuestions} Questions · +2 / 0</p>
              </div>
              <div class="card-arrow">→</div>
            </div>
          ` : ''}

          <!-- High-Yield Revision Notes Card -->
          ${firstNote ? `
            <div class="action-hero-card notes-hero clickable" id="card-start-notes">
              <div class="card-icon-badge notes-badge">📖</div>
              <div class="card-info">
                <span class="card-tag">Statutory Cheat Sheet</span>
                <h3 class="card-title">${firstNote.title}</h3>
                <p class="card-sub">4 Labour Codes Comparison Tables &amp; Theorists Matrix</p>
              </div>
              <div class="card-arrow">→</div>
            </div>
          ` : ''}
        </div>
      </section>

      <!-- Quick Revision Topics -->
      <section class="home-topics-section">
        <div class="section-header-flex">
          <h2 class="section-heading">High-Yield UGC NET Topics</h2>
          <button type="button" class="btn-text-link" id="btn-see-all-exams">Browse All →</button>
        </div>

        <div class="topic-chips-scroll">
          <div class="topic-chip clickable" data-search="Factories Act">
            <span class="chip-dot"></span> Factories Act 1948
          </div>
          <div class="topic-chip clickable" data-search="Code on Wages">
            <span class="chip-dot"></span> 4 Labour Codes 2019-20
          </div>
          <div class="topic-chip clickable" data-search="Industrial Disputes">
            <span class="chip-dot"></span> Industrial Disputes Act
          </div>
          <div class="topic-chip clickable" data-search="Theorist">
            <span class="chip-dot"></span> OB Theorists &amp; Models
          </div>
          <div class="topic-chip clickable" data-search="Trade Unions">
            <span class="chip-dot"></span> Trade Unions Act 1926
          </div>
        </div>
      </section>
    </div>
  `;

  // Attach event handlers
  document.getElementById('btn-switch-exam')?.addEventListener('click', () => {
    router.navigate('exams');
  });

  document.getElementById('btn-see-all-exams')?.addEventListener('click', () => {
    router.navigate('exams');
  });

  document.getElementById('btn-see-all-pyqs')?.addEventListener('click', () => {
    router.navigate('exams', { tab: 'pyq' });
  });

  // Attach click for all PYQ cards
  container.querySelectorAll('[data-action="open-pyq"]').forEach(card => {
    card.addEventListener('click', () => {
      const file = card.getAttribute('data-file');
      const title = card.getAttribute('data-title');
      router.navigate('reader', { file, title, mode: 'practice' });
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
  const today = new Date();
  const currentDayOfWeek = (today.getDay() + 6) % 7; // Monday = 0

  return days.map((dayLabel, idx) => {
    const isPastOrToday = idx <= currentDayOfWeek;
    const isToday = idx === currentDayOfWeek;
    return `
      <div class="week-day-col ${isToday ? 'is-today' : ''}">
        <span class="day-letter">${dayLabel}</span>
        <div class="day-dot ${isPastOrToday ? 'active' : ''}">
          ${isPastOrToday ? '✓' : ''}
        </div>
      </div>
    `;
  }).join('');
}
