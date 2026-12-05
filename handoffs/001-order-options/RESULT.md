# Result: Pick a free way to receive order-ahead requests
Hand-off: 001-order-options
Status: done
Model: sonnet
Run time: 2 min

## What I did
Checked the providers' own pricing and documentation pages and compared Web3Forms, FormSubmit and FormBold. Recommended Web3Forms and wrote the report with the table, recommendation, form snippet and five setup steps.

## Where it is
`handoffs/001-order-options/report.md`

## Done when
- [x] The table has exactly three services, each with a free tier of at least 60 submissions a month and no credit card needed, and each figure links to the provider's own page — Web3Forms 250, FormSubmit unlimited, FormBold 250; each row links to the provider's own pricing/docs/home page (report.md, Comparison table).
- [x] The snippet is valid HTML with all five fields, and `required` on name, email and order — report.md "Form snippet": name, email, phone, pickup_date (`type="date"`), order; required on name, email, order.
- [x] The report says the date each provider's page was checked — "checked 2026-12-05" in every table row and at the top of report.md.

## Decisions and assumptions
- Formspree was excluded: its free plan is 50 a month, under the 60 needed.
- FormSubmit's page mentions no payment at all and says no registration is required; I recorded "No" on that basis. FormBold's home page says "No credit card needed"; its pricing page is silent, so I linked both.
- I did not submit a live test form (no real access key), so the snippet was checked against Web3Forms' published example, not run.
- Web3Forms trusted domains are Pro-only, so setup steps don't use them.

## Left to do
Nothing. Hand-off 004 can use the snippet once the owner supplies the access key.
