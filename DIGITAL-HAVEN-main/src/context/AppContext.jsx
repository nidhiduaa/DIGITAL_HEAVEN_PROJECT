import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const AppContext = createContext(null);
export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('dh_theme') || 'dark');
  const [session, setSession] = useState(() => {
    try { return JSON.parse(localStorage.getItem('dh_session')); } catch { return null; }
  });
  const [toasts, setToasts] = useState([]);
  const toast = useCallback((message) => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts(items => [...items, { id, message }]);
    window.setTimeout(() => setToasts(items => items.filter(item => item.id !== id)), 2800);
  }, []);
  useEffect(() => {
    document.body.dataset.theme = theme;
    localStorage.setItem('dh_theme', theme);
  }, [theme]);
  useEffect(() => {
    if (session) localStorage.setItem('dh_session', JSON.stringify(session));
    else localStorage.removeItem('dh_session');
  }, [session]);
  const value = useMemo(() => ({ theme, setTheme, session, setSession, toast }), [theme, session, toast]);
  return (
    <AppContext.Provider value={value}>
      {children}
      <div className="toast-wrap" aria-live="polite" aria-atomic="true">
        {toasts.map(t => <div className="toast" role="status" key={t.id}>{t.message}</div>)}
      </div>
    </AppContext.Provider>
  );
}
export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error('useApp must be used inside AppProvider');
  return value;
}
