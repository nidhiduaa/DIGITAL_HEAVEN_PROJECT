import { configureStore } from '@reduxjs/toolkit';
import readingReducer from '../features/reading/readingSlice';
const defaults = { shelf: [], bookmarks: [], progress: {}, settings: { readerTheme: 'sepia', fontSize: 19 } };
const loadReading = () => { try { return { ...defaults, ...JSON.parse(localStorage.getItem('dh_reading')) }; } catch { return defaults; } };
export const store = configureStore({ reducer: { reading: readingReducer }, preloadedState: { reading: loadReading() } });
store.subscribe(() => { try { localStorage.setItem('dh_reading', JSON.stringify(store.getState().reading)); } catch { /* Browser storage may be unavailable. */ } });
