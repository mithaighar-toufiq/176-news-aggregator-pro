# #176 News Aggregator Pro - The Daily Sample (Advanced)

Part of the TOUSI 280-project plan, Advanced series (#153-200).

## Honest scope

This is an offline aggregator demo. ALL content is fictional sample data
written for this project: the 30 articles, the six sources (The Sample Times,
Demo Herald, Fictional Post, Example Wire, Placeholder Journal, Mock Gazette)
and the author bylines are invented. No feeds are fetched, nothing is live,
and there are no breaking-news claims. A red SAMPLE DATA banner sits at the
top of the page and the reader view repeats the warning on every article.
Article dates are fixed sample dates in December 2026.

## How to run

Open `index.html` by double-clicking it. It works from `file://` with no
server, no internet and no external assets (no CDN, fonts or images).
Files: `index.html`, `style.css`, `script.js`, `README.md`.

## Features

- 30 sample articles across 6 categories (Tech, Business, Sports, India,
  World, Health), 5 per category, each with headline, summary, three-paragraph
  body, fictional source and author, sample date, tags and computed reading
  time (words / 200, minimum 1 minute).
- Category filter chips with per-category counts, source filter dropdown,
  full-text search across headline, summary, body, source, author and tags.
  All filters combine, with a live result count and a clear-filters button.
- Sorting: newest first, oldest first, headline A to Z, shortest read.
- Trending tags computed from the article data (tag frequency across the set,
  top 8 with counts). Clicking a tag filters the grid; the active tag is
  shown with a clear button. Tags inside the reader work the same way.
- Article reader view: full-screen reading panel with sample-data warning,
  byline, reading time and word count, drop-cap body text, scroll progress
  bar, font size controls (persisted), save button, previous/next article
  navigation within the current filtered list, Escape to close.
- Bookmarks: save/unsave from cards or the reader, "Saved only" toggle,
  saved count in the masthead. Read tracking: opening an article marks it
  read, shown on the card and counted in the masthead.
- Dark/light reading mode toggle for the whole app, persisted in
  localStorage along with saved articles, read state and reader font size.
- Featured lead story layout when no filters are active, responsive grid
  (3 / 2 / 1 columns), all article text HTML-escaped at render time.

## Limits

- Sample data only, by design. This app does not fetch, scrape or display
  real news, and must not be presented as doing so.
- Data is per-browser localStorage; clearing site data removes it.

## Double-check

- Check-1: `node --check script.js`, jsdom core-flow assertions (catalog
  integrity: 30 articles, 6 categories x 5, unique ids, reading time math,
  trending tag computation, category/source/search/tag/saved filters
  combining, all four sort orders, reader open/read-marking/prev-next/close,
  bookmark toggle, theme toggle, persistence roundtrip through localStorage,
  empty-state handling), credit grep in UI and README, external-reference
  scan, emoji/symbol scan.
- Check-2: independent re-run of the same suite, zero errors.
- jsdom cannot verify visual layout; DOM structure, state and content are
  what the tests cover.

Built by MITHAIGHAR TOUFIQ
