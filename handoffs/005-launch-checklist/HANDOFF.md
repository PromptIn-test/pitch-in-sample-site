# Write the owner's launch checklist
Kind: document
Estimate: Light
Model: haiku
After: 004-order-form
Repos: nothing

## Goal
The site is built, but a few things only the owner can do before it goes live (the form key, checking prices, choosing hosting). Give the owner one page they can tick through without asking anyone.

## Context
- The order form uses Web3Forms with the placeholder `YOUR_FORM_ID` in `index.html`. Setup steps are in `handoffs/001-order-options/report.md`.
- Pages: `index.html`, `about.html`, `menu.html`, and the printable `print/price-list.html`. Prices live in both `menu.html` and `print/price-list.html` and must match `context/menu.md`.
- Read every `handoffs/*/RESULT.md` for decisions and "Left to do" items the owner should know about.
- See `context/decisions.md`: no paid services, no server.

## Deliverable
`LAUNCH.md` at the repo root: a short intro (two sentences), then a checklist of at most 12 `- [ ]` items in the order the owner should do them. Each item says what to do, where (a file path or a site), and how to tell it worked. End with a "Free hosting options" section naming two static hosts with free plans and a link to each host's own pricing page.

## Done when
- [ ] `LAUNCH.md` has between 6 and 12 checklist items, in a sensible order (form key before the test order)
- [ ] Every "Left to do" item from the earlier RESULT.md files appears in the checklist, or RESULT.md says why it was left out
- [ ] Both hosting options link to the host's own pricing page, checked on the date shown in RESULT.md
- [ ] `npm test` passes

## Ground rules
Change only `LAUNCH.md`, plus `RESULT.md` in this folder.
