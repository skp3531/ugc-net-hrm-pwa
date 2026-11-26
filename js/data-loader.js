/**
 * Pariksha Data Loader
 * Fetches and caches catalog.json and question/note JSON files.
 * Provides indexing and fast in-memory search across all exam content.
 */

class DataLoader {
  constructor() {
    this.catalog = null;
    this.cache = new Map();
    this.searchIndex = [];
    this.hasIndexedAll = false;
  }

  async loadCatalog() {
    try {
      const catalogUrl = new URL(`data/catalog.json?_t=${Date.now()}`, document.baseURI).href;
      const res = await fetch(catalogUrl);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      this.catalog = await res.json();
      return this.catalog;
    } catch (err) {
      if (this.catalog) return this.catalog;
      console.warn('Network error loading catalog.json, trying local fallback:', err);
      const fallbackUrl = new URL('data/catalog.json', document.baseURI).href;
      const fallback = await fetch(fallbackUrl);
      this.catalog = await fallback.json();
      return this.catalog;
    }
  }

  async loadPaper(filePath) {
    const cleanPath = filePath.startsWith('/') ? filePath.slice(1) : filePath;
    if (this.cache.has(cleanPath)) {
      return this.cache.get(cleanPath);
    }

    try {
      const fetchUrl = cleanPath.startsWith('http')
        ? cleanPath
        : new URL(`${cleanPath}?_v=1.0.3`, document.baseURI).href;
      const res = await fetch(fetchUrl);
      if (!res.ok) throw new Error(`Could not load paper: ${cleanPath} (Status ${res.status})`);
      const data = await res.json();
      this.cache.set(cleanPath, data);

      // Add questions to search index
      if (data.questions && Array.isArray(data.questions)) {
        this.indexQuestions(data);
      }
      return data;
    } catch (err) {
      console.error(`Failed to load ${filePath}:`, err);
      throw err;
    }
  }

  indexQuestions(paperData) {
    const paperTitle = paperData.title || '';
    const paperId = paperData.paperId || paperData.id || '';

    for (const q of paperData.questions) {
      // Avoid duplicate indexing
      if (this.searchIndex.some(item => item.id === q.id)) continue;

      let searchableText = `${q.text || q.question || ''} ${q.subject || ''} ${q.topic || ''} ${(q.tags || []).join(' ')} ${q.assertion || ''} ${q.reason || ''} ${q.explanation || q.solution || ''}`;
      if (q.statements) {
        searchableText += ' ' + q.statements.map(s => typeof s === 'string' ? s : `${s.label || ''} ${s.text || ''}`).join(' ');
      }
      if (q.table) {
        if (q.table.pairs) {
          searchableText += ' ' + q.table.pairs.map(p => `${p.item1 || ''} ${p.item2 || ''}`).join(' ');
        }
        if (q.table.rows) {
          searchableText += ' ' + q.table.rows.map(r => Array.isArray(r) ? r.join(' ') : '').join(' ');
        }
      }
      if (q.passage && Array.isArray(q.passage.paragraphs)) {
        searchableText += ' ' + q.passage.paragraphs.join(' ');
      }
      if (q.options) {
        if (Array.isArray(q.options)) {
          searchableText += ' ' + q.options.map(o => o.text).join(' ');
        } else {
          searchableText += ' ' + Object.values(q.options).join(' ');
        }
      }

      this.searchIndex.push({
        id: q.id,
        num: q.num,
        type: q.type,
        topic: q.topic || 'General',
        text: q.text || q.prompt || '',
        paperId: paperId,
        paperTitle: paperTitle,
        filePath: paperData.filePath || '',
        questionData: q,
        searchableText: searchableText.toLowerCase()
      });
    }
  }

  async preindexAll() {
    if (this.hasIndexedAll) return;
    try {
      const cat = await this.loadCatalog();
      const filesToFetch = [];

      for (const exam of cat.exams || []) {
        for (const subject of exam.subjects || []) {
          const cats = subject.categories || {};
          for (const key of ['pyq', 'mcq', 'mock']) {
            for (const item of (cats[key] || [])) {
              if (item.file) filesToFetch.push(item.file);
            }
          }
        }
      }

      await Promise.all(
        filesToFetch.map(f => this.loadPaper(f).catch(e => console.warn('Could not index:', f)))
      );
      this.hasIndexedAll = true;
    } catch (e) {
      console.warn('Auto indexing failed:', e);
    }
  }

  search(query, options = {}) {
    if (!query || query.trim().length === 0) return [];
    const q = query.trim().toLowerCase();
    const tokens = q.split(/\s+/).filter(Boolean);

    return this.searchIndex.filter(item => {
      if (options.topic && options.topic !== 'all' && item.topic !== options.topic) {
        return false;
      }
      if (options.type && options.type !== 'all' && item.type !== options.type) {
        return false;
      }
      // Check if all search tokens match
      return tokens.every(tok => item.searchableText.includes(tok));
    });
  }

  getAllTopics() {
    const set = new Set();
    for (const item of this.searchIndex) {
      if (item.topic) set.add(item.topic);
    }
    return Array.from(set).sort();
  }
}

export const dataLoader = new DataLoader();
