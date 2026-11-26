/**
 * Pariksha Single-Page Application (SPA) Main Router & Controller
 * Manages view switching, bottom navigation bar, top app bar, and global themes.
 */

import { state } from './state.js';
import { dataLoader } from './data-loader.js';
import { pwaManager } from './utils/pwa.js';
import { renderHomeView } from './views/home-view.js';
import { renderExamsView } from './views/exams-view.js';
import { renderReaderView } from './views/reader-view.js';
import { renderMockView } from './views/mock-view.js';
import { renderResultView } from './views/result-view.js';
import { renderNotesView } from './views/notes-view.js';
import { renderSavedView } from './views/saved-view.js';
import { renderSearchView } from './views/search-view.js';
import { renderAnalyticsView } from './views/analytics-view.js';

class AppRouter {
  constructor() {
    this.currentView = null;
    this.currentParams = {};
    this.mainContainer = document.getElementById('app-main-content');
    this.bottomNav = document.getElementById('bottom-nav');
    this.topBar = document.getElementById('main-top-bar');

    this.init();
  }

  init() {
    // 1. Initialize Themes & Font Size from state
    state.applyTheme();
    state.applyFontSize();

    // 2. Setup Top Bar Actions (Theme toggle, Search toggle, Font switcher)
    this.setupTopBarActions();

    // 3. Setup Bottom Navigation Buttons
    this.setupBottomNav();

    // 4. Setup PWA Install Banner button
    document.getElementById('btn-install-pwa')?.addEventListener('click', () => {
      pwaManager.promptInstall();
    });

    // 5. Setup Hash Change Listener (Back/Forward browser buttons)
    window.addEventListener('hashchange', () => this.handleHashChange());

    // 6. Initial Route
    if (!window.location.hash) {
      window.location.hash = '#home';
    } else {
      this.handleHashChange();
    }

    // 7. Subscribe to state updates (e.g. badge counters)
    state.subscribe((event, data) => {
      if (['mistakes_updated', 'bookmarks_updated'].includes(event)) {
        this.updateNavBadges();
      }
      if (event === 'exam_changed' && data?.examId) {
        this.updateTopBarExamBadge(data.examId);
      }
    });
    this.updateNavBadges();
  }

  setupTopBarActions() {
    // Theme toggle button
    const themeBtn = document.getElementById('btn-toggle-theme');
    themeBtn?.addEventListener('click', () => {
      state.toggleTheme();
      this.updateThemeIcon();
    });
    this.updateThemeIcon();

    // Search button in top bar
    document.getElementById('btn-top-search')?.addEventListener('click', () => {
      this.navigate('search');
    });

    // Top Bar Exam Switcher Dropdown
    const examSelect = document.getElementById('top-exam-select');
    if (examSelect) {
      examSelect.value = state.settings.activeExam || 'gate';
      examSelect.addEventListener('change', async (e) => {
        const examId = e.target.value;
        const catalog = await dataLoader.loadCatalog();
        const selectedExam = catalog.exams.find(ex => ex.id === examId);
        const subId = selectedExam?.subjects?.[0]?.id || '';
        state.setActiveSubject(examId, subId);
        this.updateTopBarExamBadge(examId);
        this.handleHashChange();
      });
    }

    // Top Bar Brand Click navigates Home
    document.getElementById('top-bar-brand')?.addEventListener('click', () => {
      this.navigate('home');
    });

    this.updateTopBarExamBadge(state.settings.activeExam || 'gate');
  }

  updateTopBarExamBadge(examId) {
    const badge = document.getElementById('top-bar-exam-badge');
    const examSelect = document.getElementById('top-exam-select');
    if (badge) {
      if (examId === 'gate') badge.textContent = 'Electrical Prep';
      else if (examId === 'powergrid') badge.textContent = 'POWERGRID';
      else badge.textContent = 'UGC NET 55';
    }
    if (examSelect && examSelect.value !== examId) {
      examSelect.value = examId;
    }
  }

