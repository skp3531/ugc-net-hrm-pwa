/**
 * State Management & LocalStorage Persistence
 * Handles theme, font size, daily streaks, mistake notebook, bookmarks, and mock test history.
 */

const STORAGE_KEYS = {
  SETTINGS: 'pariksha_settings_v1',
  STREAK: 'pariksha_streak_v1',
  MISTAKES: 'pariksha_mistakes_v1',
  BOOKMARKS: 'pariksha_bookmarks_v1',
  PROGRESS: 'pariksha_progress_v1',
  MOCK_HISTORY: 'pariksha_mock_history_v1',
  ACTIVE_MOCK: 'pariksha_active_mock_v1'
};

class AppState {
  constructor() {
    this.listeners = new Set();
    this.loadState();
    this.updateDailyStreak();
  }

  loadState() {
    // 1. Settings (Theme, Font Size, Active Exam)
    this.settings = this.getStorage(STORAGE_KEYS.SETTINGS, {
      theme: 'light',
      fontSize: 'md',
      activeExam: 'ugc-net',
      activeSubject: 'hrm-code-55',
      haptics: true
    });
    // Ensure default day mode unless user explicitly toggled/saved their preference
    if (!this.settings.theme || !this.settings.userSetTheme) {
      this.settings.theme = 'light';
    }

    // 2. Daily Streak & Stats
    this.streakData = this.getStorage(STORAGE_KEYS.STREAK, {
      currentStreak: 1,
      lastActiveDate: null,
      totalQuestionsSolved: 0,
      totalCorrect: 0,
      totalWrong: 0,
      studyDays: []
    });

    // 3. Mistake Notebook (auto-collected weak questions)
    this.mistakes = this.getStorage(STORAGE_KEYS.MISTAKES, {});

    // 4. Bookmarks & Personal Notes
    this.bookmarks = this.getStorage(STORAGE_KEYS.BOOKMARKS, {});

    // 5. Paper Practice Progress
    this.progress = this.getStorage(STORAGE_KEYS.PROGRESS, {});

    // 6. Mock Tests History
    this.mockHistory = this.getStorage(STORAGE_KEYS.MOCK_HISTORY, []);

    // 7. Active Mock Session (if resuming)
    this.activeMock = this.getStorage(STORAGE_KEYS.ACTIVE_MOCK, null);
  }

