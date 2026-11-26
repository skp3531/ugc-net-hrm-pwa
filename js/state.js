/**
 * State Management & LocalStorage Persistence
 * Handles theme, font size, daily streaks, mistake notebook, bookmarks,
 * mock test history, gamification, spaced repetition, topic stats,
 * activity log, learning paths, and exam countdown.
 */

import { getToday, daysBetween, hoursBetween } from './utils/helpers.js';

const STORAGE_KEYS = {
  SETTINGS: 'pariksha_settings_v1',
  STREAK: 'pariksha_streak_v1',
  MISTAKES: 'pariksha_mistakes_v1',
  BOOKMARKS: 'pariksha_bookmarks_v1',
  PROGRESS: 'pariksha_progress_v1',
  MOCK_HISTORY: 'pariksha_mock_history_v1',
  ACTIVE_MOCK: 'pariksha_active_mock_v1',
  GAMIFICATION: 'pariksha_gamification_v1',
  TOPIC_STATS: 'pariksha_topic_stats_v1',
  ACTIVITY_LOG: 'pariksha_activity_log_v1',
  LEARNING_PATH: 'pariksha_learning_path_v1'
};

// --- Gamification Constants ---
const XP_CORRECT = 10;
const XP_ATTEMPT = 2;
const XP_MOCK_COMPLETE = 25;
const XP_STREAK_DAY = 5;
const XP_PER_LEVEL = 100;

const LEVEL_TITLES = [
  { min: 1, max: 5, title: 'Beginner' },
  { min: 6, max: 10, title: 'Scholar' },
  { min: 11, max: 20, title: 'Expert' },
  { min: 21, max: 30, title: 'Master' },
  { min: 31, max: Infinity, title: 'Legend' }
];

const BADGE_DEFINITIONS = [
  { id: 'first_quiz', name: 'First Steps', icon: '🎯', desc: 'Complete your first quiz', check: (s) => s.streakData.totalQuestionsSolved >= 1 },
  { id: 'solve_100', name: 'Century', icon: '💯', desc: 'Solve 100 questions', check: (s) => s.streakData.totalQuestionsSolved >= 100 },
  { id: 'solve_500', name: 'Scholar', icon: '📚', desc: 'Solve 500 questions', check: (s) => s.streakData.totalQuestionsSolved >= 500 },
  { id: 'solve_1000', name: 'Grandmaster', icon: '🏆', desc: 'Solve 1000 questions', check: (s) => s.streakData.totalQuestionsSolved >= 1000 },
  { id: 'streak_7', name: 'Week Warrior', icon: '🔥', desc: '7-day study streak', check: (s) => s.streakData.bestStreak >= 7 },
  { id: 'streak_30', name: 'Monthly Master', icon: '⚡', desc: '30-day study streak', check: (s) => s.streakData.bestStreak >= 30 },
  { id: 'mock_first', name: 'Test Taker', icon: '⏱️', desc: 'Complete a mock test', check: (s) => s.mockHistory.length >= 1 },
  { id: 'mock_5', name: 'Mock Champion', icon: '🏅', desc: 'Complete 5 mock tests', check: (s) => s.mockHistory.length >= 5 },
  { id: 'accuracy_90', name: 'Sharpshooter', icon: '🎯', desc: 'Achieve 90%+ accuracy in a mock', check: (s) => s.mockHistory.some(m => m.accuracy >= 90) },
  { id: 'perfect_mock', name: 'Perfectionist', icon: '💎', desc: '100% accuracy in a mock', check: (s) => s.mockHistory.some(m => m.accuracy === 100) },
  { id: 'bookmark_10', name: 'Collector', icon: '⭐', desc: 'Bookmark 10 questions', check: (s) => Object.keys(s.bookmarks).length >= 10 },
  { id: 'mastered_10', name: 'Conqueror', icon: '👑', desc: 'Master 10 questions', check: (s) => Object.values(s.mistakes).filter(m => m.status === 'mastered').length >= 10 }
];

// --- Mistake Status Constants ---
const MISTAKE_STATUS = {
  NEW: 'new',
  LEARNING: 'learning',
  IMPROVING: 'improving',
  STRONG: 'strong',
  MASTERED: 'mastered'
};

