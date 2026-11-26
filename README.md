# Pariksha PWA — Indian Competitive Exam Prep & NTA CBT Simulator

A production-ready, zero-backend, mobile-first **Progressive Web App (PWA)** built for Indian competitive examination preparation, pre-seeded with **UGC NET HRM & Labour Welfare (Code 55)**.

Designed to be **100% static** (HTML5, Modern CSS, Vanilla ES Modules) with **zero server dependencies**. All state, daily streaks, mistake notebooks, bookmarks, notes, and mock test scores are persisted securely via client-side `localStorage`. It deploys seamlessly to Netlify in seconds.

---

## 🌟 Key Features

1. **Plug-and-Play Content Architecture:**
   - Drop formatted JSON question papers or revision notes into `/data/` and register them in `data/catalog.json` (or let the build script index them automatically).
   - Zero UI code changes needed to add new exams, subjects, years, or topics.

2. **Full Support for All Indian Competitive Exam Question Types:**
   - **Standard 4-Option MCQ** (with section references and legal explanations)
   - **Assertion (A) & Reason (R)** (with structured claim analysis)
   - **Match List-I with List-II** (responsive tables with zero horizontal overflow on mobile)
   - **Multiple-Statement Combinations** (A, B, C, D, E selection)
   - **Comprehension / Case Study Passages** (linked multi-question case studies)

3. **PYQ & MCQ Reader (Paginated 10 Questions Per Page):**
   - Clean page pills (`Page 1: Q1–10`, `Page 2: Q11–20`) with instant quick-jump.
   - **Study Mode:** Correct option highlighted upfront with complete solutions visible for rapid memorization.
   - **Practice Mode:** Interactive tap feedback (instant Green/Red), live page score tracker, and revealable solution panel.

4. **Authentic NTA CBT Mock Test Engine:**
   - Countdown timer with auto-submit on `00:00:00`.
   - Customizable marking scheme (e.g. +2 / 0 for UGC NET, +2 / -0.5 for SSC).
   - Official slide-out **Question Palette** with authentic color-coded states:
     - 🟢 **Answered** (Green)
     - 🔴 **Not Answered** (Red)
     - 🟣 **Marked for Review** (Violet)
     - ⚪ **Not Visited** (Grey)
   - Full post-test **Analytics Dashboard**: Total marks, accuracy percentage, topic-wise strength/weakness meters, and full question solution review.

5. **Smart Offline Revision (100% LocalStorage):**
   - ⚠️ **Mistake Notebook (Auto-Collected):** Every question answered incorrectly in Practice or Mock mode is automatically saved for focused re-attempt.
   - ⭐ **Bookmarks & 1-Line Mnemonics:** Star any question and attach personal revision notes / memory hooks.
   - 🔍 **Global Instant Search:** Search across all questions by keyword, Act name (e.g., *Factories Act 1948*), Section number (e.g., *Section 25F*), or Theorist (*Herzberg*, *Dunlop*).
   - 🔥 **Daily Study Streak:** Visual calendar dots and streak tracking on the Home screen.
   - 🌓 **OLED Dark Mode & Font Scaler:** Light/Dark mode toggle + adjustable reading size (S / M / L).

6. **Mobile PWA & 100% Offline Capability:**
   - Service Worker (`sw.js`) with Cache-First / Stale-While-Revalidate caching.
   - Web App Manifest (`manifest.json`) and crisp app icons.
   - In-app "Install App" banner for native home-screen installation on Android and iOS.

---

## 🚀 The 2-Step Plug-and-Play Workflow

You never need to touch any JavaScript or CSS code to add new questions or revision notes.

### Step 1: Create your JSON file inside `/data/`
Create a JSON file inside the appropriate exam folder (e.g. `/data/ugc-net/hrm-code-55/pyq-june-2025.json`).

*(See JSON Schemas below for copy-pasteable templates).*

### Step 2: Register it in `data/catalog.json` OR run Auto-Indexer

**Option A (Automatic):**
Run the auto-indexer script:
```bash
node scripts/build-catalog.js
```
*(Netlify automatically runs this during deployment via `netlify.toml`).*

**Option B (Manual Registration):**
Add an entry to the `categories` object in `data/catalog.json`:
```json
{
  "id": "pyq-june-2025",
  "title": "UGC NET June 2025 Solved Paper",
  "subtitle": "Paper II Solved - All Questions & Explanations",
  "totalQuestions": 100,
  "durationMinutes": 120,
  "marksPerQuestion": 2,
  "negativeMarks": 0,
  "file": "data/ugc-net/hrm-code-55/pyq-june-2025.json"
}
```

---

## 📋 JSON Data Schemas & Templates

