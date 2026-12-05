# Add a menu page to the bakery site
Kind: website
Estimate: Light
Model: haiku
After: nothing
Repos: nothing

## Goal
Give visitors a menu page listing everything the bakery sells, linked from every page.

## Context
- The site is plain HTML with one stylesheet. Read `index.html`, `about.html` and `styles.css` first and copy their structure (head, header, nav, footer).
- The menu is in `context/menu.md`: three sections and twelve items. Use the names, descriptions and prices exactly as written there. See `context/decisions.md`.
- `npm test` (in `tests/site.test.js`) checks that every page has a title, uses `styles.css`, and that every local link points at a file that exists.

## Deliverable
1. `menu.html` at the repo root, with the same header, nav and footer as the other pages, a `<title>` that contains "Menu", one `<h2>` per section in the order of `context/menu.md`, and each item showing its name, description and price written as `$9.00`.
2. A "Menu" link to `menu.html` in the nav of every page (`index.html`, `about.html`, `menu.html`), placed right after "Home".
3. Any CSS the page needs, added to `styles.css`. No new stylesheet.

## Done when
- [ ] `npm test` passes
- [ ] `menu.html` lists all 12 items from `context/menu.md` with names and prices exactly as written there, prices shown as `$` plus two decimals
- [ ] Every page's nav has a Menu link right after Home
- [ ] The page is readable on a 375px-wide screen with no sideways scrolling

## Ground rules
Change only `menu.html`, `index.html`, `about.html` and `styles.css`, plus `RESULT.md` in this folder. No JavaScript, no images, no new files.
