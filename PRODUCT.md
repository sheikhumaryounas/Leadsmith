# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Owners of small metal fabrication workshops (gates, railings, balustrades, staircases) who also work on the shop floor. They use Leadsmith equally on two screens: on a phone in the workshop, to approve a reply or check a job between other work, and at a desk at the end of the day, to price quotes, chase payments and raise invoices.

Each workshop can add teammates with one of three roles:

- **Owner**: everything.
- **Office**: everything except the team.
- **Workshop**: job sheets only.

## Product Purpose

Leadsmith turns a workshop's enquiries into won jobs. It reads each enquiry, drafts the reply, sends the quote with a PDF, chases the customer automatically, then tracks the won job through deposit, fitting, final payment and invoice.

Success means no enquiry goes unanswered and no sent quote is forgotten. The owner spends less time at the desk and wins more of the work they quote.

It is sold as a multi-tenant product: many independent workshops sign up and each runs its own account. Ridgeway Fabrication (owner Dave) is the demo account, not a customer.

## Positioning

Generic job tools such as Tradify, Jobber or a spreadsheet can't honestly claim all four of these together:

1. **It speaks fabrication.** It picks sizes, finish and quantity out of a customer's message, lists what is missing, and drafts the reply that asks for it.
2. **Nothing goes out without the owner's OK.** Every email waits for approval, editing or a change of tone.
3. **It follows up by itself.** After a quote it sends check-ins on day 3, 7 and 14 (adjustable). They stop when the customer replies.
4. **One place from enquiry to invoice.** Enquiry, quote, job, deposit, payment and invoice live in one record.

## Operating Context

- **Enquiry flow:** New enquiry → Needs your OK → Waiting on customer (nudge after a set time) → Ready to price → Quote sent (check-ins) → Won or Lost (with a reason; can be reopened).
- **Won jobs:** deposit invoiced → deposit paid → fitted → paid in full → invoice PDF.
- **Where enquiries come from:** added by hand, or posted by the workshop's own website form (Settings › Inbox and website form).
- **Money:** always shown in dollars with a "$" sign, as whole amounts (`$48,210`) on screen and with cents on PDFs. Never show "£" or the word pounds anywhere (user decision, 2026-12-05). Amounts are stored as integer cents (the code calls them pence).
- **Workshop details:** VAT, bank details with a sort code and account number, and addresses with a town and postcode.
- **Weekly rhythm:** a Dashboard of what needs the owner today, a Today list, and a weekly Report.

## Capabilities and Constraints

Built and working:

- Enquiry extraction (rule-based), drafted replies with tone options, quotes and invoices as PDF.
- Scheduled check-ins and nudges, jobs with deposits, roles, the website form, and a dashboard and report.
- Light and dark themes, and a Ctrl+K command palette.

Not built yet. Never present these as working:

- Reading replies straight from the inbox (Gmail/IMAP). Replies are added in the app for now.
- AI reading of messages. Extraction is rule-based.
- Photo uploads.
- SMS and WhatsApp sending.
- Online payments.
- Alert emails to the owner (customer replied, job won, morning summary, weekly report). The switches are saved, but nothing sends them yet.

Stack: React + Vite front end at the repo root (deployed on Vercel), and an Express + MongoDB API in `server/`.

Terminology the product uses: enquiry, quote, check-in, nudge, job, deposit, "Needs your OK", "Waiting on customer", "Ready to price".

## Brand Commitments

- **Name:** Leadsmith, with the anvil wordmark (`src/components/Logo.jsx`, `public/favicon.svg`).
- **Voice:** plain-spoken, workmanlike, a little warm. Short, plain British English that sounds like a person ("Nothing goes out without your OK"), never sales talk.
- **Generated photos:** they were tried for the sign-in panel and the empty states, then rejected by the user. Don't add them again unless asked.

## Evidence on Hand

- **Demo data:** Ridgeway Fabrication, loaded by `npm run seed` from `server/src/seed`.
- **Absences:** no real customers, testimonials, usage figures, pricing or reviews exist yet. Don't invent any.

## Product Principles

1. **The owner stays in control.** Leadsmith drafts, reminds and tracks, but the owner approves anything that reaches a customer.
2. **Answer "what needs me now?" first.** Every screen leads with the next action, because the owner's time on the app is short and squeezed in between workshop jobs.
3. **Just as good on a phone in the workshop as at the desk.** Neither screen is an afterthought.
4. **Speak the trade.** Use the words fabricators use (sizes, finish, deposit, fitted), not CRM jargon.
5. **Never imply something works when it doesn't.** Unbuilt features stay clearly unbuilt.

## Accessibility & Inclusion

No formal standard has been set for the product.
