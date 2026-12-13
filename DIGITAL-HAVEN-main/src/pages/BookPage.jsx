import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { books } from '../data/books';
import { toggleShelf } from '../features/reading/readingSlice';
import Empty from '../components/Empty';
import { useApp } from '../context/AppContext';
export default function BookPage() {
  const { id } = useParams(); const book = books.find(item => item.id === id); const dispatch = useDispatch();
  const { toast } = useApp(); const saved = useSelector(state => state.reading.shelf.includes(id));
  if (!book) return <Empty title="This book wandered off." body="We couldn't find that title."><Link className="gold-button" to="/workspace/discover">Back to discover</Link></Empty>;
  const canRead = Boolean(book.readingEdition);
  return <section className="book-detail"><img src={book.cover} alt={`Cover of ${book.title}`}/><div><span className="eyebrow">{book.genre}</span><h1 className="serif">{book.title}</h1><p className="book-author">By {book.author} · ★ {book.rating}</p><p className="detail-copy">{book.description}</p><div className="detail-actions"><Link className="gold-button" to={`/workspace/read/${book.id}`}>{canRead ? 'Read full book' : 'Open reader'} ↗</Link><button className="outline-button" onClick={() => {dispatch(toggleShelf(book.id));toast(saved ? 'Removed from your shelf.' : 'Saved to your reading shelf.');}}>{saved ? '✓ On your shelf' : '＋ Save to my shelf'}</button></div><p className="reader-availability">{canRead ? 'Complete public-domain edition · Read the entire book in Digital Heaven.' : 'A digital edition is not currently available for this title.'}</p><Link className="subtle-link back-link" to="/workspace/discover">← Back to collection</Link></div></section>;
}