  updateThemeIcon() {
    const isDark = state.settings.theme === 'dark';
    const btn = document.getElementById('btn-toggle-theme');
    if (btn) {
      btn.innerHTML = isDark
        ? `<svg viewBox="0 0 24 24" class="icon-theme"><path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1z"/></svg>`
        : `<svg viewBox="0 0 24 24" class="icon-theme"><path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.9-1.9C9.28 19.67 10.6 20 12 20c4.97 0 9-4.03 9-9 0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z"/></svg>`;
      btn.setAttribute('title', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    }
  }

  setupBottomNav() {
    this.bottomNav?.querySelectorAll('.nav-tab-item').forEach(tab => {
      tab.addEventListener('click', (e) => {
        e.preventDefault();
        const route = tab.getAttribute('data-route');
        this.navigate(route);
      });
    });
  }

  updateNavBadges() {
    const mistakesCount = Object.keys(state.mistakes).length;
    const bookmarksCount = Object.keys(state.bookmarks).length;
    const totalSaved = mistakesCount + bookmarksCount;

    const badge = document.getElementById('badge-saved-count');
    if (badge) {
      if (totalSaved > 0) {
        badge.textContent = totalSaved > 99 ? '99+' : totalSaved;
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    }
  }

  navigate(viewName, params = {}) {
    this.currentParams = params;
    // Build hash query string if params exist
    let hash = `#${viewName}`;
    if (Object.keys(params).length > 0) {
      const qs = new URLSearchParams();
      for (const [k, v] of Object.entries(params)) {
        if (typeof v === 'string' || typeof v === 'number') {
          qs.set(k, v);
        }
      }
      const qsStr = qs.toString();
      if (qsStr) hash += `?${qsStr}`;
    }

    if (window.location.hash === hash) {
      this.renderCurrentRoute(viewName, params);
    } else {
      window.location.hash = hash;
    }
  }

  handleHashChange() {
    const rawHash = window.location.hash.slice(1) || 'home';
    const [viewName, queryString] = rawHash.split('?');
    const params = { ...this.currentParams };

    if (queryString) {
      const searchParams = new URLSearchParams(queryString);
      for (const [k, v] of searchParams.entries()) {
        params[k] = v;
      }
    }

    this.renderCurrentRoute(viewName || 'home', params);
  }

  async renderCurrentRoute(viewName, params = {}) {
    this.currentView = viewName;

    // Control visibility of top app bar and bottom nav
    const isMock = (viewName === 'mock');
    const isReader = (viewName === 'reader');
    const isNotes = (viewName === 'notes');
    const isFullscreenMode = isMock || isReader || isNotes;

    if (isMock) {
      document.body.classList.add('cbt-active-mode');
    } else {
      document.body.classList.remove('cbt-active-mode');
    }

    if (this.topBar) {
      this.topBar.style.display = isFullscreenMode ? 'none' : 'flex';
    }
    if (this.bottomNav) {
      this.bottomNav.style.display = isMock ? 'none' : 'flex';
    }

    // Update active tab on bottom bar
    this.bottomNav?.querySelectorAll('.nav-tab-item').forEach(btn => {
      const route = btn.getAttribute('data-route');
      btn.classList.toggle('active', route === viewName);
    });

    // Scroll to top
    window.scrollTo(0, 0);

    // Route matching
    switch (viewName) {
      case 'home':
        await renderHomeView(this.mainContainer, this);
        break;
      case 'exams':
        await renderExamsView(this.mainContainer, this, params);
        break;
      case 'reader':
        await renderReaderView(this.mainContainer, this, params);
        break;
      case 'mock':
        await renderMockView(this.mainContainer, this, params);
        break;
      case 'result':
        renderResultView(this.mainContainer, this, params);
        break;
      case 'notes':
        await renderNotesView(this.mainContainer, this, params);
        break;
      case 'saved':
        renderSavedView(this.mainContainer, this, params);
        break;
      case 'analytics':
        renderAnalyticsView(this.mainContainer, this, params);
        break;
      case 'search':
        await renderSearchView(this.mainContainer, this, params);
        break;
      default:
        await renderHomeView(this.mainContainer, this);
        break;
    }
  }
}

// Start application
window.app = new AppRouter();
