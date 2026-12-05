# Pick a free way to receive order-ahead requests
Kind: research
Estimate: Light
Model: sonnet
After: nothing
Repos: nothing

## Goal
Choose how the bakery's static site will receive "order ahead" requests, so hand-off 004 can build the form without anyone deciding again. The site has no server and no budget.

## Context
- The site is plain HTML and CSS (`index.html`, `about.html`, `styles.css`), hosted as static files. See `context/decisions.md`: no paid services, no server, no build step.
- Expect about 60 orders a month. Each order should reach the bakery's email inbox.
- The form needs five fields: name, email, phone, pickup date, and the order itself (free text).
- The owner wants spam kept low and does not want to put a credit card on file anywhere.
- A `mailto:` link is the fallback if nothing else fits, but it depends on the visitor having an email app set up, so prefer a hosted form backend.

## Deliverable
`handoffs/001-order-options/report.md` with:
1. A table of three form backends that work from a plain HTML form on a static site: name, free submissions per month, credit card needed (yes/no), spam protection offered, link to the provider's own pricing or terms page.
2. One recommendation in two or three sentences, saying why.
3. A complete HTML `<form>` snippet for the recommended service with the five fields above, using `required` on name, email and order, and `type="date"` for pickup date. Use the placeholder `YOUR_FORM_ID` wherever the service needs an account id.
4. Setup steps for the owner: at most five numbered lines.

## Done when
- [ ] The table has exactly three services, each with a free tier of at least 60 submissions a month and no credit card needed, and each figure links to the provider's own page
- [ ] The snippet is valid HTML with all five fields, and `required` on name, email and order
- [ ] The report says the date each provider's page was checked

## Ground rules
Don't change anything outside `handoffs/001-order-options/`. Use only the providers' own pages for limits and prices, not blog posts.
