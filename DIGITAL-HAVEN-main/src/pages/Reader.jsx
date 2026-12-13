import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { books } from '../data/books';
import { setProgress, toggleBookmark, updateReaderSettings } from '../features/reading/readingSlice';
import { useApp } from '../context/AppContext';
import useLocalStorage from '../hooks/useLocalStorage';
import Empty from '../components/Empty';

// Full public-domain editions are mapped from each catalogue entry's Gutenberg ID.
const editionUrl = book => `https://www.gutenberg.org/cache/epub/${book.readingEdition}/pg${book.readingEdition}.txt`;
const OFFLINE_BOOK_CACHE = 'digital-heaven-books-v1';
async function loadEdition(url) {
  const cache = 'caches' in window ? await window.caches.open(OFFLINE_BOOK_CACHE) : null;
  const cacheKey = new Request(url);
  // A previously opened book is available offline from the browser's persistent Cache Storage.
  if (cache) {
    const saved = await cache.match(cacheKey);
    if (saved) return await saved.text();
  }
  let response;
  try {
    response = await fetch(url);
    if (!response.ok) throw new Error(`Text source returned ${response.status}`);
  } catch (directError) {
    try {
      response = await fetch(`https://r.jina.ai/${url}`, { headers: { Accept: 'text/plain' } });
      if (!response.ok) throw directError;
    } catch {
      throw new Error('This book has not been downloaded on this device yet. Connect to the internet once, open the book, and it will be saved for offline reading.');
    }
  }
  // Clone before reading so the complete original text can be persisted for future offline sessions.
  if (cache) {
    try { await cache.put(cacheKey, response.clone()); } catch { /* private browsing or quota limits: online reading still works */ }
  }
  return await response.text();
}

