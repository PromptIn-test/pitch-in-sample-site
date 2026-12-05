# Build the order-ahead form
Kind: website
Estimate: Light
Model: sonnet
After: 001-order-options
Repos: nothing

## Goal
Let visitors send an order-ahead request from the site, using the form backend picked in hand-off 001.

## Context
- Read `handoffs/001-order-options/report.md` and `handoffs/001-order-options/RESULT.md` first. Use the recommended service and its snippet; don't pick again.
- The home page `index.html` already has an "Order ahead" section (`id="order"`). Read `index.html` and `styles.css`.
- If `menu.html` exists, link to it from the form ("See the menu"). If it doesn't, leave that out.
- See `context/decisions.md`: no paid services, no server, no JavaScript framework.

## Deliverable
Replace the content of the `id="order"` section in `index.html` with the form from the report: five fields (name, email, phone, pickup date, order), each with a visible `<label for>`, `required` on name, email and order, and a submit button. Keep the `YOUR_FORM_ID` placeholder and add an HTML comment above the form telling the owner where to get the real id. Style it in `styles.css`.

## Done when
- [ ] `npm test` passes
- [ ] The form has the five fields, each with a `<label>` whose `for` matches the field's `id`
- [ ] The form's `action` and field names match the recommended service's documentation, with a link to that page in RESULT.md
- [ ] The form is usable on a 375px-wide screen with no sideways scrolling

## Ground rules
Change only `index.html` and `styles.css`, plus `RESULT.md` in this folder.