class AppState {
  constructor() {
    this.listeners = new Set();
    this._sessionStart = Date.now();
    this.loadState();
    this.updateDailyStreak();
    this._startStudyTimer();
  }

  loadState() {
    // 1. Settings
    this.settings = this.getStorage(STORAGE_KEYS.SETTINGS, {
      theme: 'light',
      fontSize: 'md',
      activeExam: 'gate',
      activeSubject: 'gate-ee',
      haptics: true,
      examDate: null,
      weeklyGoal: 50,
      monthlyGoal: 200
    });
    try {
      if (!localStorage.getItem('pariksha_exam_v2_gate')) {
        this.settings.activeExam = 'gate';
        this.settings.activeSubject = 'gate-ee';
        localStorage.setItem('pariksha_exam_v2_gate', 'true');
        this.setStorage(STORAGE_KEYS.SETTINGS, this.settings);
      }
    } catch (e) {}
    if (!this.settings.theme || !this.settings.userSetTheme) {
      this.settings.theme = 'light';
    }

    // 2. Daily Streak & Stats
    this.streakData = this.getStorage(STORAGE_KEYS.STREAK, {
      currentStreak: 1,
      bestStreak: 1,
      lastActiveDate: null,
      totalQuestionsSolved: 0,
      totalCorrect: 0,
      totalWrong: 0,
      studyDays: [],
      totalStudyTimeSeconds: 0
    });
    // Migration: add bestStreak if missing
    if (this.streakData.bestStreak === undefined) {
      this.streakData.bestStreak = this.streakData.currentStreak || 1;
    }
    if (this.streakData.totalStudyTimeSeconds === undefined) {
      this.streakData.totalStudyTimeSeconds = 0;
    }

    // 3. Mistake Notebook
    this.mistakes = this.getStorage(STORAGE_KEYS.MISTAKES, {});
    // Migration: add new fields to existing mistakes
    for (const qId of Object.keys(this.mistakes)) {
      const m = this.mistakes[qId];
      if (m.status === undefined) m.status = MISTAKE_STATUS.NEW;
      if (m.wrongAttempts === undefined) m.wrongAttempts = m.attempts || 1;
      if (m.correctAttempts === undefined) m.correctAttempts = 0;
      if (m.consecutiveCorrect === undefined) m.consecutiveCorrect = 0;
      if (m.nextReviewDate === undefined) m.nextReviewDate = null;
      if (m.lastAttemptDate === undefined) m.lastAttemptDate = m.timestamp || null;
    }

    // 4. Bookmarks & Personal Notes
    this.bookmarks = this.getStorage(STORAGE_KEYS.BOOKMARKS, {});

    // 5. Paper Practice Progress
    this.progress = this.getStorage(STORAGE_KEYS.PROGRESS, {});

    // 6. Mock Tests History
    this.mockHistory = this.getStorage(STORAGE_KEYS.MOCK_HISTORY, []);

    // 7. Active Mock Session
    this.activeMock = this.getStorage(STORAGE_KEYS.ACTIVE_MOCK, null);

    // 8. Gamification
    this.gamification = this.getStorage(STORAGE_KEYS.GAMIFICATION, {
      xp: 0,
      level: 1,
      badges: [],
      lastXPGain: null
    });

    // 9. Topic Stats (per-topic analytics)
    this.topicStats = this.getStorage(STORAGE_KEYS.TOPIC_STATS, {});

    // 10. Activity Log (daily)
    this.activityLog = this.getStorage(STORAGE_KEYS.ACTIVITY_LOG, {});

    // 11. Learning Path Progress
    this.learningPath = this.getStorage(STORAGE_KEYS.LEARNING_PATH, {});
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

  // ========== Theme & Font Settings ==========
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
    try { localStorage.setItem('pariksha_user_selected_exam', 'true'); } catch (e) {}
    this.setStorage(STORAGE_KEYS.SETTINGS, this.settings);
    this.notify('exam_changed', { examId, subjectId });
  }

  setExam(examId, subjectId) {
    return this.setActiveSubject(examId, subjectId);
  }

  // ========== Exam Countdown ==========
  setExamDate(dateStr) {
    this.settings.examDate = dateStr;
    this.setStorage(STORAGE_KEYS.SETTINGS, this.settings);
    this.notify('settings_changed', this.settings);
  }

