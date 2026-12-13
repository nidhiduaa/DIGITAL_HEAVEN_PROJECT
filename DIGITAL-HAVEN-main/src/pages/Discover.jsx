import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import BookCard from '../components/BookCard';
import Tabs from '../components/Tabs';
import Dropdown from '../components/Dropdown';
import Pager from '../components/Pager';
import ErrorBox from '../components/ErrorBox';
import Skeletons from '../components/Skeletons';
import Empty from '../components/Empty';
import { books } from '../data/books';
import useDebounce from '../hooks/useDebounce';
import useFetch from '../hooks/useFetch';
import { buildSearchUrl, coverUrl } from '../services/openLibrary';

export default function Discover() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [genre, setGenre] = useState('All');
  const genres = useMemo(() => ['All', ...new Set(books.map(b => b.genre))], []);
  const [sort, setSort] = useState('Popular');
  const [apiMode, setApiMode] = useState(params.get('tab') === 'live');
  const debounced = useDebounce(query, 450);
  const localBooks = useMemo(() => books.filter(b => (genre === 'All' || b.genre === genre) && `${b.title} ${b.author} ${b.genre}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a,b) => sort === 'A–Z' ? a.title.localeCompare(b.title) : b.rating-a.rating), [query, genre, sort]);
  const [page, setPage] = useState(1);
  const [localPage, setLocalPage] = useState(1);
  const [docs, setDocs] = useState([]);
  const url = apiMode && debounced.trim() ? buildSearchUrl(debounced.trim(), page) : null;
  const localPages = Math.max(1, Math.ceil(localBooks.length / 6));
  const localShown = localBooks.slice((localPage - 1) * 6, localPage * 6);
  const { status, data, error, retry } = useFetch(url);
  const sentinel = useRef(null);
  useEffect(() => { setPage(1); setDocs([]); }, [debounced]);
  useEffect(() => { setLocalPage(1); }, [query, genre, sort]);
  useEffect(() => {
    if (data?.docs) setDocs(current => page === 1 ? data.docs : [...current, ...data.docs]);
  }, [data, page]);
  const more = docs.length < (data?.numFound || 0);
  useEffect(() => {
    const node = sentinel.current;
    if (!node || !apiMode || status !== 'success' || !more) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setPage(value => value + 1);
    }, { rootMargin: '180px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, [apiMode, status, more, docs.length]);
  return <div>
    <div className="page-heading"><span className="eyebrow">THE CATALOGUE</span><h1 className="serif">Discover something.</h1><p>Explore 28 complete public-domain books, or search the wider Open Library catalogue.</p></div>
    <Tabs items={[{value:'catalog',label:'Curated catalogue'},{value:'live',label:'Open Library · live API'}]} value={apiMode ? 'live' : 'catalog'} onChange={value => {setApiMode(value === 'live');setParams(p => {p.set('tab',value);return p;});}} />
    <div className="catalog-controls">
      <label className="search-box"><span>⌕</span><input value={query} onChange={e => {setQuery(e.target.value); setParams(p => {p.set('q',e.target.value); return p;});}} placeholder="Search title, author, subject…" aria-label="Search books"/></label>
      {!apiMode && <Dropdown label="Genre" value={genre} options={genres} onChange={setGenre}/>}
      {!apiMode && <Dropdown label="Sort" value={sort} options={['Popular','A–Z']} onChange={setSort}/>}
    </div>
    {!apiMode && <><p className="result-count">{localBooks.length} titles in this view · {books.filter(b => b.readingEdition).length} complete books</p>{localShown.length ? <div className="book-grid">{localShown.map(book => <BookCard key={book.id} book={book}/>)}</div> : <Empty title="No matching titles" body="Try another search or change the filters."/>}<Pager page={localPage} pages={localPages} onChange={setLocalPage}/></>}
    {apiMode && <>
      {!debounced.trim() && <Empty title="A much bigger library" body="Type a title or author to search Open Library."/>}
      {status === 'loading' && page === 1 && <Skeletons count={6}/>}
      {status === 'error' && <ErrorBox message={error} onRetry={retry}/>}
      {status === 'success' && docs.length === 0 && <Empty title="No results" body="Try a different title or author."/>}
      {!!docs.length && <div className="book-grid">{docs.map(book => <article className="book-card" key={book.key}><div className="cover-link"><img src={coverUrl(book.cover_i)} alt={book.title ? `Cover of ${book.title}` : 'Book cover'} loading="lazy"/></div><div className="book-meta"><p className="book-title">{book.title}</p><p className="book-author">{book.author_name?.[0] || 'Unknown author'}{book.first_publish_year ? ` · ${book.first_publish_year}` : ''}</p></div></article>)}</div>}
      <div ref={sentinel} className="sentinel" aria-hidden="true"/>
      {status === 'success' && more && <button className="outline-button load-more" onClick={() => setPage(p => p + 1)}>Load more</button>}
    </>}
  </div>;
}
