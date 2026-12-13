import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { books } from '../data/books';
import { toggleShelf, removeBookmark } from '../features/reading/readingSlice';
import BookCard from '../components/BookCard';
import Empty from '../components/Empty';
import { useApp } from '../context/AppContext';
export default function Shelf() {
  const reading = useSelector(s => s.reading); const dispatch = useDispatch(); const { toast } = useApp();
  const saved = books.filter(b => reading.shelf.includes(b.id));
  const bookmarks = reading.bookmarks;
  return <div><div className="page-heading"><span className="eyebrow">YOUR PERSONAL LIBRARY</span><h1 className="serif">My reading shelf.</h1><p>Books you have saved, reading progress, and passages worth returning to.</p></div>
    <section className="section-block"><div className="section-heading"><h2 className="serif">Saved books <span className="count">{saved.length}</span></h2><Link className="subtle-link" to="/workspace/discover">Discover books ↗</Link></div>{saved.length ? <div className="book-grid">{saved.map(book => <BookCard key={book.id} book={book}/>)}</div> : <Empty title="Your shelf is waiting." body="Save a title from Discover or a book details page to keep it close."/>}</section>
    <section className="section-block"><div className="section-heading"><h2 className="serif">Continue reading</h2></div>{Object.keys(reading.progress).filter(id => reading.progress[id]?.percent > 0).length ? books.filter(b => reading.progress[b.id]?.percent > 0).map(book => <Link className="lib-row" key={book.id} to={`/workspace/read/${book.id}`}><img src={book.cover} alt=""/><div className="lib-row-copy"><strong>{book.title}</strong><div className="progress-track"><div className="progress-bar" style={{width:`${reading.progress[book.id].percent}%`}}/></div></div><span>{reading.progress[book.id].percent}%</span></Link>) : <p className="muted">Your reading progress will appear here.</p>}</section>
    <section className="section-block"><div className="section-heading"><h2 className="serif">Bookmarks <span className="count">{bookmarks.length}</span></h2></div>{bookmarks.length ? <div className="bookmark-list">{bookmarks.map(mark => <article className="bookmark-item" key={mark.id}><div><span className="eyebrow">{mark.bookTitle}</span><p>{mark.label}</p></div><div className="bookmark-actions"><Link className="subtle-link" to={`/workspace/read/${mark.bookId}`}>Open ↗</Link><button className="text-button" onClick={() => {dispatch(removeBookmark(mark.id));toast('Bookmark removed.');}}>Remove</button></div></article>)}</div> : <p className="muted">Bookmark a page while reading to find it here.</p>}</section>
  </div>;
}