  setWeeklyGoal(goal) {
    this.settings.weeklyGoal = goal;
    this.setStorage(STORAGE_KEYS.SETTINGS, this.settings);
    this.notify('settings_changed', this.settings);
  }

  setMonthlyGoal(goal) {
    this.settings.monthlyGoal = goal;
    this.setStorage(STORAGE_KEYS.SETTINGS, this.settings);
    this.notify('settings_changed', this.settings);
  }

  // ========== Study Time Tracking ==========
  _startStudyTimer() {
    this._sessionStart = Date.now();
    // Save study time every 30 seconds
    this._studyInterval = setInterval(() => {
      this._flushStudyTime();
    }, 30000);
    // Also flush on page visibility change
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this._flushStudyTime();
      else this._sessionStart = Date.now();
    });
    window.addEventListener('beforeunload', () => this._flushStudyTime());
  }

  _flushStudyTime() {
    if (!this._sessionStart) return;
    const elapsed = Math.floor((Date.now() - this._sessionStart) / 1000);
    if (elapsed > 0 && elapsed < 3600) { // sanity: max 1 hour per flush
      this.streakData.totalStudyTimeSeconds = (this.streakData.totalStudyTimeSeconds || 0) + elapsed;
      const today = getToday();
      if (!this.activityLog[today]) {
        this.activityLog[today] = { questionsAttempted: 0, correct: 0, wrong: 0, studyTimeSeconds: 0, testsCompleted: 0 };
      }
      this.activityLog[today].studyTimeSeconds = (this.activityLog[today].studyTimeSeconds || 0) + elapsed;
      this.setStorage(STORAGE_KEYS.STREAK, this.streakData);
      this.setStorage(STORAGE_KEYS.ACTIVITY_LOG, this.activityLog);
    }
    this._sessionStart = Date.now();
  }

  // ========== Daily Streak Tracking ==========
  updateDailyStreak() {
    const today = getToday();
    const streak = this.streakData;

    if (!streak.lastActiveDate) {
      streak.currentStreak = 1;
      streak.lastActiveDate = today;
      streak.studyDays = [today];
    } else if (streak.lastActiveDate !== today) {
      const diffDays = daysBetween(streak.lastActiveDate, today);
      if (diffDays === 1) {
        streak.currentStreak += 1;
      } else if (diffDays > 1) {
        streak.currentStreak = 1;
      }
      streak.lastActiveDate = today;
      if (!streak.studyDays.includes(today)) {
        streak.studyDays.push(today);
      }
    }

    // Track best streak
    if (streak.currentStreak > (streak.bestStreak || 0)) {
      streak.bestStreak = streak.currentStreak;
    }

    this.setStorage(STORAGE_KEYS.STREAK, streak);
    this.notify('streak_updated', streak);

    // Award streak XP
    this._awardXP(XP_STREAK_DAY, 'daily_streak');
  }

  // ========== Record Answer (Central) ==========
  recordAnswer({ isCorrect, question, paperId, selectedOption, skipDuplicate = false }) {
    const qId = question.id;

    // Prevent duplicate recording for same question in same session
    if (skipDuplicate) {
      const prog = this.progress[paperId];
      if (prog && prog._answeredThisSession && prog._answeredThisSession[qId]) {
        return; // Already recorded this answer in current session
      }
    }

    // Track per-session answered questions
    if (!this.progress[paperId]) this.progress[paperId] = {};
    if (!this.progress[paperId]._answeredThisSession) this.progress[paperId]._answeredThisSession = {};
    this.progress[paperId]._answeredThisSession[qId] = true;
    this.setStorage(STORAGE_KEYS.PROGRESS, this.progress);

    this.streakData.totalQuestionsSolved += 1;

    // Update topic stats
    const topic = question.topic || 'General';
    if (!this.topicStats[topic]) {
      this.topicStats[topic] = { totalAttempted: 0, correct: 0, wrong: 0, lastPracticed: null };
    }
    this.topicStats[topic].totalAttempted++;
    this.topicStats[topic].lastPracticed = new Date().toISOString();

    // Update daily activity log
    const today = getToday();
    if (!this.activityLog[today]) {
      this.activityLog[today] = { questionsAttempted: 0, correct: 0, wrong: 0, studyTimeSeconds: 0, testsCompleted: 0 };
    }
    this.activityLog[today].questionsAttempted++;

    if (isCorrect) {
      this.streakData.totalCorrect += 1;
      this.topicStats[topic].correct++;
      this.activityLog[today].correct++;
      this._awardXP(XP_CORRECT, 'correct_answer');

      // Update mistake notebook if question was previously wrong
      if (this.mistakes[qId]) {
        const m = this.mistakes[qId];
        m.correctAttempts = (m.correctAttempts || 0) + 1;
        m.consecutiveCorrect = (m.consecutiveCorrect || 0) + 1;
        m.lastAttemptDate = new Date().toISOString();
        m.lastCorrectAt = new Date().toISOString();

        // Update status based on consecutive correct answers
        if (m.consecutiveCorrect >= 3) {
          m.status = MISTAKE_STATUS.MASTERED;
          m.mastered = true;
          m.nextReviewDate = null; // No more reviews needed
        } else if (m.consecutiveCorrect >= 2) {
          m.status = MISTAKE_STATUS.STRONG;
          m.nextReviewDate = this._calculateNextReview(m);
        } else if (m.correctAttempts >= 1) {
          m.status = MISTAKE_STATUS.IMPROVING;
          m.nextReviewDate = this._calculateNextReview(m);
        }

        this.setStorage(STORAGE_KEYS.MISTAKES, this.mistakes);
      }
    } else {
      this.streakData.totalWrong += 1;
      this.topicStats[topic].wrong++;
      this.activityLog[today].wrong++;
      this._awardXP(XP_ATTEMPT, 'attempt');

      // Auto-collect into Mistake Notebook with enhanced tracking
      this._addMistakeEnhanced({
        question,
        paperId,
        userAnswer: selectedOption,
        timestamp: new Date().toISOString()
      });
    }

    this.updateDailyStreak();
    this.setStorage(STORAGE_KEYS.STREAK, this.streakData);
    this.setStorage(STORAGE_KEYS.TOPIC_STATS, this.topicStats);
    this.setStorage(STORAGE_KEYS.ACTIVITY_LOG, this.activityLog);
    this._checkBadges();
    this.notify('stats_updated', this.streakData);
  }

  // ========== Spaced Repetition ==========
  _calculateNextReview(mistake) {
    const now = new Date();
    const wrongCount = mistake.wrongAttempts || 1;
    const correctCount = mistake.consecutiveCorrect || 0;

    if (correctCount >= 3) return null; // Mastered

    let hoursUntilNext;
    if (wrongCount >= 3) {
      hoursUntilNext = 12; // Wrong 3+ times: show after 12 hours
    } else if (wrongCount >= 2) {
      hoursUntilNext = 24; // Wrong twice: show next day
    } else {
      hoursUntilNext = 72; // Wrong once: show after 3 days
    }

    // Increase interval for each consecutive correct
    if (correctCount >= 2) hoursUntilNext *= 3;
    else if (correctCount >= 1) hoursUntilNext *= 2;

    const next = new Date(now.getTime() + hoursUntilNext * 60 * 60 * 1000);
    return next.toISOString();
  }

  getDueForReview() {
    const now = new Date().toISOString();
    return Object.values(this.mistakes).filter(m => {
      if (m.status === MISTAKE_STATUS.MASTERED) return false;
      if (!m.nextReviewDate) return true; // New items always due
      return m.nextReviewDate <= now;
    }).sort((a, b) => {
      // Priority: items with more wrong attempts first
      return (b.wrongAttempts || 0) - (a.wrongAttempts || 0);
    });
  }

  getMasteredCount() {
    return Object.values(this.mistakes).filter(m => m.status === MISTAKE_STATUS.MASTERED).length;
  }

  getPendingReviewCount() {
    return Object.values(this.mistakes).filter(m =>
      m.status !== MISTAKE_STATUS.MASTERED && m.nextReviewDate && m.nextReviewDate > new Date().toISOString()
    ).length;
  }

  // ========== Mistake Notebook (Enhanced) ==========
  _addMistakeEnhanced({ question, paperId, userAnswer, timestamp }) {
    const qId = question.id;
    const existing = this.mistakes[qId];

    if (existing) {
      existing.wrongAttempts = (existing.wrongAttempts || 0) + 1;
      existing.attempts = (existing.attempts || 0) + 1;
      existing.consecutiveCorrect = 0; // Reset on wrong answer
      existing.userAnswer = userAnswer;
      existing.timestamp = timestamp;
      existing.lastAttemptDate = timestamp;
      existing.mastered = false;

      // Update status
      if (existing.wrongAttempts >= 3) {
        existing.status = MISTAKE_STATUS.LEARNING;
      } else if (existing.correctAttempts > 0) {
        existing.status = MISTAKE_STATUS.LEARNING;
      } else {
        existing.status = MISTAKE_STATUS.NEW;
      }

      // Calculate next review
      existing.nextReviewDate = this._calculateNextReview(existing);
    } else {
      this.mistakes[qId] = {
        id: qId,
        question,
        paperId,
        userAnswer,
        timestamp,
        attempts: 1,
        wrongAttempts: 1,
        correctAttempts: 0,
        consecutiveCorrect: 0,
        mastered: false,
        status: MISTAKE_STATUS.NEW,
        nextReviewDate: this._calculateNextReview({ wrongAttempts: 1, consecutiveCorrect: 0 }),
        lastAttemptDate: timestamp
      };
    }

    this.setStorage(STORAGE_KEYS.MISTAKES, this.mistakes);
    this.notify('mistakes_updated', this.mistakes);
  }

  // Legacy addMistake for backward compatibility
  addMistake({ question, paperId, userAnswer, timestamp }) {
    this._addMistakeEnhanced({ question, paperId, userAnswer, timestamp });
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

  getMistakesByStatus(status) {
    return Object.values(this.mistakes).filter(m => m.status === status);
  }

  getMistakesByFilter(filter) {
    const all = Object.values(this.mistakes);
    switch (filter) {
      case 'new': return all.filter(m => m.status === MISTAKE_STATUS.NEW);
      case 'weak': return all.filter(m => [MISTAKE_STATUS.NEW, MISTAKE_STATUS.LEARNING].includes(m.status));
      case 'improving': return all.filter(m => [MISTAKE_STATUS.IMPROVING, MISTAKE_STATUS.STRONG].includes(m.status));
      case 'mastered': return all.filter(m => m.status === MISTAKE_STATUS.MASTERED);
      default: return all;
    }
  }

  // ========== Bookmarks & Personal Notes ==========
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

  searchBookmarks(query) {
    if (!query || !query.trim()) return Object.values(this.bookmarks);
    const q = query.trim().toLowerCase();
    return Object.values(this.bookmarks).filter(b => {
      const qText = (b.question.text || b.question.question || '').toLowerCase();
      const note = (b.personalNote || '').toLowerCase();
      const topic = (b.question.topic || '').toLowerCase();
      return qText.includes(q) || note.includes(q) || topic.includes(q);
    });
  }

  getBookmarksByTopic(topic) {
    if (!topic || topic === 'all') return Object.values(this.bookmarks);
    return Object.values(this.bookmarks).filter(b => (b.question.topic || 'General') === topic);
  }

  getBookmarkTopics() {
    const set = new Set();
    for (const b of Object.values(this.bookmarks)) {
      set.add(b.question.topic || 'General');
    }
    return Array.from(set).sort();
  }

  // ========== Paper Progress ==========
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

  // ========== Active Mock Test & History ==========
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
    if (this.mockHistory.length > 30) {
      this.mockHistory.pop();
    }
    this.setStorage(STORAGE_KEYS.MOCK_HISTORY, this.mockHistory);
    this.clearActiveMock();

    // Update activity log
    const today = getToday();
    if (!this.activityLog[today]) {
      this.activityLog[today] = { questionsAttempted: 0, correct: 0, wrong: 0, studyTimeSeconds: 0, testsCompleted: 0 };
    }
    this.activityLog[today].testsCompleted = (this.activityLog[today].testsCompleted || 0) + 1;
    this.setStorage(STORAGE_KEYS.ACTIVITY_LOG, this.activityLog);

    // Award XP for mock completion
    this._awardXP(XP_MOCK_COMPLETE, 'mock_complete');
    this._checkBadges();

    this.notify('mock_history_updated', this.mockHistory);
  }

  // ========== Gamification ==========
  _awardXP(amount, reason) {
    this.gamification.xp = (this.gamification.xp || 0) + amount;
    this.gamification.lastXPGain = { amount, reason, at: new Date().toISOString() };

    // Calculate level
    const newLevel = Math.floor(this.gamification.xp / XP_PER_LEVEL) + 1;
    const leveledUp = newLevel > (this.gamification.level || 1);
    this.gamification.level = newLevel;

    this.setStorage(STORAGE_KEYS.GAMIFICATION, this.gamification);

    if (leveledUp) {
      this.notify('level_up', { level: newLevel, title: this.getLevelTitle() });
    }
  }

  getLevelTitle() {
    const level = this.gamification.level || 1;
    const tier = LEVEL_TITLES.find(t => level >= t.min && level <= t.max) || LEVEL_TITLES[0];
    return tier.title;
  }

  getLevelProgress() {
    const xp = this.gamification.xp || 0;
    const currentLevelXP = ((this.gamification.level || 1) - 1) * XP_PER_LEVEL;
    const progressInLevel = xp - currentLevelXP;
    return Math.min(100, Math.round((progressInLevel / XP_PER_LEVEL) * 100));
  }

  _checkBadges() {
    const earned = this.gamification.badges || [];
    let newBadge = null;

    for (const badge of BADGE_DEFINITIONS) {
      if (!earned.includes(badge.id) && badge.check(this)) {
        earned.push(badge.id);
        newBadge = badge;
      }
    }

    if (newBadge) {
      this.gamification.badges = earned;
      this.setStorage(STORAGE_KEYS.GAMIFICATION, this.gamification);
      this.notify('badge_earned', newBadge);
    }
  }

  getBadges() {
    const earned = this.gamification.badges || [];
    return BADGE_DEFINITIONS.map(b => ({
      ...b,
      earned: earned.includes(b.id)
    }));
  }

  // ========== Learning Path ==========
  updateLearningPath(topicId, step, completed) {
    if (!this.learningPath[topicId]) {
      this.learningPath[topicId] = { notes: false, mcq: false, pyq: false, mock: false };
    }
    this.learningPath[topicId][step] = completed;
    this.setStorage(STORAGE_KEYS.LEARNING_PATH, this.learningPath);
    this.notify('learning_path_updated', this.learningPath);
  }

  getTopicLearningProgress(topicId) {
    const path = this.learningPath[topicId] || { notes: false, mcq: false, pyq: false, mock: false };
    const steps = ['notes', 'mcq', 'pyq', 'mock'];
    const completed = steps.filter(s => path[s]).length;
    return { ...path, completedSteps: completed, totalSteps: 4, percentage: Math.round((completed / 4) * 100) };
  }

  // ========== Analytics Helpers ==========
  getAccuracy() {
    const total = this.streakData.totalCorrect + this.streakData.totalWrong;
    if (total === 0) return 0;
    return Math.round((this.streakData.totalCorrect / total) * 100);
  }

  getAverageScore() {
    if (this.mockHistory.length === 0) return 0;
    const sum = this.mockHistory.reduce((acc, m) => acc + (m.score || 0), 0);
    return Math.round(sum / this.mockHistory.length);
  }

  getWeakTopics(limit = 5) {
    return Object.entries(this.topicStats)
      .filter(([_, s]) => s.totalAttempted >= 2)
      .map(([name, s]) => ({
        name,
        accuracy: s.totalAttempted > 0 ? Math.round((s.correct / s.totalAttempted) * 100) : 0,
        ...s
      }))
      .sort((a, b) => a.accuracy - b.accuracy)
      .slice(0, limit);
  }

  getStrongTopics(limit = 5) {
    return Object.entries(this.topicStats)
      .filter(([_, s]) => s.totalAttempted >= 2)
      .map(([name, s]) => ({
        name,
        accuracy: s.totalAttempted > 0 ? Math.round((s.correct / s.totalAttempted) * 100) : 0,
        ...s
      }))
      .sort((a, b) => b.accuracy - a.accuracy)
      .slice(0, limit);
  }

  getTopicsNeedingRevision() {
    return Object.entries(this.topicStats)
      .filter(([_, s]) => s.totalAttempted >= 2)
      .map(([name, s]) => ({
        name,
        accuracy: s.totalAttempted > 0 ? Math.round((s.correct / s.totalAttempted) * 100) : 0,
        ...s
      }))
      .filter(t => t.accuracy < 50)
      .sort((a, b) => a.accuracy - b.accuracy);
  }

  getFocusRecommendations() {
    const recs = [];
    const weakTopics = this.getWeakTopics(3);
    const dueReview = this.getDueForReview();
    const mistakeTopics = {};

    // Analyze mistakes by topic
    Object.values(this.mistakes).forEach(m => {
      if (m.status !== MISTAKE_STATUS.MASTERED) {
        const topic = m.question.topic || 'General';
        mistakeTopics[topic] = (mistakeTopics[topic] || 0) + 1;
      }
    });

    // Recommend based on weak topics
    weakTopics.forEach(t => {
      recs.push({
        type: 'weak_topic',
        priority: 'high',
        icon: '🎯',
        title: t.name,
        message: `Accuracy ${t.accuracy}% — needs focused practice`,
        accuracy: t.accuracy
      });
    });

    // Recommend based on due reviews
    if (dueReview.length > 0) {
      recs.unshift({
        type: 'revision_due',
        priority: 'urgent',
        icon: '🔄',
        title: 'Spaced Revision Due',
        message: `${dueReview.length} question(s) due for revision today`,
        count: dueReview.length
      });
    }

    // Recommend based on mistake concentration
    const topMistakeTopic = Object.entries(mistakeTopics).sort((a, b) => b[1] - a[1])[0];
    if (topMistakeTopic && topMistakeTopic[1] >= 3) {
      recs.push({
        type: 'mistake_concentration',
        priority: 'medium',
        icon: '⚠️',
        title: topMistakeTopic[0],
        message: `${topMistakeTopic[1]} unresolved mistakes — revise these first`,
        count: topMistakeTopic[1]
      });
    }

    return recs.slice(0, 5);
  }

  getExamReadiness() {
    const accuracy = this.getAccuracy();
    const totalSolved = this.streakData.totalQuestionsSolved;
    const mockScores = this.mockHistory.map(m => m.accuracy || 0);
    const avgMockAccuracy = mockScores.length > 0 ? mockScores.reduce((a, b) => a + b, 0) / mockScores.length : 0;

    // Coverage score (how many topics practiced)
    const topicCount = Object.keys(this.topicStats).length;
    const coverageScore = Math.min(100, topicCount * 15); // ~7 topics = 100%

    // Quantity score (questions attempted)
    const quantityScore = Math.min(100, Math.round(totalSolved / 3)); // 300 qs = 100%

    // Weighted readiness
    const readiness = Math.round(
      accuracy * 0.35 +
      avgMockAccuracy * 0.3 +
      coverageScore * 0.2 +
      quantityScore * 0.15
    );

    return {
      overall: Math.min(100, readiness),
      accuracy,
      avgMockAccuracy: Math.round(avgMockAccuracy),
      coverageScore,
      quantityScore,
      totalSolved,
      mocksCompleted: this.mockHistory.length
    };
  }

  getActivityForPeriod(days) {
    const result = [];
    const today = new Date();
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      result.push({
        date: dateStr,
        ...(this.activityLog[dateStr] || { questionsAttempted: 0, correct: 0, wrong: 0, studyTimeSeconds: 0, testsCompleted: 0 })
      });
    }
    return result;
  }

  getLastActivity() {
    // Find most recent paper progress
    let latest = null;
    let latestTime = null;

    for (const [paperId, prog] of Object.entries(this.progress)) {
      if (prog.lastUpdated) {
        if (!latestTime || prog.lastUpdated > latestTime) {
          latestTime = prog.lastUpdated;
          latest = { paperId, ...prog };
        }
      }
    }
    return latest;
  }

  getWeeklyProgress() {
    const activity = this.getActivityForPeriod(7);
    return activity.reduce((sum, d) => sum + d.questionsAttempted, 0);
  }

  getMonthlyProgress() {
    const activity = this.getActivityForPeriod(30);
    return activity.reduce((sum, d) => sum + d.questionsAttempted, 0);
  }
}

export const state = new AppState();
export { MISTAKE_STATUS, BADGE_DEFINITIONS, LEVEL_TITLES };
