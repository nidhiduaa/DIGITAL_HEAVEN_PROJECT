# Digital Heaven — Ink & Gilt

A React + Vite digital reading platform. The product remains a personal digital library and in-browser reading experience — not a bookstore.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Build and tests

```bash
npm run build
npm test
npm run preview
```

## Product features

- Digital library catalogue with search, genre filters and sorting.
- Book details connected to a dedicated, sepia-first reading interface.
- Public-domain full-text editions loaded from Project Gutenberg for *Pride and Prejudice*, *Little Women* and *The Great Gatsby*; other catalogue entries are explicitly marked preview-only until a licensed full-text source is connected.
- Personal reading shelf, saved books, reading progress and page bookmarks.
- Reader appearance controls for sepia, light and dark modes, plus adjustable type size.
- Save selected passages into Reading Notes; notes support create, edit, delete, search, filter and sort.
- Open Library live search with debounce, request cancellation, loading/error states and incremental pagination.
- React Router nested routes, dynamic book IDs, query parameters, protected demo account route and 404.
- Context API for theme, notifications and demo session; Redux Toolkit for reading shelf, bookmarks, progress and reader settings.
- Responsive layout, lazy-loaded pages, reusable components, custom hooks and memoized UI.

## Routes

- `/workspace` — Home / reading dashboard
- `/workspace/discover` — Curated collection and Open Library search (`?tab=live`)
- `/workspace/book/:id` — Book details
- `/workspace/read/:id` — In-browser reader
- `/workspace/shelf` — Saved books, progress and bookmarks
- `/workspace/notes` — Reading notes
- `/workspace/register`, `/workspace/login`, `/workspace/account` — Demo profile flows

## Syllabus coverage

| Lectures | Implementation |
|---|---|
| 1–6 | Semantic layout, accessibility basics, CSS box model, Flexbox, Grid and responsive breakpoints |
| 7–12 | ES modules, modern JavaScript, Vite setup, component and Git-ready project structure |
| 13–18 | Fetch API, promises, async state, JSON/localStorage, DOM theme state and forms |
| 19–30 | React, JSX, components, props, lists, conditional rendering and Vite |
| 31–36 | useState, useEffect, useMemo, useCallback, useRef, custom hooks and reusable composition |
| 37–48 | React Router, nested and dynamic routes, query params, protected route and 404 |
| 49–54 | Context API and Redux Toolkit for shared reading state |
| 55–66 | Form validation, reusable fields, modals, tabs, dropdowns, search, filter and sort |
| 67–72 | Open Library REST API, loading/error handling, debounce, cancellation and pagination |
| 73–78 | Testing setup, memoization, lazy loading and Suspense |
| 79–90 | Environment configuration, build/deployment configuration and project documentation |

## Honest demo limitations

Registration/login are browser-only demonstration flows, not secure authentication. Notes and reading data are stored locally in the current browser. Project Gutenberg text is fetched from its public-domain text endpoints and therefore requires an internet connection. A title without a verified full-text source is labelled as a preview; the app does not claim to provide the complete book.

## Deployment

Vercel and Netlify configuration files are included. Use `npm run build` and publish the generated `dist/` directory. The supplied deployment rewrites support the BrowserRouter routes.

## Original source reference

The supplied legacy HTML, stylesheet and React workspace add-on are retained under `legacy/` for reference. The add-on expects a separate vanilla application engine (`State`, `BOOKS`, `bookById`, `goView`, etc.) that was not included in the supplied uploads. The Vite app is self-contained and retains the Ink & Gilt visual direction while implementing the reading-first product in React.


## Reading content included

The in-browser reader provides complete, paginated public-domain text for these catalogue titles:
- **Pride and Prejudice** — Jane Austen (Project Gutenberg eBook 1342)
- **Little Women** — Louisa May Alcott (Project Gutenberg eBook 514)
- **The Great Gatsby** — F. Scott Fitzgerald (Project Gutenberg eBook 64317)

The reader downloads the official plain-text edition when opened. If the browser blocks the direct request, it retries through Jina Reader's text endpoint. An internet connection is required; the full books are not embedded for offline reading.

The remaining catalogue titles (Dune, The Left Hand of Darkness, Educated, Sapiens, and Atomic Habits) are preview-only because this project does not include licensed full-text editions for them. Their descriptions are not presented as book chapters.

Source editions: Project Gutenberg, https://www.gutenberg.org/ebooks/1342, https://www.gutenberg.org/ebooks/514, https://www.gutenberg.org/ebooks/64317. Check local copyright rules before redistributing or using an edition in your jurisdiction.


## Offline reading

The three included public-domain editions are saved in the browser's persistent Cache Storage after the first successful online opening. Once a book has loaded successfully on a device, reopen it later without a connection and the reader will use the saved text. This is an offline-after-first-download feature, not a pre-bundled copy of the books inside the ZIP. Clear-site-data, private browsing, or browser storage eviction can remove the saved editions. Open each of the three titles once while online before going offline.


## Expanded reading library

The curated library now contains 28 complete public-domain editions, including Pride and Prejudice, Little Women, The Great Gatsby, Alice's Adventures in Wonderland, Sherlock Holmes, Frankenstein, Dracula, Jane Eyre, Wuthering Heights, Emma, Sense and Sensibility, Persuasion, Moby-Dick, War and Peace, Crime and Punishment, The Count of Monte Cristo, A Christmas Carol, Tom Sawyer, Huckleberry Finn, Treasure Island, Around the World in Eighty Days, The Time Machine, The Secret Garden, Anne of Green Gables, The Yellow Wallpaper, Great Expectations, A Tale of Two Cities and The Metamorphosis.

Full text editions are fetched from Project Gutenberg when a reader opens a book, with a text-proxy fallback for browser CORS restrictions. After a successful first open, the complete text is saved in browser Cache Storage for offline reading on that device. This archive does not embed the book files themselves. The app shell is cached by the included service worker in production; offline support requires the app to have been visited once while online, and browsers may clear stored data.

Reader features include saved reading progress, page bookmarks, selected-passage notes, adjustable font size, sepia/light/dark reading themes, in-book text search, page progress, keyboard page turning, and a responsive reading layout.
