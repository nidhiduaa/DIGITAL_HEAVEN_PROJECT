import { describe, expect, it } from 'vitest';
import reducer, { toggleShelf, setProgress, toggleBookmark, removeBookmark } from '../src/features/reading/readingSlice';
const initial = { shelf: [], bookmarks: [], progress: {}, settings: { readerTheme: 'sepia', fontSize: 19 } };
describe('reading library state', () => {
  it('adds and removes a book from the shelf', () => {
    const saved = reducer(initial, toggleShelf('little-women'));
    expect(saved.shelf).toEqual(['little-women']);
    expect(reducer(saved, toggleShelf('little-women')).shelf).toEqual([]);
  });
  it('stores bounded reading progress', () => {
    expect(reducer(initial, setProgress({ id: 'gatsby', percent: 120, chapter: 3 })).progress.gatsby.percent).toBe(100);
  });
  it('toggles and removes page bookmarks', () => {
    const item = { bookId: 'gatsby', bookTitle: 'The Great Gatsby', chapter: 0, position: 2, label: 'Page 3' };
    const saved = reducer(initial, toggleBookmark(item));
    expect(saved.bookmarks).toHaveLength(1);
    expect(reducer(saved, removeBookmark(saved.bookmarks[0].id)).bookmarks).toHaveLength(0);
  });
});