  getStorage(key, defaultValue) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.warn(`Error reading localStorage for ${key}`, e);
      return defaultValue;
    }
  }

  setStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn(`Error writing localStorage for ${key}`, e);
    }
  }

  subscribe(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  notify(event, payload) {
    for (const listener of this.listeners) {
      listener(event, payload);
    }
  }

  // --- Theme & Font Settings ---
  setTheme(theme) {
    this.settings.theme = theme;
    this.settings.userSetTheme = true;
    this.setStorage(STORAGE_KEYS.SETTINGS, this.settings);
    this.applyTheme();
    this.notify('settings_changed', this.settings);
  }

  toggleTheme() {
    const next = this.settings.theme === 'dark' ? 'light' : 'dark';
    this.setTheme(next);
  }

  setFontSize(size) {
    if (['sm', 'md', 'lg'].includes(size)) {
      this.settings.fontSize = size;
      this.setStorage(STORAGE_KEYS.SETTINGS, this.settings);
      this.applyFontSize();
      this.notify('settings_changed', this.settings);
    }
  }

  applyTheme() {
    const root = document.documentElement;
    if (this.settings.theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
  }

  applyFontSize() {
    const root = document.documentElement;
    root.setAttribute('data-font-size', this.settings.fontSize || 'md');
  }

  setActiveSubject(examId, subjectId) {
    this.settings.activeExam = examId;
    this.settings.activeSubject = subjectId;
    this.setStorage(STORAGE_KEYS.SETTINGS, this.settings);
    this.notify('exam_changed', { examId, subjectId });
  }

  // --- Daily Streak Tracking ---
  updateDailyStreak() {
    const today = new Date().toISOString().split('T')[0];
    const streak = this.streakData;

    if (!streak.lastActiveDate) {
      streak.currentStreak = 1;
      streak.lastActiveDate = today;
      streak.studyDays = [today];
    } else if (streak.lastActiveDate !== today) {
      const last = new Date(streak.lastActiveDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr - last) / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        streak.currentStreak += 1;
      } else if (diffDays > 1) {
        streak.currentStreak = 1; // Streak broken, restart
      }

      streak.lastActiveDate = today;
      if (!streak.studyDays.includes(today)) {
        streak.studyDays.push(today);
      }
    }

    this.setStorage(STORAGE_KEYS.STREAK, streak);
    this.notify('streak_updated', streak);
  }

  recordAnswer({ isCorrect, question, paperId, selectedOption }) {
    this.streakData.totalQuestionsSolved += 1;
    if (isCorrect) {
      this.streakData.totalCorrect += 1;
      // If was previously in mistake notebook, mark count or allow user to remove
      if (this.mistakes[question.id]) {
        this.mistakes[question.id].mastered = true;
        this.mistakes[question.id].lastCorrectAt = new Date().toISOString();
        this.setStorage(STORAGE_KEYS.MISTAKES, this.mistakes);
      }
    } else {
      this.streakData.totalWrong += 1;
      // Auto-collect into Mistake Notebook
      this.addMistake({
        question,
        paperId,
        userAnswer: selectedOption,
        timestamp: new Date().toISOString()
      });
    }

    this.updateDailyStreak();
    this.setStorage(STORAGE_KEYS.STREAK, this.streakData);
    this.notify('stats_updated', this.streakData);
  }

  // --- Mistake Notebook ---
  addMistake({ question, paperId, userAnswer, timestamp }) {
    const qId = question.id;
    const existing = this.mistakes[qId];

    this.mistakes[qId] = {
      id: qId,
      question,
      paperId,
      userAnswer,
      timestamp,
      attempts: (existing ? existing.attempts : 0) + 1,
      mastered: false
    };

    this.setStorage(STORAGE_KEYS.MISTAKES, this.mistakes);
    this.notify('mistakes_updated', this.mistakes);
  }

  removeMistake(qId) {
    if (this.mistakes[qId]) {
      delete this.mistakes[qId];
      this.setStorage(STORAGE_KEYS.MISTAKES, this.mistakes);
      this.notify('mistakes_updated', this.mistakes);
    }
  }

  clearAllMistakes() {
    this.mistakes = {};
    this.setStorage(STORAGE_KEYS.MISTAKES, this.mistakes);
    this.notify('mistakes_updated', this.mistakes);
  }

  // --- Bookmarks & Personal Notes ---
  toggleBookmark(question, paperId) {
    const qId = question.id;
    if (this.bookmarks[qId]) {
      delete this.bookmarks[qId];
      this.setStorage(STORAGE_KEYS.BOOKMARKS, this.bookmarks);
      this.notify('bookmarks_updated', this.bookmarks);
      return false;
    } else {
      this.bookmarks[qId] = {
        id: qId,
        question,
        paperId,
        savedAt: new Date().toISOString(),
        personalNote: ''
      };
      this.setStorage(STORAGE_KEYS.BOOKMARKS, this.bookmarks);
      this.notify('bookmarks_updated', this.bookmarks);
      return true;
    }
  }

  isBookmarked(qId) {
    return !!this.bookmarks[qId];
  }

  updateBookmarkNote(qId, noteText) {
    if (this.bookmarks[qId]) {
      this.bookmarks[qId].personalNote = noteText.trim();
      this.setStorage(STORAGE_KEYS.BOOKMARKS, this.bookmarks);
      this.notify('bookmarks_updated', this.bookmarks);
    }
  }

  // --- Paper Progress (Practice/Study) ---
  savePaperProgress(paperId, progressData) {
    this.progress[paperId] = {
      ...(this.progress[paperId] || {}),
      ...progressData,
      lastUpdated: new Date().toISOString()
    };
    this.setStorage(STORAGE_KEYS.PROGRESS, this.progress);
    this.notify('progress_updated', { paperId, progress: this.progress[paperId] });
  }

  getPaperProgress(paperId) {
    return this.progress[paperId] || null;
  }

  // --- Active Mock Test & History ---
  saveActiveMock(mockData) {
    this.activeMock = mockData;
    this.setStorage(STORAGE_KEYS.ACTIVE_MOCK, mockData);
  }

  clearActiveMock() {
    this.activeMock = null;
    localStorage.removeItem(STORAGE_KEYS.ACTIVE_MOCK);
  }

  recordMockResult(result) {
    this.mockHistory.unshift(result);
    // Keep last 30 mock results
    if (this.mockHistory.length > 30) {
      this.mockHistory.pop();
    }
    this.setStorage(STORAGE_KEYS.MOCK_HISTORY, this.mockHistory);
    this.clearActiveMock();
    this.notify('mock_history_updated', this.mockHistory);
  }
}

export const state = new AppState();
