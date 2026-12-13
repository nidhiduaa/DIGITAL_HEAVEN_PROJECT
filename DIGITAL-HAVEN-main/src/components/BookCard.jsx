import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleShelf } from '../features/reading/readingSlice';
function BookCard({ book }) {
  const dispatch = useDispatch();
  const saved = useSelector(state => state.reading.shelf.includes(book.id));
  return <article className="book-card">
    <div className="cover-holder"><Link className="cover-link" to={`/workspace/book/${book.id}`} aria-label={`Open ${book.title}`}><img src={book.cover} alt={`Cover of ${book.title}`} loading="lazy" /></Link>
      <button className={`cover-save ${saved ? 'saved' : ''}`} aria-label={saved ? `Remove ${book.title} from shelf` : `Save ${book.title} to shelf`} onClick={() => dispatch(toggleShelf(book.id))}>{saved ? '✓' : '＋'}</button>
    </div>
    <div className="book-meta"><Link to={`/workspace/book/${book.id}`} className="book-title">{book.title}</Link><p className="book-author">{book.author}</p><div className="book-foot"><span>★ {book.rating}</span><Link className="text-button" to={`/workspace/book/${book.id}`}>View book ↗</Link></div></div>
  </article>;
}
export default memo(BookCard);
