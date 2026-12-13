import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useSelector } from 'react-redux';
export default function Account() {
  const { session, setSession, toast } = useApp();
  const reading = useSelector(state => state.reading);
  const navigate = useNavigate();
  return <section className="account-panel"><span className="eyebrow">READER PROFILE</span><h1 className="serif">Hello, {session?.name}.</h1><p>{session?.email}</p><div className="stat-row"><div><b>{reading.shelf.length}</b><span>saved books</span></div><div><b>{reading.bookmarks.length}</b><span>bookmarks</span></div></div><p className="muted">This account is a browser-only demo session, not secure authentication. Your reading shelf and notes stay in this browser.</p><button className="outline-button" onClick={() => {setSession(null);toast('Signed out.');navigate('/workspace');}}>Sign out</button></section>;
}