### 1. Solved Paper / Practice MCQ Schema (`pyq-*.json` or `mcq-*.json`)
```json
{
  "examId": "ugc-net",
  "subjectId": "hrm-code-55",
  "paperId": "pyq-june-2025",
  "title": "UGC NET June 2025 Solved Paper",
  "defaultMarks": 2,
  "negativeMarks": 0,
  "questions": [
    {
      "id": "q01",
      "num": 1,
      "type": "mcq",
      "topic": "Factories Act, 1948",
      "text": "What is the statutory threshold of workers for appointing a Welfare Officer under Section 49?",
      "options": {
        "A": "100 or more workers",
        "B": "250 or more workers",
        "C": "500 or more workers",
        "D": "1,000 or more workers"
      },
      "answer": "C",
      "marks": 2,
      "negativeMarks": 0,
      "explanation": "Section 49 of the Factories Act mandates appointment of Welfare Officers wherein 500 or more workers are ordinarily employed."
    },
    {
      "id": "q02",
      "num": 2,
      "type": "assertion-reason",
      "topic": "Industrial Relations",
      "assertion": "Dunlop's model views Industrial Relations as an integrated subsystem of society.",
      "reason": "The shared ideology binds the actors and establishes the web of rules.",
      "prompt": "Choose the most appropriate option:",
      "options": {
        "A": "Both (A) and (R) are correct and (R) is the correct explanation of (A)",
        "B": "Both (A) and (R) are correct but (R) is NOT the correct explanation of (A)",
        "C": "(A) is correct but (R) is incorrect",
        "D": "(A) is incorrect but (R) is correct"
      },
      "answer": "A",
      "marks": 2,
      "negativeMarks": 0,
      "explanation": "Detailed theoretical background..."
    },
    {
      "id": "q03",
      "num": 3,
      "type": "match",
      "topic": "Motivation Theories",
      "text": "Match List-I with List-II:",
      "table": {
        "list1Title": "List-I (Theorist)",
        "list2Title": "List-II (Theory)",
        "pairs": [
          { "item1": "A. Herzberg", "item2": "I. Two-Factor Theory" },
          { "item1": "B. Alderfer", "item2": "II. ERG Theory" }
        ]
      },
      "prompt": "Choose the correct combination:",
      "options": {
        "A": "A-I, B-II",
        "B": "A-II, B-I"
      },
      "answer": "A",
      "marks": 2,
      "negativeMarks": 0,
      "explanation": "Herzberg formulated Hygiene-Motivators; Alderfer formulated ERG."
    },
    {
      "id": "q04",
      "num": 4,
      "type": "statements",
      "topic": "Labour Codes",
      "text": "Which Acts are subsumed under the Code on Wages, 2019?",
      "statements": [
        { "label": "A", "text": "Payment of Wages Act, 1936" },
        { "label": "B", "text": "Minimum Wages Act, 1948" },
        { "label": "C", "text": "Payment of Bonus Act, 1965" },
        { "label": "D", "text": "Equal Remuneration Act, 1976" }
      ],
      "prompt": "Choose the correct combination:",
      "options": {
        "A": "A, B, C and D only",
        "B": "A and B only"
      },
      "answer": "A",
      "marks": 2,
      "negativeMarks": 0,
      "explanation": "All four wage acts are subsumed under Code on Wages, 2019."
    },
    {
      "id": "q05",
      "num": 5,
      "type": "comprehension",
      "topic": "Case Study",
      "passageId": "case-01",
      "passageTitle": "Case Study: Industrial Disputes",
      "passageText": "Apex Ltd. announced a restructuring plan without Section 9A notice...",
      "text": "Was notice under Section 9A mandatory?",
      "options": {
        "A": "Yes, 21 days notice is required under Fourth Schedule",
        "B": "No notice is required"
      },
      "answer": "A",
      "marks": 2,
      "negativeMarks": 0,
      "explanation": "Under Section 9A read with Fourth Schedule, 21 days notice is mandatory."
    }
  ]
}
```

---

## 🚢 Deploying to Netlify (Zero Configuration)

### Method 1: Git Repository (Recommended)
1. Push this directory to your GitHub / GitLab repository.
2. Log in to [Netlify](https://app.netlify.com/) and click **"Add new site" → "Import an existing project"**.
3. Select your repository.
4. Netlify will auto-detect `netlify.toml`:
   - **Publish directory:** `.`
   - **Build command:** `node scripts/build-catalog.js`
5. Click **"Deploy Site"**. Your PWA is live with HTTPS and Service Worker enabled!

### Method 2: Netlify Drag & Drop
1. In Netlify Dashboard, navigate to the **"Sites"** tab.
2. Drag and drop this entire project folder into the Netlify Drop area.
3. Your site is deployed immediately.

---

## 💻 Local Development & Testing

You can run the app locally using any static web server:

```bash
# Using Node / npx
npx serve -s . -l 3000

# Or using Python 3
python3 -m http.server 3000
```

Open `http://localhost:3000` in your browser. Open Chrome DevTools → Application → Manifest / Service Workers to test the PWA installation and offline capabilities.

---

## 📁 Directory Structure

```text
├── index.html                  # Single-Page App (SPA) shell
├── manifest.json               # PWA Web App Manifest
├── sw.js                       # Offline-first Service Worker
├── netlify.toml                # Netlify cache headers & build commands
├── package.json                # Optional scripts (dev server, catalog builder)
├── icons/                      # 192x192, 512x512, maskable icons & SVG
├── css/
│   ├── app.css                 # Base resets, typography, safe areas, layout
│   ├── components.css          # Question cards, options feedback, modals
│   ├── nta-mock.css            # NTA CBT simulator, palette drawer, score analytics
│   └── dark-mode.css           # OLED dark theme & reading font scaler
├── js/
│   ├── app.js                  # Router, bottom nav & lifecycle controller
│   ├── state.js                # LocalStorage sync (streaks, mistakes, bookmarks)
│   ├── data-loader.js          # In-memory caching & instant search engine
│   ├── views/                  # UI view renderers
│   └── utils/                  # Question renderer & PWA installation
└── data/
    ├── catalog.json            # Exam & subject manifest
    └── ugc-net/
        └── hrm-code-55/        # Solved PYQ, MCQs, Mocks, and Revision Notes
```

---

## 📄 License
MIT License. Open for all Indian competitive exam aspirants!
