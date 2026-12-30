# Archived pages

Next.js ignores folders that start with an underscore, so these pages are not on the site.

**Christmas 2026:** `/christmas-gift`, `/christmas-present` and `/free-christmas-present`. Their
addresses redirect to `/new-year` (see `next.config.mjs`).

To bring one back, move its folder up into `(redesign)` and remove its redirect. Everything the
pages use is still in place: `components/christmas-gift`, `lib/christmas-gift`, the data files and
the `/api/christmas-gift` routes. `/christmas-gift/workshop`, our private page for making a
visitor's video by hand, is still live so the links in older lead emails keep working.
