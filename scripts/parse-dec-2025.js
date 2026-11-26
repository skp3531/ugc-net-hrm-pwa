const fs = require('fs');
const path = require('path');

const srcDir = '/tmp/ugc-net-dec-2025/ugc-net-dec-2025';

function decodeHtml(html) {
  if (!html) return '';
  return html
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .trim();
}

function stripTags(html) {
  if (!html) return '';
  return decodeHtml(html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
}

const allQuestions = [];

// Loop through page-1.html to page-10.html
for (let p = 1; p <= 10; p++) {
  const filePath = path.join(srcDir, `page-${p}.html`);
  if (!fs.existsSync(filePath)) {
    console.error(`File missing: ${filePath}`);
    continue;
  }

  const html = fs.readFileSync(filePath, 'utf-8');

  // Find passages in this page
  // <section class="passage-card"> ... </section>
  const passageRegex = /<section class="passage-card">([\s\S]*?)<\/section>/g;
  const passages = [];
  let pMatch;
  while ((pMatch = passageRegex.exec(html)) !== null) {
    const pContent = pMatch[1];
    const titleMatch = pContent.match(/<h3>([\s\S]*?)<\/h3>/);
    const title = titleMatch ? stripTags(titleMatch[1]) : 'Comprehension Passage';
    
    // Extract paragraphs
    const pTags = [];
    const pTagRegex = /<p>([\s\S]*?)<\/p>/g;
    let ptMatch;
    while ((ptMatch = pTagRegex.exec(pContent)) !== null) {
      pTags.push(decodeHtml(stripTags(ptMatch[1])));
    }
    
    passages.push({
      index: pMatch.index,
      title: title,
      text: pTags.join('\n\n')
    });
  }

  // Extract <article class="q-card" data-q="X" data-answer="Y"> ... </article>
  const qCardRegex = /<article class="q-card"\s+data-q="(\d+)"\s+data-answer="([A-D])">([\s\S]*?)<\/article>/g;
  let qMatch;

  while ((qMatch = qCardRegex.exec(html)) !== null) {
    const qNum = parseInt(qMatch[1], 10);
    const qAnswer = qMatch[2];
    const qBody = qMatch[3];
    const qStartIndex = qMatch.index;

    // Check if this question is covered by a passage that appeared before it
    let associatedPassage = null;
    for (const pass of passages) {
      if (pass.index < qStartIndex) {
        associatedPassage = pass;
      }
    }

    // Lead text
    const textMatch = qBody.match(/<div class="q-text">([\s\S]*?)<\/div>/);
    const text = textMatch ? decodeHtml(stripTags(textMatch[1])) : '';

    // Statements
    const statements = [];
    const stmtListMatch = qBody.match(/<ul class="q-statements">([\s\S]*?)<\/ul>/);
    if (stmtListMatch) {
      const liRegex = /<li>([\s\S]*?)<\/li>/g;
      let liMatch;
      while ((liMatch = liRegex.exec(stmtListMatch[1])) !== null) {
        statements.push(decodeHtml(stripTags(liMatch[1])));
      }
    }

    // Table
    let table = null;
    const tableMatch = qBody.match(/<table class="match-table">([\s\S]*?)<\/table>/);
    if (tableMatch) {
      const tableContent = tableMatch[1];
      const headers = [];
      const thRegex = /<th>([\s\S]*?)<\/th>/g;
      let thMatch;
      while ((thMatch = thRegex.exec(tableContent)) !== null) {
        headers.push(decodeHtml(stripTags(thMatch[1])));
      }

      const rows = [];
      const trRegex = /<tr>([\s\S]*?)<\/tr>/g;
      let trMatch;
      // Skip thead tr if caught, check if contains td
      while ((trMatch = trRegex.exec(tableContent)) !== null) {
        const rowContent = trMatch[1];
        if (rowContent.includes('<td')) {
          const cells = [];
          const tdRegex = /<td>([\s\S]*?)<\/td>/g;
          let tdMatch;
          while ((tdMatch = tdRegex.exec(rowContent)) !== null) {
            cells.push(decodeHtml(stripTags(tdMatch[1])));
          }
          if (cells.length > 0) {
            rows.push(cells);
          }
        }
      }

      const pairs = rows.map(r => ({ item1: r[0] || '', item2: r[1] || '' }));
      table = {
        headers: headers.length >= 2 ? headers : ['List-I', 'List-II'],
        list1Title: headers[0] || 'List-I',
        list2Title: headers[1] || 'List-II',
        rows: rows,
        pairs: pairs
      };
    }

    // Prompt
    const promptMatch = qBody.match(/<div class="q-prompt">([\s\S]*?)<\/div>/);
    const prompt = promptMatch ? decodeHtml(stripTags(promptMatch[1])) : '';

    // Options
    const options = {};
    const optRegex = /<button[^>]*class="option-btn"[^>]*data-opt="([A-D])"[\s\S]*?<span class="option-key">\1<\/span>[\s\S]*?<span>([\s\S]*?)<\/span>/g;
    let optMatch;
    while ((optMatch = optRegex.exec(qBody)) !== null) {
      options[optMatch[1]] = decodeHtml(stripTags(optMatch[2]));
    }

    // Fallback options regex if above missed
    if (Object.keys(options).length === 0) {
      const optRegex2 = /data-opt="([A-D])"[\s\S]*?<span>([^<]+)<\/span>/g;
      let optMatch2;
      while ((optMatch2 = optRegex2.exec(qBody)) !== null) {
        if (!options[optMatch2[1]]) {
          options[optMatch2[1]] = decodeHtml(optMatch2[2].trim());
        }
      }
    }

    // Explanation
    const expMatch = qBody.match(/<div class="exp-text">([\s\S]*?)<\/div>/);
    let explanation = expMatch ? decodeHtml(stripTags(expMatch[1])) : '';
    explanation = explanation.replace(/^Explanation:\s*/i, '').trim();

    // Determine type
    let type = 'mcq';
    if (table) type = 'match';
    else if (statements.length > 0) type = 'statements';
    else if (associatedPassage) type = 'comprehension';

    // Topic detection
    let topic = 'HRM & Labour Welfare';
    const combinedText = `${text} ${explanation}`;
    if (/Factories Act/i.test(combinedText)) topic = 'Labour Legislation: Factories Act';
    else if (/Industrial Disputes|Retrenchment|Lay-off|Strike|Lockout/i.test(combinedText)) topic = 'Industrial Relations: ID Act 1947';
    else if (/Standing Orders/i.test(combinedText)) topic = 'Industrial Employment (Standing Orders) Act';
    else if (/Trade Union|INTUC|AITUC|BMS|CITU/i.test(combinedText)) topic = 'Trade Unionism & Law';
    else if (/Mines Act/i.test(combinedText)) topic = 'Labour Legislation: Mines Act';
    else if (/Construction Workers|BOCW/i.test(combinedText)) topic = 'Labour Legislation: BOCW Act';
    else if (/Wage|Payment of Wages|Minimum Wages|Bonus/i.test(combinedText)) topic = 'Labour Legislation: Wage Laws';
    else if (/Maternity|Social Security|Gratuity|Provident Fund|EPF|ESIC/i.test(combinedText)) topic = 'Social Security & Welfare';
    else if (/Directive Principles|Article|Constitution/i.test(combinedText)) topic = 'Constitutional Labour Rights';
    else if (/Hawthorne|Elton Mayo|Taylor|Gilbreth|Barnard|Fayol|Weber/i.test(combinedText)) topic = 'Management Thought & Classical Theorists';
    else if (/Selection|Recruitment|Assessment|Job Analysis|HRP/i.test(combinedText)) topic = 'Human Resource Planning & Staffing';
    else if (/Culture|IHRM|International|MNC|Expatriate/i.test(combinedText)) topic = 'International Human Resource Management';
    else if (/Ethics|Values|Integrity|Morals/i.test(combinedText)) topic = 'Corporate Ethics & Values';
    else if (/Motivation|Herzberg|Maslow|Vroom|Alderfer|OB/i.test(combinedText)) topic = 'Organizational Behaviour';

    const questionObj = {
      id: `pyq-dec25-${String(qNum).padStart(2, '0')}`,
      num: qNum,
      type: type,
      topic: topic,
      text: text,
      options: options,
      answer: qAnswer,
      marks: 2,
      negativeMarks: 0,
      explanation: explanation
    };

    if (prompt) questionObj.prompt = prompt;
    if (statements.length > 0) questionObj.statements = statements;
    if (table) questionObj.table = table;
    if (associatedPassage) {
      questionObj.passageTitle = associatedPassage.title;
      questionObj.passageText = associatedPassage.text;
    }

    allQuestions.push(questionObj);
  }
}

// Sort by num
allQuestions.sort((a, b) => a.num - b.num);

console.log(`Parsed ${allQuestions.length} questions from 10 pages.`);

const paperData = {
  examId: "ugc-net",
  subjectId: "hrm-code-55",
  paperId: "pyq-dec-2025",
  title: "UGC NET Dec 2025 Solved Paper",
  subtitle: "Paper II: Labour Welfare / HRM (Code 55) - Official Solved Paper (All 100 Questions)",
  examDate: "December 2025",
  defaultMarks: 2,
  negativeMarks: 0,
  totalQuestions: allQuestions.length,
  durationMinutes: 120,
  questions: allQuestions
};

const outPath = path.resolve(__dirname, '../data/ugc-net/hrm-code-55/pyq-dec-2025.json');
fs.writeFileSync(outPath, JSON.stringify(paperData, null, 2));
console.log(`Successfully written to ${outPath}!`);
