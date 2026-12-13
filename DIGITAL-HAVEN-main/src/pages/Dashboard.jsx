import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import BookCard from '../components/BookCard';
import { books } from '../data/books';
import { useApp } from '../context/AppContext';
import useLocalStorage from '../hooks/useLocalStorage';
export default function Dashboard() {
  const reading = useSelector(state => state.reading);
  const { session } = useApp();
  const [notes] = useLocalStorage('dh_notes', []);
  const saved = books.filter(book => reading.shelf.includes(book.id));
  const continueBook = [...books].filter(book => (reading.progress[book.id]?.percent || 0) > 0).sort((a,b) => (reading.progress[b.id]?.updatedAt || 0) - (reading.progress[a.id]?.updatedAt || 0))[0];
  return <div>
    <section className="hero-panel"><div className="hero-copy"><span className="eyebrow">THE READING ROOM · EST. 2026</span><h1 className="hero-title">Find your next<br/><i>somewhere.</i></h1><p>A little space away from the noise. Explore 28 complete classics, read at your own pace, and keep the passages that stay with you.</p><Link className="gold-button" to="/workspace/discover">Explore the library <span>↗</span></Link><div className="hero-stats"><span><b>{books.length}</b> curated titles</span><span><b>{reading.shelf.length}</b> on your shelf</span><span><b>{notes.length}</b> notes saved</span><span><b>{books.filter(book => book.readingEdition).length}</b> full books</span></div></div>
      <div className="hero-art" aria-label="Decorative stack of books"><div className="book-spine spine-one">THE ART OF READING</div><div className="book-spine spine-two">QUIET WORLDS</div><div className="book-spine spine-three">INK & GILT</div><div className="floating-note">A slower kind<br/>of scrolling.</div></div></section>
    {continueBook && <section className="continue-reading"><img src={continueBook.cover} alt=""/><div><span className="eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2 className="serif">{continueBook.title}</h2><p>{reading.progress[continueBook.id]?.percent || 0}% through your current reading session</p></div><Link className="gold-button" to={`/workspace/read/${continueBook.id}`}>Continue reading ↗</Link></section>}
    <section className="section-block"><div className="section-heading"><div><span className="eyebrow">HAND-PICKED</span><h2 className="serif">A few good places to start</h2></div><Link className="subtle-link" to="/workspace/discover">View all ↗</Link></div><div className="book-grid">{books.slice(0,4).map(book => <BookCard key={book.id} book={book}/>)}</div></section>
    <section className="welcome-strip"><div><span className="eyebrow">YOUR READING ROOM</span><h2 className="serif">{session ? `Welcome back, ${session.name}.` : 'Make the reading room yours.'}</h2><p>Keep your favourite titles close, save your thoughts, and return whenever you like.</p></div><Link className="outline-button" to="/workspace/shelf">Open your shelf ↗</Link></section>
    {saved.length > 0 && <section className="section-block"><div className="section-heading"><div><span className="eyebrow">SAVED FOR LATER</span><h2 className="serif">Your shelf</h2></div><Link className="subtle-link" to="/workspace/shelf">See shelf ↗</Link></div><div className="book-grid">{saved.slice(0,4).map(book => <BookCard key={book.id} book={book}/>)}</div></section>}
  </div>;
}
