import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider as ReduxProvider } from 'react-redux';
import { store } from './app/store';
import { AppProvider } from './context/AppContext';
import App from './App';
import './styles.css';

document.title = `${import.meta.env.VITE_APP_NAME || 'Digital Heaven'} — Ink & Gilt`;

// Cache the app shell for repeat visits when deployed over HTTPS or localhost.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ReduxProvider store={store}>
      <AppProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </AppProvider>
    </ReduxProvider>
  </React.StrictMode>
);