function splitPages(text) {
  const clean = text.replace(/\r/g, '')
    .replace(/[\s\S]*?\*\*\* START OF (?:THE )?PROJECT GUTENBERG EBOOK[^\n]*\*\*\*\s*/i, '')
    .replace(/\*\*\* END OF (?:THE )?PROJECT GUTENBERG EBOOK[\s\S]*/i, '')
    .trim();
  const paragraphs = clean.split(/\n\s*\n/).map(p => p.replace(/\s*\n\s*/g, ' ').trim()).filter(p => p.length > 35);
  const pages = []; let current = [], words = 0;
  for (const paragraph of paragraphs) { const n = paragraph.split(/\s+/).length; if (words + n > 430 && current.length) { pages.push(current); current = []; words = 0; } current.push(paragraph); words += n; }
  if (current.length) pages.push(current);
  return pages;
}
export default function Reader() {
  const { id } = useParams(); const book = books.find(b => b.id === id); const dispatch = useDispatch();
  const reading = useSelector(s => s.reading); const settings = reading.settings;
  const savedProgress = reading.progress[id];
  const [pages, setPages] = useState([]); const [status, setStatus] = useState('loading'); const [page, setPage] = useState(savedProgress?.chapter || 0); const [error, setError] = useState('');
  const [notes, setNotes] = useLocalStorage('dh_notes', []); const { toast } = useApp();
  const isFullText = Boolean(book?.readingEdition);
  const [findText, setFindText] = useState('');
  const [matches, setMatches] = useState([]);
  useEffect(() => {
    let active = true;
    if (!book) return;
    if (!book.readingEdition) { setPages([[book.description]]); setStatus('preview'); return; }
    setStatus('loading');
    loadEdition(editionUrl(book))
      .then(text => { if (!active) return; const result = splitPages(text); if (!result.length) throw new Error('The edition contained no readable text.'); setPages(result); setStatus('ready'); })
      .catch(err => { if (!active) return; setError(err.message || 'Unable to load this edition.'); setPages([[`The complete public-domain edition is available online, but could not be downloaded. Check your internet connection and use Retry to try again.`, book.description]]); setStatus('error'); });
    return () => { active = false; };
  }, [id, book]);
  useEffect(() => { if (status === 'ready' && pages.length) dispatch(setProgress({ id, chapter: page, percent: Math.round(((page + 1) / pages.length) * 100) })); }, [page, pages.length, status, id, dispatch]);
  useEffect(() => { setPage(savedProgress?.chapter || 0); }, [id]);
  useEffect(() => { if (!findText.trim() || status !== 'ready') { setMatches([]); return; } const q = findText.toLowerCase(); setMatches(pages.map((content, index) => content.join(' ').toLowerCase().includes(q) ? index : -1).filter(index => index >= 0)); }, [findText, pages, status]);
  useEffect(() => { const onKey = e => { if (e.target?.tagName === 'INPUT' || e.target?.tagName === 'TEXTAREA') return; if (e.key === 'ArrowRight') setPage(p => Math.min(pages.length - 1, p + 1)); if (e.key === 'ArrowLeft') setPage(p => Math.max(0, p - 1)); }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, [pages.length]);
  const pageBookmarks = useMemo(() => reading.bookmarks.filter(b => b.bookId === id && b.position === page), [reading.bookmarks, id, page]);
  if (!book) return <Empty title="This book wandered off." body="We couldn't find that title."><Link className="gold-button" to="/workspace/discover">Back to discover</Link></Empty>;
  const bookmark = () => { dispatch(toggleBookmark({ bookId: id, bookTitle: book.title, chapter: 0, position: page, label: `Page ${page + 1}` })); toast(pageBookmarks.length ? 'Bookmark removed.' : 'Page bookmarked.'); };
  const saveQuote = () => { const quote = window.getSelection()?.toString().trim(); if (!quote) { toast('Select a passage first, then save it as a note.'); return; } setNotes([{ id: `${Date.now()}`, title: `Quote from ${book.title}`, body: quote, category: 'Quote', updatedAt: Date.now(), bookId: id }, ...notes]); toast('Selected passage saved to Reading Notes.'); window.getSelection()?.removeAllRanges(); };
  const changeTheme = theme => dispatch(updateReaderSettings({ readerTheme: theme }));
  return <div className={`reader-page reader-${settings.readerTheme}`}>
    <div className="reader-toolbar"><Link to={`/workspace/book/${id}`} className="reader-back">← Book details</Link><div className="reader-toolbar-actions"><button className="reader-tool" onClick={bookmark} aria-pressed={pageBookmarks.length > 0}>◇ {pageBookmarks.length ? 'Bookmarked' : 'Bookmark'}</button><button className="reader-tool" onClick={saveQuote}>＋ Save selection</button></div></div>
    <div className="reader-progress-line"><span style={{ width: `${status === 'ready' ? Math.round(((page + 1) / Math.max(pages.length,1))*100) : 0}%` }}/></div>
    <div className="reader-content" style={{ fontSize: `${settings.fontSize}px` }}>
      <div className="reader-kicker">DIGITAL HEAVEN · READING ROOM</div><h1 className="reader-book-title">{book.title}</h1><p className="reader-byline">{book.author}</p>
      {status === 'loading' && <p className="muted">Opening the complete digital edition…</p>}
      {status === 'ready' && <div className="reader-find"><input aria-label="Find in this book" value={findText} onChange={e => setFindText(e.target.value)} placeholder="Find a word or phrase in this book…"/><span>{findText ? `${matches.length} page${matches.length === 1 ? '' : 's'} found` : 'Search the full text'}</span>{matches.length > 0 && <button className="outline-button" onClick={() => setPage(matches[0])}>Go to first match</button>}</div>}
      {status === 'error' && <div className="reader-notice"><p>This book may be available offline if you have opened it on this device before. The complete public-domain edition could not be reached. {error}</p><button className="gold-button" onClick={() => { setStatus('loading'); setError(''); loadEdition(editionUrl(book)).then(text => { const result = splitPages(text); if (!result.length) throw new Error('No readable text was returned.'); setPages(result); setPage(0); setStatus('ready'); }).catch(err => { setError(err.message || 'Unable to load this edition.'); setStatus('error'); }); }}>Retry loading book</button></div>}
      {status === 'preview' && <p className="reader-notice">A full text edition is not currently mapped for this title.</p>}
      {pages[page]?.map((paragraph, i) => <p key={`${page}-${i}`}>{paragraph}</p>)}
      {status === 'ready' && <div className="reader-page-nav"><button className="outline-button" disabled={page <= 0} onClick={() => setPage(p => p - 1)}>← Previous</button><span>Page {page + 1} of {pages.length} · {Math.round(((page + 1) / pages.length) * 100)}%</span><button className="gold-button" disabled={page >= pages.length - 1} onClick={() => setPage(p => p + 1)}>Next page →</button></div>}
      {status === 'preview' && <div className="reader-page-nav"><Link className="gold-button" to="/workspace/discover">Discover more books</Link></div>}
      {status === 'ready' && <p className="reader-source">Complete public-domain text · Project Gutenberg edition · Use ← and → keys to turn pages. Your reading position is saved automatically.</p>}
    </div>
    <aside className="reader-controls"><div><span>READING APPEARANCE</span><div className="reader-theme-options">{['sepia','light','dark'].map(t => <button key={t} className={settings.readerTheme === t ? 'selected' : ''} onClick={() => changeTheme(t)}>{t}</button>)}</div></div><div><span>TYPE SIZE</span><div className="reader-size"><button onClick={() => dispatch(updateReaderSettings({fontSize: Math.max(15, settings.fontSize - 1)}))}>A−</button><button onClick={() => dispatch(updateReaderSettings({fontSize: Math.min(27, settings.fontSize + 1)}))}>A＋</button></div></div></aside>
  </div>;
}
