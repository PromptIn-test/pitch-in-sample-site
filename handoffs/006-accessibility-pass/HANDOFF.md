# Make every page pass an accessibility check
Kind: website
Estimate: Medium
Model: sonnet
After: nothing
Repos: nothing

## Goal
Customers include older regulars who use screen readers and large text. Make every page of the site pass an automated accessibility check and work with a keyboard alone, without changing how it looks more than needed.

## Context
- Pages: `index.html`, `about.html`, `menu.html` (and `print/price-list.html`, which is only printed, so leave it out). One stylesheet, `styles.css`.
- There is no build step and no dependencies in `package.json`. For the check, use axe-core run in headless Chromium (for example `npx playwright` with `@axe-core/playwright`, or axe-core injected from a CDN), installed outside the repo or with `npx`, so `package.json` stays dependency-free.
- Brand colours are in `styles.css`. Contrast fixes should darken text, not change the brand colour itself.

## Deliverable
Fixes in the HTML and `styles.css` so that axe reports no violations at the "serious" or "critical" level on the three pages, plus a visible focus outline on every link, button and form field. Put the script you used to run axe in `handoffs/006-accessibility-pass/axe-check.mjs` so the coordinator can rerun it, with a comment at the top saying how to run it.

## Done when
- [ ] Running the script in `handoffs/006-accessibility-pass/` reports 0 serious and 0 critical violations on `index.html`, `about.html` and `menu.html`; RESULT.md shows the command and the before and after counts
- [ ] Every link, button and form field shows a visible focus outline when reached with Tab (say how you checked)
- [ ] `npm test` passes and `package.json` has no new dependencies
- [ ] Screenshots before and after at 1280px wide show the layout is unchanged apart from colour and focus fixes (describe the differences in RESULT.md; don't commit images)

## Ground rules
Change only the three pages, `styles.css`, and files in `handoffs/006-accessibility-pass/`.
