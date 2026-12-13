import { NavLink, Outlet, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useApp } from '../context/AppContext';
export default function Layout() {
  const count = useSelector(state => state.reading.shelf.length);
  const { theme, setTheme, session } = useApp();
  return <div className="app-shell"><header className="topbar"><div className="topbar-inner">
    <Link className="brand" to="/workspace"><span className="brand-mark">✦</span><span>Digital <em>Heaven</em></span></Link>
    <nav className="main-nav" aria-label="Main navigation"><NavLink end to="/workspace">Home</NavLink><NavLink to="/workspace/discover">Discover</NavLink><NavLink to="/workspace/shelf">My Shelf <span className="count">{count}</span></NavLink><NavLink to="/workspace/notes">Notes</NavLink></nav>
    <div className="top-actions"><button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">{theme === 'dark' ? '☼' : '☾'}</button><Link className="account-link" to={session ? '/workspace/account' : '/workspace/login'}>{session ? session.name.split(' ')[0] : 'Sign in'}</Link></div>
  </div></header><main className="page-wrap"><Outlet /></main><footer className="footer"><span>Digital Heaven · Ink & Gilt</span><span>A quiet place for curious readers.</span><span>Built with React · Vite · Open Library</span></footer></div>;
}
