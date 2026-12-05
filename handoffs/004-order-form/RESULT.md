# Result: Build the order-ahead form
Hand-off: 004-order-form
Status: done
Model: sonnet
Run time: 2 min

## What I did
Replaced the content of the `id="order"` section in `index.html` with the Web3Forms form from report.md (five fields, hidden access key and subject, honeypot, submit button), added an owner comment above it saying where to get the real key, and styled it in `styles.css`. Added a "See the menu" link because `menu.html` exists.

## Where it is
`index.html` (section `#order`), `styles.css` (`.order-form` rules at the end). Web3Forms documentation used: https://docs.web3forms.com/getting-started/installation

## Done when
- [x] `npm test` passes — `npm test`: pass 3, fail 0
- [x] The form has the five fields, each with a `<label>` whose `for` matches the field's `id` — Playwright check: name, email, phone, pickup, order-details all resolve to an element
- [x] The form's `action` and field names match the recommended service's documentation, with a link to that page in RESULT.md — action `https://api.web3forms.com/submit`, `method="POST"`, `access_key`, `botcheck` match https://docs.web3forms.com/getting-started/installation; other names (name, email, phone, pickup_date, order, subject) follow report.md
- [x] The form is usable on a 375px-wide screen with no sideways scrolling — Playwright at 375px: scrollWidth 375, innerWidth 375

## Decisions and assumptions
- The snippet's textarea used `id="order"`, which duplicates the section's `id="order"` (the nav links to `#order`). I changed the textarea id to `order-details` and kept `name="order"`.
- Kept `YOUR_FORM_ID` as the placeholder. I did not submit a live test (no real key).
- Reworded the intro line to mention the form while keeping the call-ahead option.

## Left to do
Nothing. The owner must put the real Web3Forms key in place of `YOUR_FORM_ID`.
