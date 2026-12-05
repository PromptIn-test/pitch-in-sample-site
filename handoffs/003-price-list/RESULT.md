# Result: Make a printable price list for the counter
Hand-off: 003-price-list
Status: done
Model: haiku
Run time: 1 min

## What I did
Built `print/price-list.html` as a standalone page with all CSS in a `<style>` tag, a "Maple Street Bakery: prices" heading, and the three sections from `context/menu.md` in their order (Bread, Pastry, Cakes and cookies). Each of the 12 items shows its name and price as `$X.00`, with no descriptions. The `@media print` rules include `@page { size: letter portrait; }` and print in black on white. The page does not load `styles.css` and is not linked from `index.html` or `about.html`. I rendered it to PDF with headless Chromium and it came out as one Letter page.

## Where it is
- `print/price-list.html` (new file, the only deliverable)
- `handoffs/003-price-list/RESULT.md` (this file)

## Done when
- [x] `print/price-list.html` lists all 12 items with names and prices exactly as in `context/menu.md` — checked by hand against the menu tables (prices 9.00, 9.50, 4.00, 7.50, 3.75, 4.25, 4.50, 3.50, 3.75, 2.50, 5.50, 14.00), and `pdftotext -layout` on the rendered PDF shows all 12 names and prices in the same order.
- [x] Printing to PDF (for example with headless Chromium) gives exactly one Letter page; RESULT.md says how this was checked and with what command — Ran `node /tmp/coworker-003-tools/pdfcheck.cjs` (Playwright `chromium.launch()`, `page.pdf({ format: 'Letter', preferCSSPageSize: true, printBackground: true })` on `file:///tmp/coworker-003/print/price-list.html`). Then `pdfinfo` reported `Pages: 1` and `Page size: 612 x 792 pts (letter)`.
- [x] `npm test` passes — `npm test`: 3 tests, 3 pass, 0 fail. The site checks only read root `.html` pages, so `print/` is not covered by them.

## Decisions and assumptions
- The menu gives prices in Canadian dollars (`context/menu.md`), but the hand-off doesn't say to show that. I added one small line under the list, "All prices in Canadian dollars.", so the counter copy is clear. Remove it if the owner doesn't want it.
- Used Georgia / Times New Roman as a serif print face, with fallbacks, since the page should not load `styles.css`. No web fonts.
- Body has a 6.5in max width and a 0.75in @page margin, so it fits on Letter portrait with room to spare.
- The PDF check and helper script live in `/tmp/coworker-003-tools/` and are not in the repo, as the instructions required.

## Left to do
Nothing. Reprinting after a price change means editing the `$` values in `print/price-list.html`. The hand-off doesn't ask for a generator.
