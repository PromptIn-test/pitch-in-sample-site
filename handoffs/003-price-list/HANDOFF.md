# Make a printable price list for the counter
Kind: document
Estimate: Light
Model: haiku
After: nothing
Repos: nothing

## Goal
The bakery wants a one-page price list to print and tape by the till. It should be an HTML page that prints cleanly from a browser, so the owner can reprint it after any price change.

## Context
- The items and prices are in `context/menu.md`. Use them exactly. See `context/decisions.md`.
- It will be printed on US Letter paper, portrait, in black and white.
- The site's look is in `styles.css`; the price list doesn't need to match it, and should not load it.

## Deliverable
`print/price-list.html` (a new `print/` folder, so the site checks in `npm test`, which only read root pages, leave it alone): a standalone page (all CSS in a `<style>` tag) with the heading "Maple Street Bakery: prices", the three sections from `context/menu.md` in order, and each item with its name and price as `$9.00` (no descriptions). Include `@media print` rules with `@page { size: letter portrait; }` so it fits on one page, in black on white. Don't link it from the site's nav.

## Done when
- [ ] `print/price-list.html` lists all 12 items with names and prices exactly as in `context/menu.md`
- [ ] Printing to PDF (for example with headless Chromium) gives exactly one Letter page; RESULT.md says how this was checked and with what command
- [ ] `npm test` passes

## Ground rules
Change only `print/price-list.html`, plus `RESULT.md` in this folder.
