# Take-Home: How should Hunter monitor a sales team's TAM?

Source: `take-home.pdf` (Salesforce, Director of Product Management, Hunter). Transcribed in full so every line can be audited at the end. Each line has an ID (C = context, A = assignment, D = deliverable), used as the rows of `2. Product/coverage.md`.

> Spend no more than 4 hours. AI tools encouraged. Share chat history with the submission.

## Context
- **C1.** Hunter is Salesforce's personal assistant agent for Sellers (Account Executives), built on a long-running agent harness optimized for Revenue, similar to Claude Cowork or ChatGPT Work.
- **C2.** It comes out of the box with sales skills and UX primitives (prospecting, account research, meeting prep, etc.), optimized for Salesforce and sales use cases.
- **C3.** Hunter auto-learns the customer's sales motion from past call recordings, emails, CRM data, etc., so it completes those use cases with deep customer context.
- **C4.** Hunter has built-in access to 3rd-party data vendors (ZoomInfo, Demandbase, Apollo). Customers don't need pre-existing contracts. Hunter can enrich and invoice the customer's admin for pass-through enrichment charges.

## Assignment
- **A1.** *"I have 200,000 accounts in my TAM. I want Hunter to watch all of them. Every morning, I want my sellers to know which accounts need attention, why now, and what Hunter has already done for them."*
- **A2.** Turn Hunter and its vendor integrations, currently designed only for **one-off, pull-style enrichment**, into **ongoing monitoring** of a customer's TAM.
- **A3.** Sales teams should be able to **trust** Hunter to monitor their entire TAM, **recognize when an account deserves attention**, and **act at the right time**, all **cost efficiently**.
- **A4.** Success = it **compels sellers to use Hunter over other AI tools** and ultimately helps them **close more revenue**.

## Deliverable 1: Prototype the user experience
Visual prototype; product decisions and interaction design matter. Mocked data is fine. No backend or live integrations expected.

**Setup:** show how a sales team gets Hunter monitoring its TAM.
- **D1.1** Who sets it up
- **D1.2** What input Hunter needs
- **D1.3** What Hunter infers from the customer's sales history
- **D1.4** What the user can control

**Signals:** illustrate how the user defines a meaningful match for each signal.
- **D1.5** **Customer job changes:** someone who worked at an existing customer joins a prospect account. How does the user identify the customer relationships and role changes that matter?
- **D1.6** **Earnings calls:** an executive discusses an initiative the seller can help with. How does the user describe what to listen for?
- **D1.7** Show a passage from an earnings call transcript that would qualify.
- **D1.8** **Hiring surges:** a target account speeds up hiring in a relevant function. Which roles count?
- **D1.9** What makes the increase meaningful for that account?

**Next morning:** two accounts from the same TAM, one Hunter acts on and one it keeps watching.
- **D1.10** What the seller sees
- **D1.11** What Hunter has done
- **D1.12** Why the accounts warrant different treatment

## Deliverable 2: Brief write-up
One page explaining the decisions, using the prompts below, plus an attached skill file for Hunter.

**Agent behavior**
- **D2.1** Write the skill file you'd give Hunter to prioritize accounts.
- **D2.2** How Hunter decides where to focus
- **D2.3** When to spend money on enrichment
- **D2.4** When to tell the seller to act
- **D2.5** Apply the instructions to one example where a vendor report conflicts with CRM history.

**Vendor partnership:** pick one signal from the prototype.
- **D2.6** How would you monitor all 200,000 accounts for it?
- **D2.7** Trace it from setup to action.
- **D2.8** What do Hunter and the vendor each build?
- **D2.9** What data do they exchange, and when?
- **D2.10** What would you standardize across vendors?
- **D2.11** What would the vendor charge for?
- **D2.12** Why would they want to offer it through Hunter?

**Adoption**
- **D2.13** Why would a sales team move this workflow from another GTM tech tool to Hunter?
- **D2.14** What's the most important assumption you'd test with a customer, and how?
