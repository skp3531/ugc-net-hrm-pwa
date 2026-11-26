#!/usr/bin/env node

/**
 * Pariksha PWA Auto-Catalog Builder
 * Scans the /data/ directory recursively and auto-indexes or validates data/catalog.json.
 * Run during Netlify build: 'node scripts/build-catalog.js' or via 'npm run build:catalog'.
 */

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.resolve(__dirname, '../data');
const CATALOG_PATH = path.join(DATA_DIR, 'catalog.json');

console.log('🔍 Scanning /data directory for exam content...');

if (!fs.existsSync(DATA_DIR)) {
  console.error('❌ Data directory does not exist:', DATA_DIR);
  process.exit(1);
}

// Read existing catalog to preserve metadata, exams, and subjects
let catalog = {
  version: '1.0.0',
  appName: 'Pariksha PWA - UGC NET HRM & Competitive Exams',
  updatedAt: new Date().toISOString().split('T')[0],
  defaultExam: 'ugc-net',
  defaultSubject: 'hrm-code-55',
  exams: []
};

if (fs.existsSync(CATALOG_PATH)) {
  try {
    const raw = fs.readFileSync(CATALOG_PATH, 'utf-8');
    catalog = JSON.parse(raw);
    catalog.updatedAt = new Date().toISOString().split('T')[0];
  } catch (err) {
    console.warn('⚠️ Could not parse existing catalog.json, recreating fresh catalog.');
  }
}

// Reset categories before indexing each run
for (const exam of catalog.exams) {
  for (const subject of exam.subjects || []) {
    subject.categories = { pyq: [], mcq: [], mock: [], notes: [] };
  }
}

// Find all JSON files inside /data (excluding catalog.json)
function walkDir(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walkDir(fullPath));
    } else if (file.endsWith('.json') && file !== 'catalog.json' && !file.toLowerCase().includes('raw')) {
      results.push(fullPath);
    }
  }
  return results;
}

const jsonFiles = walkDir(DATA_DIR);
console.log(`📂 Found ${jsonFiles.length} content file(s) in /data.`);

let indexedCount = 0;

for (const filePath of jsonFiles) {
  try {
    const relativePath = path.relative(path.resolve(__dirname, '..'), filePath).replace(/\\/g, '/');
    const content = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

    const examId = content.examId || 'ugc-net';
    const subjectId = content.subjectId || 'hrm-code-55';
    const paperId = content.paperId || content.id || path.basename(filePath, '.json');

    // Determine category: pyq, mcq, mock, notes
    let category = 'mcq';
    const baseName = path.basename(filePath, '.json').toLowerCase();
    if (baseName.startsWith('pyq') || (content.title && content.title.toLowerCase().includes('pyq'))) {
      category = 'pyq';
    } else if (baseName.startsWith('mock') || (content.title && content.title.toLowerCase().includes('mock'))) {
      category = 'mock';
    } else if (baseName.startsWith('notes') || content.sections) {
      category = 'notes';
    } else {
      category = 'mcq';
    }

    // Ensure Exam exists
    let exam = catalog.exams.find(e => e.id === examId);
    if (!exam) {
      exam = {
        id: examId,
        name: examId === 'gate' ? 'Electrical Prep' : examId.toUpperCase().replace('-', ' '),
        fullName: examId === 'gate' ? 'Electrical Engineering Preparation (GATE / ESE / PSUs)' : `${examId.toUpperCase()} Competitive Examination`,
        icon: examId === 'gate' ? '⚡' : '📚',
        badge: examId === 'gate' ? 'Electrical Prep' : 'CBT Exam',
        accentColor: examId === 'gate' ? '#e11d48' : '#4f46e5',
        subjects: []
      };
      catalog.exams.push(exam);
    } else if (examId === 'gate') {
      exam.name = 'Electrical Prep';
      exam.fullName = 'Electrical Engineering Preparation (GATE / ESE / PSUs)';
      exam.badge = 'Electrical Prep';
      exam.icon = '⚡';
    }

    // Ensure Subject exists
    let subject = exam.subjects.find(s => s.id === subjectId);
    if (!subject) {
      subject = {
        id: subjectId,
        name: subjectId.replace(/-/g, ' ').toUpperCase(),
        code: subjectId,
        paper: 'Paper II',
        description: `Subject content for ${subjectId}`,
        stats: { pyqCount: 0, mcqCount: 0, mockCount: 0, notesCount: 0 },
        categories: { pyq: [], mcq: [], mock: [], notes: [] }
      };
      exam.subjects.push(subject);
    }

    if (!subject.categories) {
      subject.categories = { pyq: [], mcq: [], mock: [], notes: [] };
    }

    // Build item metadata
    const questionsLength = content.questions ? content.questions.length : (content.totalQuestions || 0);
    const itemMeta = {
      id: paperId,
      title: content.title || paperId,
      subtitle: content.subtitle || `${questionsLength} High-Yield Exam Questions`,
      totalQuestions: questionsLength,
      durationMinutes: content.durationMinutes || (questionsLength * 2),
      marksPerQuestion: content.defaultMarks || 2,
      negativeMarks: content.negativeMarks || 0,
      file: relativePath
    };

    if (category === 'notes') {
      itemMeta.readTime = content.readTime || `${content.sections ? content.sections.length * 5 : 10} min read`;
    }

    // Upsert into category list
    const existingIndex = subject.categories[category].findIndex(i => i.id === paperId);
    if (existingIndex >= 0) {
      subject.categories[category][existingIndex] = itemMeta;
    } else {
      subject.categories[category].push(itemMeta);
    }

    // Update subject stats
    subject.stats = {
      pyqCount: subject.categories.pyq ? subject.categories.pyq.length : 0,
      mcqCount: subject.categories.mcq ? subject.categories.mcq.length : 0,
      mockCount: subject.categories.mock ? subject.categories.mock.length : 0,
      notesCount: subject.categories.notes ? subject.categories.notes.length : 0
    };

    indexedCount++;
    console.log(`  ✓ Indexed [${examId}/${subjectId}/${category}]: ${itemMeta.title} (${relativePath})`);
  } catch (err) {
    console.error(`  ⚠️ Error parsing file ${filePath}:`, err.message);
  }
}

// Write back updated catalog.json
fs.writeFileSync(CATALOG_PATH, JSON.stringify(catalog, null, 2));
console.log(`\n🎉 Success! data/catalog.json updated with ${indexedCount} content item(s).\n`);
