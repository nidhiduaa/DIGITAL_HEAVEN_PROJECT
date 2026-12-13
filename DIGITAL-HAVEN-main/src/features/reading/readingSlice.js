import { createSlice } from '@reduxjs/toolkit';

const initialState = { shelf: [], bookmarks: [], progress: {}, settings: { readerTheme: 'sepia', fontSize: 19 } };
const readingSlice = createSlice({
  name: 'reading', initialState,
  reducers: {
    toggleShelf(state, action) {
      const id = action.payload;
      state.shelf = state.shelf.includes(id) ? state.shelf.filter(x => x !== id) : [...state.shelf, id];
    },
    setProgress(state, action) { const { id, percent, chapter = 0 } = action.payload; state.progress[id] = { percent: Math.max(0, Math.min(100, percent)), chapter, updatedAt: Date.now() }; },
    toggleBookmark(state, action) {
      const item = action.payload;
      const exists = state.bookmarks.some(b => b.bookId === item.bookId && b.chapter === item.chapter && b.position === item.position);
      state.bookmarks = exists ? state.bookmarks.filter(b => !(b.bookId === item.bookId && b.chapter === item.chapter && b.position === item.position)) : [...state.bookmarks, { ...item, id: `${item.bookId}-${item.chapter}-${item.position}`, createdAt: Date.now() }];
    },
    removeBookmark(state, action) { state.bookmarks = state.bookmarks.filter(b => b.id !== action.payload); },
    updateReaderSettings(state, action) { state.settings = { ...state.settings, ...action.payload }; }
  }
});
export const { toggleShelf, setProgress, toggleBookmark, removeBookmark, updateReaderSettings } = readingSlice.actions;
export default readingSlice.reducer;
