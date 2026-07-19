# Personalized Content Dashboard

A responsive dashboard that pulls together news, recommendations, and social
posts into one personalized, customizable feed. Built for the SDE Intern
frontend take-home assignment.

## Live Demo / Video
- Live link: https://dashboard-reactjs-redux-j8432wgyf-nikhil-mugalis-projects.vercel.app/
- Demo video:will be added soon

## Tech Stack
- **Next.js 14** (Pages Router) + **TypeScript**
- **Redux Toolkit** + **redux-persist** for global state and persisted preferences/favorites
- **Tailwind CSS** for styling and dark mode
- **Framer Motion** for card animations and transitions
- **Jest + React Testing Library** for unit tests

## Getting Started

```bash
npm install
cp .env.example .env.local   # optional - see "Real API keys" below
npm run dev
```

Open http://localhost:3000. The app works immediately with no API keys -
it uses realistic mock data by default (see "Real API keys" below).

### Run tests
```bash
npm test
```

### Production build
```bash
npm run build
npm start
```

## Features

- **Personalized feed** - unified cards from three sources (news,
  recommendations, social posts), merged and interleaved.
- **Settings panel** - toggle preferred categories (technology, sports,
  finance, entertainment, health, science). Saved automatically via
  `redux-persist` + `localStorage`, so preferences survive a reload.
- **Favorites** - star any card; favorited items appear in their own
  section and persist across sessions.
- **Trending section** - a snapshot of top items across your categories.
- **Debounced search** - filters the feed by title/description/category,
  350ms debounce so it doesn't refilter on every keystroke.
- **Drag-and-drop reordering** - drag a card and drop it on another to
  reorder your feed.
- **Dark mode** - toggle in the header, applied via a `dark` class and
  Tailwind's `darkMode: "class"` strategy, persisted like preferences.
- **Infinite scroll** - an `IntersectionObserver`-based sentinel loads
  the next page as you scroll down the feed.
- **Loading / empty / error states** - skeleton cards while loading, a
  friendly empty state when a filter matches nothing, and an error
  banner if a fetch fails.

## Architecture Notes

```
pages/
  _app.tsx        - Redux Provider + PersistGate + dark-mode sync
  index.tsx        - Dashboard shell: sidebar, header, and the 4 sections
components/
  Sidebar.tsx, Header.tsx, SettingsPanel.tsx
  ContentCard.tsx  - a single card (image, badge, favorite star, CTA)
  ContentGrid.tsx  - grid of cards with loading/empty/error handling
store/
  store.ts                    - configureStore + redux-persist setup
  slices/preferencesSlice.ts  - categories, dark mode (persisted)
  slices/contentSlice.ts      - items, favorites, search, pagination (async thunk)
lib/
  api.ts     - fetch layer (real NewsAPI call + mock recs/social, merges results)
  types.ts   - shared TypeScript types
hooks/
  useDebouncedValue.ts, useInfiniteScroll.ts, redux.ts (typed hooks)
```

### Why one unified `ContentItem` type?
News articles, movie/music recommendations, and social posts all render
as the same card shape (image, title, description, CTA), so normalizing
every source into one `ContentItem` type up front keeps the UI, the
Redux state, and search/filtering logic simple - one grid component
handles all three sources.

### Real API keys
This project ships with **mock data by default** so it always demos
cleanly. To use real news data:

1. Get a free key at https://newsapi.org/register
2. Add it to `.env.local` as `NEXT_PUBLIC_NEWS_API_KEY=your_key_here`
3. Restart `npm run dev`

Note: NewsAPI's free tier blocks browser-origin requests in production,
so for a real deployment you'd proxy this through a Next.js API route
(`pages/api/news.ts`) instead of calling it client-side - noted here as
a known limitation given the 48-hour scope. Recommendations and social
posts use mock data by design (per the assignment's "can be a mock API
if necessary" allowance for social, and to avoid needing paid
TMDB/Spotify OAuth flows for a take-home).

### Drag-and-drop implementation
Reordering uses the native HTML5 drag-and-drop API (`draggable`,
`onDragStart`/`onDragOver`/`onDrop`) rather than a library like
`react-dnd`, to keep the dependency footprint small - it's fully
functional for reordering cards within the feed.

## Known Trade-offs (given the 48-hour scope)
- No authentication (out of scope per assignment's "if applicable").
- No WebSockets/real-time updates or i18n (bonus features, skipped to
  focus on the core requirements).
- Test coverage focuses on reducer logic and the search filter
  (the parts with the most edge cases) rather than full E2E coverage.
- Infinite scroll is capped at 5 pages of mock data as a demo boundary.

## Accessibility
- All interactive elements (search input, buttons, toggle) have visible
  focus states and `aria-label`s where the icon alone isn't descriptive.
- Color contrast follows Tailwind's default palette in both light and
  dark mode.
