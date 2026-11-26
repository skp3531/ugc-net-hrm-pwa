/**
 * Pariksha NTA-Style CBT Mock Test Engine
 * Full-fidelity Indian Computer Based Test simulator:
 * - Live countdown timer with auto-submit
 * - Authentic Question Palette with official NTA status badges:
 *   Green = Answered, Red = Not Answered, Purple = Marked for Review, Grey = Not Visited
 * - Action controls: Clear Response, Mark for Review & Next, Save & Next, Prev
 * - Submit confirmation modal with summary counters
 * - Recovery if browser refreshed
 */

import { state } from '../state.js';
import { dataLoader } from '../data-loader.js';
import { renderQuestionCard, triggerMathTypeset, checkNatCorrectness } from '../utils/renderer.js';

export async function renderMockView(container, router, params = {}) {
  let defaultMockFile = 'data/gate/ee/mock-gate-2026-ee.json';
  if (state.settings.activeExam === 'ugc-net') {
    defaultMockFile = 'data/ugc-net/hrm-code-55/mock-test-1.json';
  } else if (state.settings.activeExam === 'powergrid') {
    defaultMockFile = 'data/powergrid/mock-powergrid-standards.json';
  }
  const filePath = params.file || defaultMockFile;

  container.innerHTML = `
    <div class="view-loading">
      <div class="spinner"></div>
      <p>Initializing NTA CBT Exam Interface...</p>
    </div>
  `;

  let mockData;
  try {
    mockData = await dataLoader.loadPaper(filePath);
  } catch (err) {
    container.innerHTML = `
      <div class="empty-state-card">
        <span class="empty-icon">⚠️</span>
        <h3>Could not load Mock Test</h3>
        <p>${err.message}</p>
        <button type="button" class="btn-primary" id="btn-mock-fail-back">← Go Back</button>
      </div>
    `;
    container.querySelector('#btn-mock-fail-back')?.addEventListener('click', () => router.navigate('exams'));
    return;
  }

  const questions = mockData.questions || [];
  const totalQuestions = questions.length;
  const totalSeconds = (mockData.durationMinutes || 40) * 60;

  // Question state map:
  // responses[qId] = { answer: 'A'|null, status: 'not_visited'|'not_answered'|'answered'|'marked'|'marked_answered' }
  const responses = {};
  questions.forEach((q, idx) => {
    responses[q.id] = {
      answer: null,
      status: idx === 0 ? 'not_answered' : 'not_visited'
    };
  });

  // Check if we can resume an existing mock session
  const activeSession = state.activeMock;
  let timeRemaining = totalSeconds;
  let currentIndex = 0;

  if (activeSession && activeSession.paperId === (mockData.paperId || filePath)) {
    if (activeSession.timeRemaining && activeSession.timeRemaining > 0) {
      timeRemaining = activeSession.timeRemaining;
    }
    if (activeSession.responses) {
      Object.assign(responses, activeSession.responses);
    }
    if (activeSession.currentIndex !== undefined) {
      currentIndex = activeSession.currentIndex;
    }
  }

  let timerInterval = null;
  let isPaletteOpen = false;

  function getPaletteStats() {
    let answered = 0;
    let notAnswered = 0;
    let marked = 0;
    let markedAnswered = 0;
    let notVisited = 0;

    Object.values(responses).forEach(r => {
      if (r.status === 'answered') answered++;
      else if (r.status === 'not_answered') notAnswered++;
      else if (r.status === 'marked_answered') markedAnswered++;
      else if (r.status === 'marked') marked++;
      else notVisited++;
    });

    return { answered, notAnswered, marked, markedAnswered, notVisited };
  }

  function persistSession() {
    state.saveActiveMock({
      paperId: mockData.paperId || filePath,
      timeRemaining,
      responses,
      currentIndex
    });
  }

  function formatTime(seconds) {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) {
      return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function renderInterface() {
    const currentQ = questions[currentIndex];
    const currentResp = responses[currentQ.id];
    const stats = getPaletteStats();

    container.innerHTML = `
      <div class="view-nta-mock animate-fade-in">
        <!-- NTA CBT Header Bar -->
        <header class="cbt-header">
          <div class="cbt-header-left">
            <span class="cbt-badge">NTA CBT</span>
            <div class="cbt-exam-name" title="${mockData.title}">
              <strong>UGC NET Code 55</strong> · ${mockData.title}
            </div>
          </div>

          <div class="cbt-header-center">
            <div class="cbt-timer-box ${timeRemaining < 300 ? 'timer-danger' : timeRemaining < 600 ? 'timer-warning' : ''}" id="cbt-timer-box" title="Remaining Test Time">
              <span class="timer-icon">⏱️</span>
              <span class="timer-label">Time Left:</span>
              <span class="timer-digits" id="cbt-timer-display">${formatTime(timeRemaining)}</span>
            </div>
          </div>

          <div class="cbt-header-right">
            <button type="button" class="btn-palette-toggle" id="btn-toggle-palette" aria-label="Open Question Palette">
              <span class="palette-icon">▦</span>
              <span class="palette-text">Palette (${stats.answered}/${totalQuestions})</span>
            </button>
            <button type="button" class="btn-submit-test" id="btn-open-submit">
              Submit Test
            </button>
          </div>
        </header>

        <!-- NTA Exam Metadata Sub-Header -->
        <div class="cbt-sub-bar">
          <div class="sub-bar-left">
            <span class="cbt-section-tag">Section: Paper II (Subject Core - Labour Welfare / HRM)</span>
          </div>
          <div class="sub-bar-right">
            <span class="cbt-mark-scheme">Marking: <strong>+2.00</strong> for Correct, <strong>0.00</strong> for Wrong</span>
            <span class="cbt-lang-chip">Language: <strong>English</strong></span>
          </div>
        </div>

        <!-- Main CBT Layout (Two-column on Desktop, Responsive Drawer on Mobile) -->
        <div class="cbt-layout-container">
          <!-- Main Question Area -->
          <main class="cbt-question-area" id="cbt-question-area">
            <!-- Question Render Card -->
            <div class="cbt-card-wrap">
              ${renderQuestionCard(currentQ, currentIndex, {
                mode: 'mock',
                userAnswer: currentResp.answer,
                paperId: mockData.paperId || filePath,
                totalQuestions
              })}
            </div>

            <!-- Bottom CBT Navigation Toolbar -->
            <footer class="cbt-bottom-toolbar">
              <div class="toolbar-left">
                <button type="button" class="btn-cbt btn-clear" id="btn-cbt-clear" title="Clear chosen answer for this question">
                  Clear Response
                </button>
                <button type="button" class="btn-cbt btn-prev" id="btn-cbt-prev" ${currentIndex === 0 ? 'disabled' : ''} title="Go to previous question">
                  ← Previous
                </button>
                <button type="button" class="btn-cbt btn-next" id="btn-cbt-next" ${currentIndex === totalQuestions - 1 ? 'disabled' : ''} title="Go to next question">
                  Next →
                </button>
              </div>

              <div class="toolbar-right">
                <button type="button" class="btn-cbt btn-review" id="btn-cbt-review" title="Mark for review and go to next question">
                  Mark for Review
                </button>
                <button type="button" class="btn-cbt btn-save-mark" id="btn-cbt-save-mark" title="Save chosen answer and mark for review">
                  Save &amp; Mark for Review
                </button>
                <button type="button" class="btn-cbt btn-save-next" id="btn-cbt-save-next" title="Save answer and go to next question">
                  Save &amp; Next →
                </button>
              </div>
            </footer>
          </main>

          <!-- Backdrop overlay for mobile palette -->
          <div class="cbt-palette-backdrop ${isPaletteOpen ? 'active' : ''}" id="cbt-palette-backdrop"></div>

          <!-- NTA Question Palette Sidebar / Drawer -->
          <aside class="cbt-palette-drawer ${isPaletteOpen ? 'open' : ''}" id="cbt-palette-drawer">
            <!-- Candidate Profile Card in NTA Style -->
            <div class="cbt-candidate-card">
              <div class="cbt-avatar">👤</div>
              <div class="candidate-meta">
                <div class="cand-name">UGC NET Aspirant</div>
                <div class="cand-sub">Roll No: 250550198 · Subject Code 55</div>
              </div>
            </div>

            <div class="palette-drawer-header">
              <div class="palette-drawer-title">
                <span>Question Palette</span>
                <span class="palette-sub">Total: ${totalQuestions} Questions</span>
              </div>
              <button type="button" class="btn-close-palette" id="btn-close-palette" aria-label="Close Palette">✕</button>
            </div>

            <!-- NTA Official Legend Badges (5 Standard States) -->
            <div class="palette-legend-grid">
              <div class="legend-item" title="Questions answered">
                <span class="legend-badge answered">${stats.answered}</span>
                <span class="legend-text">Answered</span>
              </div>
              <div class="legend-item" title="Answered & marked for review (will be evaluated)">
                <span class="legend-badge marked_answered">${stats.markedAnswered}</span>
                <span class="legend-text">Answered &amp; Review</span>
              </div>
              <div class="legend-item" title="Questions visited but not answered">
                <span class="legend-badge not-answered">${stats.notAnswered}</span>
                <span class="legend-text">Not Answered</span>
              </div>
              <div class="legend-item" title="Questions marked for review (not answered)">
                <span class="legend-badge marked">${stats.marked}</span>
                <span class="legend-text">Review</span>
              </div>
              <div class="legend-item" title="Questions not yet visited">
                <span class="legend-badge not-visited">${stats.notVisited}</span>
                <span class="legend-text">Not Visited</span>
              </div>
            </div>

            <!-- Palette Numbers Grid -->
            <div class="palette-grid-scroll">
              <div class="palette-numbers-grid">
                ${questions.map((q, idx) => {
                  const r = responses[q.id];
                  const isCurrent = idx === currentIndex;
                  return `
                    <button type="button" class="palette-num-btn ${r.status} ${isCurrent ? 'current-active' : ''}" data-index="${idx}" title="Jump to Question ${idx + 1}">
                      ${idx + 1}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Palette Footer Submit -->
            <div class="palette-drawer-footer">
              <button type="button" class="btn-cbt-submit-drawer" id="btn-drawer-submit">
                ✓ Submit Entire Test
              </button>
            </div>
          </aside>
        </div>

        <!-- Submit Confirmation Modal -->
        <div class="cbt-modal-overlay hidden" id="cbt-submit-modal">
          <div class="cbt-modal-card animate-scale-up">
            <div class="cbt-modal-header">
              <h3 class="modal-title">Confirm Test Submission</h3>
              <button type="button" class="btn-modal-close" id="btn-cancel-modal">✕</button>
            </div>
            <div class="cbt-modal-body">
              <p class="modal-warning-text">Are you sure you want to finish and submit your test? Once submitted, your score and detailed analytics will be generated.</p>
              
              <div class="submit-summary-table">
                <div class="summary-row">
                  <span>Total Questions:</span>
                  <strong>${totalQuestions}</strong>
                </div>
                <div class="summary-row text-green">
                  <span>Answered:</span>
                  <strong>${stats.answered}</strong>
                </div>
                <div class="summary-row text-purple">
                  <span>Answered &amp; Marked for Review:</span>
                  <strong>${stats.markedAnswered}</strong>
                </div>
                <div class="summary-row text-red">
                  <span>Not Answered:</span>
                  <strong>${stats.notAnswered}</strong>
                </div>
                <div class="summary-row text-purple">
                  <span>Marked for Review:</span>
                  <strong>${stats.marked}</strong>
                </div>
                <div class="summary-row text-muted">
                  <span>Not Visited:</span>
                  <strong>${stats.notVisited}</strong>
                </div>
              </div>
            </div>
            <div class="cbt-modal-footer">
              <button type="button" class="btn-cbt-resume" id="btn-resume-test">Resume Test</button>
              <button type="button" class="btn-cbt-final-submit" id="btn-final-submit">Yes, Submit Now</button>
            </div>
          </div>
        </div>
      </div>
    `;

    attachHandlers();
    triggerMathTypeset(container);
  }

  function startTimer() {
    if (timerInterval) clearInterval(timerInterval);

    timerInterval = setInterval(() => {
      timeRemaining--;

      // Update timer element directly to prevent DOM re-renders every second
      const display = document.getElementById('cbt-timer-display');
      if (display) {
        display.textContent = formatTime(timeRemaining);
      }

      const timerBox = document.getElementById('cbt-timer-box');
      if (timerBox) {
        if (timeRemaining < 300) {
          timerBox.className = 'cbt-timer-box timer-danger';
        } else if (timeRemaining < 600) {
          timerBox.className = 'cbt-timer-box timer-warning';
        }
      }

      // Periodically persist active state
      if (timeRemaining % 10 === 0) {
        state.saveActiveMock({
          paperId: mockData.paperId || filePath,
          timeRemaining,
          responses,
          currentIndex
        });
      }

      // Auto submit when time runs out
      if (timeRemaining <= 0) {
        clearInterval(timerInterval);
        submitTest();
      }
    }, 1000);
  }

  function attachHandlers() {
    const currentQ = questions[currentIndex];
    const currentResp = responses[currentQ.id];
    const qType = (currentQ.type || '').toLowerCase();

    // 1. Option selection (MCQ vs MSQ)
    container.querySelectorAll('.option-row').forEach(row => {
      row.addEventListener('click', () => {
        const key = row.getAttribute('data-key');
        if (qType === 'msq') {
          let selected = Array.isArray(currentResp.answer)
            ? [...currentResp.answer]
            : (currentResp.answer ? [currentResp.answer] : []);
          if (selected.includes(key)) {
            selected = selected.filter(k => k !== key);
          } else {
            selected.push(key);
          }
          selected.sort();
          currentResp.answer = selected.length > 0 ? selected : null;
          currentResp.status = selected.length > 0 ? 'answered' : 'not_answered';
          row.classList.toggle('is-selected', selected.includes(key));
        } else {
          currentResp.answer = key;
          currentResp.status = 'answered';
          container.querySelectorAll('.option-row').forEach(r => r.classList.remove('is-selected'));
          row.classList.add('is-selected');
        }

        state.saveActiveMock({
          paperId: mockData.paperId || filePath,
          timeRemaining,
          responses,
          currentIndex
        });
      });
    });

    // NAT Input Field Listener
    const natInput = container.querySelector(`#nat-input-${currentQ.id}`);
    if (natInput) {
      natInput.addEventListener('input', (e) => {
        const val = e.target.value.trim();
        currentResp.answer = val.length > 0 ? val : null;
        currentResp.status = val.length > 0 ? 'answered' : 'not_answered';
        state.saveActiveMock({
          paperId: mockData.paperId || filePath,
          timeRemaining,
          responses,
          currentIndex
        });
      });
    }

    // 2. Clear Response button
    container.querySelector('#btn-cbt-clear')?.addEventListener('click', () => {
      currentResp.answer = null;
      currentResp.status = 'not_answered';
      container.querySelectorAll('.option-row').forEach(r => r.classList.remove('is-selected'));
      const nInput = container.querySelector(`#nat-input-${currentQ.id}`);
      if (nInput) nInput.value = '';
      persistSession();
      renderInterface();
    });

    // 3. Save & Next button
    container.querySelector('#btn-cbt-save-next')?.addEventListener('click', () => {
      if (currentResp.answer) {
        currentResp.status = 'answered';
      } else {
        currentResp.status = 'not_answered';
      }

      if (currentIndex < totalQuestions - 1) {
        currentIndex++;
        // If next was not visited, set to not_answered
        if (responses[questions[currentIndex].id].status === 'not_visited') {
          responses[questions[currentIndex].id].status = 'not_answered';
        }
      }
      persistSession();
      renderInterface();
    });

    // 4. Mark for Review button (advances without setting answer)
    container.querySelector('#btn-cbt-review')?.addEventListener('click', () => {
      currentResp.status = 'marked';

      if (currentIndex < totalQuestions - 1) {
        currentIndex++;
        if (responses[questions[currentIndex].id].status === 'not_visited') {
          responses[questions[currentIndex].id].status = 'not_answered';
        }
      }
      persistSession();
      renderInterface();
    });

    // 5. Save & Mark for Review button
    container.querySelector('#btn-cbt-save-mark')?.addEventListener('click', () => {
      if (currentResp.answer) {
        currentResp.status = 'marked_answered';
      } else {
        currentResp.status = 'marked';
      }

      if (currentIndex < totalQuestions - 1) {
        currentIndex++;
        if (responses[questions[currentIndex].id].status === 'not_visited') {
          responses[questions[currentIndex].id].status = 'not_answered';
        }
      }
      persistSession();
      renderInterface();
    });

    // 6. Next button (advances without saving answer)
    container.querySelector('#btn-cbt-next')?.addEventListener('click', () => {
      if (!currentResp.answer && currentResp.status === 'not_visited') {
        currentResp.status = 'not_answered';
      }
      if (currentIndex < totalQuestions - 1) {
        currentIndex++;
        if (responses[questions[currentIndex].id].status === 'not_visited') {
          responses[questions[currentIndex].id].status = 'not_answered';
        }
      }
      persistSession();
      renderInterface();
    });

    // 7. Previous button
    container.querySelector('#btn-cbt-prev')?.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        persistSession();
        renderInterface();
      }
    });

    // 8. Palette drawer toggles
    container.querySelector('#btn-toggle-palette')?.addEventListener('click', () => {
      isPaletteOpen = !isPaletteOpen;
      const drawer = container.querySelector('#cbt-palette-drawer');
      const backdrop = container.querySelector('#cbt-palette-backdrop');
      if (drawer) drawer.classList.toggle('open', isPaletteOpen);
      if (backdrop) backdrop.classList.toggle('active', isPaletteOpen);
    });

    container.querySelector('#btn-close-palette')?.addEventListener('click', () => {
      isPaletteOpen = false;
      const drawer = container.querySelector('#cbt-palette-drawer');
      const backdrop = container.querySelector('#cbt-palette-backdrop');
      if (drawer) drawer.classList.remove('open');
      if (backdrop) backdrop.classList.remove('active');
    });

    container.querySelector('#cbt-palette-backdrop')?.addEventListener('click', () => {
      isPaletteOpen = false;
      const drawer = container.querySelector('#cbt-palette-drawer');
      const backdrop = container.querySelector('#cbt-palette-backdrop');
      if (drawer) drawer.classList.remove('open');
      if (backdrop) backdrop.classList.remove('active');
    });

    // 9. Palette number buttons click
    container.querySelectorAll('.palette-num-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetIdx = parseInt(btn.getAttribute('data-index'), 10);
        currentIndex = targetIdx;
        if (responses[questions[currentIndex].id].status === 'not_visited') {
          responses[questions[currentIndex].id].status = 'not_answered';
        }
        isPaletteOpen = false;
        persistSession();
        renderInterface();
      });
    });

    // 8. Submit modal open & actions
    const modal = container.querySelector('#cbt-submit-modal');
    container.querySelector('#btn-open-submit')?.addEventListener('click', () => {
      modal?.classList.remove('hidden');
    });
    container.querySelector('#btn-drawer-submit')?.addEventListener('click', () => {
      modal?.classList.remove('hidden');
    });
    container.querySelector('#btn-cancel-modal')?.addEventListener('click', () => {
      modal?.classList.add('hidden');
    });
    container.querySelector('#btn-resume-test')?.addEventListener('click', () => {
      modal?.classList.add('hidden');
    });

    container.querySelector('#btn-final-submit')?.addEventListener('click', () => {
      modal?.classList.add('hidden');
      submitTest();
    });
  }

  function submitTest() {
    if (timerInterval) clearInterval(timerInterval);

    // Compute marks & metrics
    const marksPerQ = mockData.defaultMarks || 1;
    const negMarks = mockData.negativeMarks || 0;

    let correctCount = 0;
    let wrongCount = 0;
    let unattemptedCount = 0;
    let totalMarks = 0;
    let maxMarks = 0;
    const questionResults = [];
    const topicStats = {};

    questions.forEach((q, idx) => {
      const resp = responses[q.id];
      const userAns = resp.answer;
      const qType = (q.type || '').toLowerCase();
      const isAttempted = (userAns !== null && userAns !== undefined && String(userAns).length > 0);

      let isCorrect = false;
      if (isAttempted) {
        if (qType === 'nat') {
          isCorrect = checkNatCorrectness(userAns, q);
        } else if (qType === 'msq') {
          const uKeys = Array.isArray(userAns) ? userAns.slice().sort().join(',') : String(userAns).split(',').map(s=>s.trim()).sort().join(',');
          const aKeys = Array.isArray(q.answer) ? q.answer.slice().sort().join(',') : String(q.answer).trim();
          isCorrect = (uKeys === aKeys);
        } else {
          isCorrect = (userAns === q.answer);
        }
      }

      const qMarks = q.marks !== undefined ? q.marks : marksPerQ;
      const qNeg = (qType === 'msq' || qType === 'nat') ? 0 : (q.negativeMarks !== undefined ? q.negativeMarks : negMarks);

      maxMarks += qMarks;

      const topic = q.subject || q.topic || 'General';
      if (!topicStats[topic]) {
        topicStats[topic] = { total: 0, correct: 0, wrong: 0 };
      }
      topicStats[topic].total++;

      if (isAttempted) {
        if (isCorrect) {
          correctCount++;
          topicStats[topic].correct++;
          totalMarks += qMarks;
        } else {
          wrongCount++;
          topicStats[topic].wrong++;
          totalMarks -= qNeg;
        }

        // Record in state for global stats & auto-collect mistakes
        state.recordAnswer({
          isCorrect,
          question: q,
          paperId: mockData.paperId || filePath,
          selectedOption: Array.isArray(userAns) ? userAns.join(',') : userAns
        });
      } else {
        unattemptedCount++;
      }

      questionResults.push({
        question: q,
        userAnswer: userAns,
        isCorrect,
        isAttempted,
        status: resp.status
      });
    });

    const timeTaken = totalSeconds - timeRemaining;
    const accuracy = (correctCount + wrongCount) > 0 ? Math.round((correctCount / (correctCount + wrongCount)) * 100) : 0;

    const testResult = {
      testId: 'result_' + Date.now(),
      paperId: mockData.paperId || filePath,
      title: mockData.title,
      totalQuestions,
      correctCount,
      wrongCount,
      unattemptedCount,
      score: totalMarks,
      maxMarks,
      accuracy,
      timeTakenSeconds: timeTaken,
      completedAt: new Date().toISOString(),
      topicStats,
      questionResults
    };

    // Save to test history & clear active session
    state.recordMockResult(testResult);

    // Navigate to Result Analytics Dashboard
    router.navigate('result', { resultData: testResult });
  }

  // Initial render and start countdown timer
  renderInterface();
  startTimer();
}
