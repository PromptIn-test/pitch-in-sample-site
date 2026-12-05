# Result: Add a menu page to the bakery site
Hand-off: 002-menu-page
Status: done
Model: haiku
Run time: 3 min

## What I did
Added `menu.html` with the same header, nav and footer as the other pages, a title containing "Menu", and one `<h2>` per section (Bread, Pastry, Cakes and cookies) in the order of `context/menu.md`. Each of the 12 items shows its name, description and price as `$X.XX`. Added a "Menu" link right after "Home" in the nav of `index.html`, `about.html` and `menu.html`. Added the menu styles (list rows that wrap on narrow screens) to the existing `styles.css`, with no new files.

## Where it is
- `menu.html`
- `index.html`, `about.html` (nav link added after Home, line 14 in each)
- `styles.css` (menu styles appended at the end)
- `handoffs/002-menu-page/RESULT.md`

## Done when
- [x] `npm test` passes — `npm test` output: `# tests 3`, `# pass 3`, `# fail 0`
- [x] `menu.html` lists all 12 items from `context/menu.md` with names and prices exactly as written there, prices shown as `$` plus two decimals — a script compared every name, description and price row in `context/menu.md` with `menu.html` and reported "12 items; all match". Prices shown as $9.00, $9.50, $4.00, $7.50, $3.75, $4.25, $4.50, $3.50, $3.75, $2.50, $5.50, $14.00.
- [x] Every page's nav has a Menu link right after Home — `grep -n Menu index.html about.html menu.html` shows the link on line 14 of `index.html` and `about.html` and line 14 of `menu.html`, directly after the Home link.
- [x] The page is readable on a 375px-wide screen with no sideways scrolling — headless Chrome screenshot of `menu.html` at a 375px window width shows the full header, all three sections and the footer fitting the width with text wrapping inside the rows. I checked this from the screenshot; I did not measure scrollWidth.

## Decisions and assumptions
- The menu.md prices have no `$` sign and are in Canadian dollars, so I added `$` and two decimals on the page and a line "Prices are in Canadian dollars." under the title. The owner's note in `context/menu.md` says prices are CAD; the hand-off didn't ask for that line, so it is a small addition.
- Nav order on every page: Home, Menu, About, Hours, Order ahead. Menu sits right after Home as asked.
- The `<h1>` is "Menu", matching the About page's pattern of an `<h1>` on a content page.
- Items are a `<ul>` per section, with name and description in one block and the price on the right, so the price lines up on each row.
- Menu styles were added with plain CSS (flex rows, a light divider), using the colours already in `styles.css`. No JavaScript, no images.
- The screenshot was saved outside the repo (`/tmp/coworker-002-shot/`) and is not committed.

## Left to do
Nothing.
