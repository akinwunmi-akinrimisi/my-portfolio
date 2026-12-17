# Portfolio update: new photo, three platforms, rate card

Status: **DRAFT FOR REVIEW. Nothing has been built.** Written 2026-12-17.
Target named by the owner: https://my-portfolio-tau-ten-zyq6uxser0.vercel.app

## 1. What was asked

1. Replace the hero photo with `my-pic.jpg`.
2. Add three shipped platforms to the projects: the Cloudboosta LMS (learn.cloudboosta.com), the company website (www.cloudboosta.com) and Cloudoptics (cloudoptics.cloudboosta.com).
3. Add a rate card for two audiences, then design its display so it shows how the pieces connect.
   - Audience A: businesses that want a full ecommerce site, with automations as an extra package. First, an analysis of which automations fit Nigerian ecommerce.
   - Audience B: businesses that want full automation: AI voice agents for calls, WhatsApp and the website, plus lead follow-up.

## 2. What I read, and what I found

| Source | Finding |
|---|---|
| `AI-DevOps-Course/.env` | **Credentials only, no project details.** I read the key names, never the values. It holds live keys (AWS console login, Anthropic, DigitalOcean, n8n, Netlify, Resend, Slack and others). Nothing from it is used here. The real project facts are in the three repos below. Rotation of the portfolio's own two leaked credentials is still open (see memory). |
| `cloudboosta-lms` (LMS source) | Next.js 16, TypeScript, Tailwind v4, PostgreSQL 18 with Drizzle, Better Auth, Caddy, Docker Compose on a DigitalOcean London droplet, Resend, GitHub Actions deploys. Invite-only sign-in (magic link and Google). A lab player with a real-console clip per step, saved progress, unlock by cohort date, a "this didn't work" queue and an admin view of who is stuck. Repo started 16 Oct 2026, 770 commits. Live page shows 5 courses on one path. |
| `cloudboosta-b2b` (website source) | Static pages on Netlify with Netlify Functions, Supabase, Resend and n8n. Hub plus three scored assessments (cost, DevOps-as-a-service, cloud migration) driven by a question bank and a scoring engine, a webinar system with a timed reminder job, an enrol flow with a Stripe webhook, an AI-Native Cloud programme page. |
| `cba-cloud-optic` (Cloudoptics) | FastAPI modular monolith, React/Vite web app, Astro public site, Postgres with enforced row-level security, WorkOS sign-in, DigitalOcean App Platform. Read-only cost optimisation across AWS, Google Cloud, Azure and DigitalOcean, with every figure in USD and local currency (NGN, KES, ZAR). 20+ architecture decision records and a CI that runs Gitleaks, Semgrep and Trivy. |
| Live sites | All three return 200 and match the repos. |
| Portfolio | All copy lives in `src/content.ts`. The Work section is a pinned scroll deck of exactly five cards, and its heading says "Five systems". Build is `tsc`, `vite`, prerender, then gen-headers (CSP hashes). Vercel is a noindexed standby, the Netlify site is the indexed primary. |
| `my-pic.jpg` | 960 by 1280, **black and white**, name "AKINRIMISI" baked into the left third, subject right of centre (face near x 62%, y 22%). Existing pipeline (`scripts/images.py`) builds 640/960/1280 webp plus the OG card from `akin.png`. |

Things that need a decision or a fix, found while reading:

- **Photo crop.** The hero mask is a morphing blob and the photo's baked-in name would show half-cut. I will crop out the left text band and centre on the face.
- **No 1280 variant.** The source is only 960 wide, so I will not upscale. Variants become 640 and 960, and the `srcset` and OG card change with them.
- **Colour.** Black and white sits on the Molten Amber palette without clashing, but it is cooler than the old warm photo. See decision D5.
- **"Five systems" is a locked claim.** Adding the platforms to the deck would make the heading false and push the stack to eight pinned cards.

## 3. Nigerian ecommerce: which automations to include

Method: web research (sources at the end), then my own ranking. Where a figure was not verifiable I say so. **No naira message rates from an official source were found**: Meta bills in USD and blog figures conflict, so the rate card must treat messaging as pass-through usage, not a fixed price.

What hurts Nigerian online sellers, from the sources:

- Pay-on-delivery is widespread and costly. Konga's COO called it a founding mistake.
- Fraud and trust: identity theft, chargebacks, riders who divert parcels.
- Last-mile cost and failure: traffic, poor addressing, rising delivery costs. DHL frames the pain as "where's my order".
- WhatsApp is where buyers talk, and Meta moved to per-message pricing. Service replies become chargeable from 1 Oct 2026, with a free monthly allowance (per vendor summaries, verify on Meta's page).
- Shopify Payments is not available in Nigeria, which adds a 2% Shopify commission on third-party gateways (one agency source, verify).

### Ranked automation list

Impact is money recovered or loss avoided. Effort is build plus risk of silent failure. Ratings are my judgement.

| # | Automation | What it does | Impact | Effort | Tier |
|---|---|---|---|---|---|
| 1 | **Payment webhook to order state** | Paystack/Flutterwave/Monnify webhook, signature check, mark paid, decrement stock, receipt. Reconciles transfer-first buyers with virtual accounts. | Very high | Low | Core |
| 2 | **WhatsApp order updates** | Confirmation, dispatched, out for delivery, delivered, from approved templates. Cuts "where is my order". | Very high | Low | Core |
| 3 | **Abandoned cart and unpaid-order recovery** | WhatsApp first, email second, stops the moment the order is paid. | High | Low | Core |
| 4 | **Delivery booking and tracking** | Rates at checkout, auto waybill, tracking webhooks to the customer. Via Terminal Africa, GIG or Kwik APIs. | High | Medium | Delivery pack |
| 5 | **Pay-on-delivery risk gate** | Score each cash order (new number, past failures, value, area). Risky ones need a deposit or a WhatsApp confirm before dispatch. | High | Medium | Delivery pack |
| 6 | **Failed-delivery rescue** | Failed attempt triggers a message and call task, reschedules, flags repeat offenders. | High | Medium | Delivery pack |
| 7 | **Address and phone capture** | Landmark field, phone verified by WhatsApp ping, bad addresses caught before dispatch. | Medium | Low | Delivery pack |
| 8 | **AI WhatsApp shopping assistant** | Answers price, stock and delivery questions from the live catalogue, checks order status, hands to a human when unsure. | High | Medium | Assistant pack |
| 9 | **Chat-to-order capture** | Turns Instagram and WhatsApp DM orders into real store orders. Social commerce is the main channel for small sellers. | High | Medium | Assistant pack |
| 10 | **Owner daily digest** | One WhatsApp message each morning: sales, unpaid, stuck, low stock, settlement matched. Failures alert loudly. | Medium | Low | Core |
| 11 | **Inventory sync and low-stock reorder** | One stock count across site, WhatsApp catalogue and social, reorder draft to supplier. | Medium | Medium | Growth pack |
| 12 | **Review, referral and win-back** | Post-delivery review ask, repeat-purchase timing, back-in-stock waitlist. | Medium | Low | Growth pack |
| 13 | **Returns and refunds workflow** | Request, approval, courier pickup, refund via gateway. | Medium | Medium | Growth pack |
| 14 | **Accounting export and settlement reconciliation** | Gateway settlements matched to orders, export to Zoho or QuickBooks. | Medium | Medium | Growth pack |
| 15 | **Voice call to confirm delivery** | Calls customers to confirm. Parked: no independent evidence that Retell or Vapi recognise Pidgin or Yoruba, and +234 number availability is unconfirmed. Needs a real-recording test first. | Unknown | High | Audience B only |

Cross-cutting, included in every package, not sold as a line item:

- **NDPA 2023 consent log and opt-out** for every marketing message. (Registration thresholds and WhatsApp-specific rules not confirmed. A Nigerian data lawyer should check the wording before it goes in contracts.)
- **One price config**, so a naira price change reaches storefront, checkout and message templates together. This is already how Operscale works.
- **Failure alerts on every workflow**, matching the Instrument step on the site.
- **Mobile-first, light pages** for low bandwidth.

Proposed packaging (modules, not one blob): **Store** (base), **Core automation** (items 1, 2, 3, 10), **Delivery pack** (4 to 7), **Assistant pack** (8, 9), **Growth pack** (11 to 14).

## 4. Rate card content model

One data file, `src/rates.ts`, is the single source for prices, modules and the connection diagram.

```
Module   { id, name, group, audience, price | usageNote, connects: [moduleId...], needs: [moduleId...] }
Package  { id, audience, name, setup, monthly, includes: [moduleId...], bestFor }
```

**Audience A, Ecommerce.** Tiers: Launch (storefront, payments, WhatsApp order updates), Growth (adds Core automation and Delivery pack), Scale (adds Assistant and Growth packs, multi-channel). Modules can be added to any tier.

**Audience B, Full business automation.** Tiers by scope: Pilot (one workflow live in 3 weeks), Core system, Full automation. Modules: AI voice agent (inbound and outbound calls), WhatsApp agent, website chat and voice agent, lead capture and follow-up sequences, CRM sync, booking, reporting.

**Pricing columns:** one-off setup, optional monthly care, and **usage billed at cost** (WhatsApp, call minutes, SMS) on the client's own accounts. This avoids quoting messaging prices I could not verify.

**Strawman figures, for you to overwrite (my proposal, not research):** market evidence says a Nigerian ecommerce site runs about ₦450k to ₦1.5M, and a custom platform with integrations ₦4M to ₦10M. A builder who sells automation, not templates, should sit at or above the middle of that band.

| | Setup | Monthly care |
|---|---|---|
| A: Launch | from ₦1.2M | from ₦75k |
| A: Growth | from ₦2.5M | from ₦150k |
| A: Scale | from ₦5M | from ₦250k |
| B: Pilot | from ₦1.5M | none |
| B: Core system | from ₦4M | from ₦250k |
| B: Full automation | from ₦6.5M (revised in the design mock, was ₦8M) | from ₦600k |

Prices in the mock are additive: base plus packs. Ecommerce base ₦1.2M + Core ₦0.5M + Delivery ₦0.8M + Assistant ₦1.5M + Growth ₦1.0M. Automation base ₦1.5M + Voice ₦1.5M + Follow-up ₦1.0M + CRM and reporting ₦1.5M + Website ₦1.0M.

Display rule: **"from" prices plus what moves the price**, and every package ends in "email me this build", not a checkout. This keeps the locked decision that the CTA is email and LinkedIn only.

## 5. Display design: the connection configurator

Principle: the diagram is not decoration. It is drawn from the same data as the prices, so what lights up is exactly what you pay for.

```
 RATES                                   [ Ecommerce ]  [ Full automation ]
 ┌───────────────────────────────────────────────────────────────────────┐
 │  Pick a tier:  ( Launch ) ( GROWTH ) ( Scale )        From ₦2.5M setup │
 │                                                      + ₦150k / month   │
 │                                                                         │
 │   [Storefront]───►[Paystack]───►[Order state]───►[WhatsApp updates]    │
 │        │               │              │                  │             │
 │        │               ▼              ▼                  ▼             │
 │        │        [Settlement]   [Delivery booking]──►[Tracking]         │
 │        ▼                              │                                │
 │   [Abandoned cart]                    ▼                                │
 │        ·  ·  ·  ·  ·  ·        [Failed-delivery rescue]                │
 │   [AI assistant]   [Owner digest]   [Inventory sync]   (dimmed = off)  │
 └───────────────────────────────────────────────────────────────────────┘
  Add-ons: [+ Delivery pack ₦…] [+ Assistant pack ₦…]   Running total ₦…
  Hover a node: what it connects to, what it needs, what it costs.
  [ Email me this build ]  (subject and body prefilled with the selection)
```

- Wires between nodes animate only for included modules. Excluded nodes are dimmed, not hidden, so the buyer sees what the next tier unlocks.
- Selecting an add-on lights its nodes and wires and updates the total. A module whose `needs` is missing shows a "needs X" prompt.
- Below the diagram, a connected comparison table lists modules by group with a row per package.
- **Mobile:** the diagram becomes a vertical chain with connector lines. No horizontal scroll.
- **Accessibility:** the text module list and an `aria-live` total carry all the information. The SVG is a visual aid, not the only carrier. Reduced-motion turns wire animation off.
- **Fits existing code:** reuses the `WorkflowCanvas` and `FlowStrip` patterns, framer-motion, the existing tokens. No new dependency, no external requests, so the CSP stays as is.

## 6. Projects section design

**Recommendation:** keep "Automation work" as the five-card pinned deck, and add a new section directly after it: **"Platforms I designed and shipped"**. Three wider cards, each with a live link, a self-hosted screenshot of the public page, the stack, and 3 to 4 plain facts. The "Five systems" heading stays true, the deck does not grow to eight pinned cards, and the products (with live URLs) read differently from the automations.

Card content, drawn only from the repos and live pages. Per the Cloudboosta rule against stale literals, I will avoid hardcoded counts that drift (courses, labs, tests) unless they are dated.

- **Cloudboosta LMS** (`learn.cloudboosta.com`): invite-only learning platform; lab player with per-step console clips and saved progress; cohort-gated unlocking; admin view of who is stuck. One London droplet, Docker Compose, Postgres.
- **Cloudboosta website** (`www.cloudboosta.com`): company site with scored assessments that capture and qualify leads, webinar registration with timed reminders, programme enrolment with payments.
- **Cloudoptics** (`cloudoptics.cloudboosta.com`): read-only multi-cloud cost optimisation in USD and naira, with risk scores and rollback steps, tenant isolation enforced in CI.

Screenshots: Playwright against the public pages only (the LMS shows its sign-in page, nothing signed-in), converted to webp and self-hosted. I will not capture anything behind a login.

Also: add a "Rates" nav item, and a section order of Work, Platforms, Rates, Cloud, Process, Experience, Contact.

## 7. Approaches considered

| Approach | Trade-off | Verdict |
|---|---|---|
| A. Fold the three platforms into the existing deck (eight cards) | One consistent section, but the heading becomes wrong, the pinned stack gets long on mobile, products and automations blur | Rejected |
| **B. Separate "Platforms" section, deck stays five** | Honest headings, shorter pin, room for live links and screenshots | **Recommended** |
| C. Rate card as a static table | Cheap, but does not show connections, which you asked for | Rejected |
| **D. Data-driven configurator (this plan)** | More work, one source of truth, diagram and price cannot disagree | **Recommended** |
| E. Rate card as a separate page | Cleaner scope, but breaks the single-page flow and the prerender and CSP setup | Rejected |

## 8. Implementation plan

Each step has a check I can run, because screenshots hid four real defects on this site before (see memory).

1. **Design mock (spike, throwaway).** One HTML page of the configurator with Launch/Growth/Scale on real node data. You react to it before I touch the app. Exit: your approval of the look.
2. **Photo.** Crop to the face, build 640 and 960 webp plus a jpg fallback, rebuild the OG card, update `profile.photo` and the `srcset`. Keep `akin.png` as the old source. Check: face not clipped at every blob morph frame, name band fully cropped, mobile audit at 320 to 768.
3. **Platforms section.** Add `platforms` to `content.ts`, a `Platforms` component, screenshots, nav entry. Check: external links open with `rel="noopener noreferrer"`, no CSP violations, one `h1`.
4. **Rate data.** Write `src/rates.ts` and a test that every `connects` and `needs` id exists, every package includes only real modules and totals compute. Check: the test, plus a type error on a bad id.
5. **Rate card UI.** Tabs, tier picker, SVG diagram, add-on toggles, running total, connected table, mobile chain, email CTA. Check: keyboard path, `aria-live` total, reduced-motion, 320 px no horizontal scroll, contrast in both themes.
6. **Build and gates.** `npm run build`, `npm run scan` (secrets), `verify:headers`, `scripts/csp-test.mjs`, `npm run audit`, plus `stack.mjs` and `spread.mjs` to prove the existing scroll effects survived.
7. **Deploy to Vercel** with the CLI from `dist` (the documented path), then `scripts/served.mjs` against the live URL to prove real markup shipped, not an empty root.
8. **Commit** only when you ask. The repo is public and a pre-commit hook scans for credentials.

Risks: a new section can break the pinned deck's scroll maths (covered by `stack.mjs`); the diagram can pass visual checks while failing on mobile (measured, not eyeballed); screenshots of live sites go stale (dated captions).

## 9. Decisions I need from you

- **D1. Deploy target.** You named the Vercel URL, which is the noindexed standby. The indexed primary is `akinwunmi-akinrimisi.netlify.app`. Recommend: Vercel first for your review, Netlify after you approve. Which?
- **D2. Prices.** Send your real figures, or approve the strawman in section 4 and edit later in `src/rates.ts`.
- **D3. Price display.** "From" prices (recommended), exact prices, or "book a call" only.
- **D4. Platforms layout.** Separate section (recommended) or fold into the deck.
- **D5. Photo tone.** Keep black and white as supplied (recommended: it is your photo), or tint it warm to match the amber palette.
- **D6. Audience B naming.** Is "Full automation" the right label, and are voice, WhatsApp, website agent and lead follow-up the four modules you want shown, or are there others?

## Sources

- [Pay-on-delivery hurting Nigeria's ecommerce growth (Nairametrics, 2025)](https://nairametrics.com/2025/06/10/pay-on-delivery-hurting-nigerias-e-commerce-growth-stakeholders-warn/)
- [Rising fraud threatens ecommerce growth in Nigeria (Nairametrics, 2023)](https://nairametrics.com/2023/05/15/rising-fraud-threatens-e-commerce-growth-in-nigeria-experts/)
- [Ending the "where's my order" drama (DHL)](https://www.dhl.com/discover/en-ng/e-commerce-advice/e-commerce-sector-guides/ending-the--where-s-my-order---drama-in-nigerian-e-commerce)
- [Rising delivery costs undermine Nigeria's ecommerce boom (Guardian)](https://guardian.ng/?p=2905877)
- [Nigeria ecommerce market (Mordor Intelligence)](https://www.mordorintelligence.com/industry-reports/nigeria-ecommerce-market/?utm_id=25_sept)
- [WhatsApp Business Platform pricing (Meta)](https://developers.facebook.com/docs/whatsapp/pricing) and [Daily Trust on the October 2026 change](https://dailytrust.com/?p=1946166)
- [Terminal Africa on Shopify](https://apps.shopify.com/terminal-africa) and [GIG Logistics on Shopify](https://apps.shopify.com/gig-logistics-delivery)
- [Ecommerce website cost in Nigeria 2026 (ConnectNigeria)](https://articles.connectnigeria.com/ecommerce-website-cost-nigeria-2026/)
- [Vapi vs Retell pricing comparison (Retell, a competitor)](https://www.retellai.com/blog/vapi-ai-review) and [Intron on Nigerian languages](https://techcabal.com/?p=182961)
- [Nigeria Data Protection Act 2023 (KPMG)](https://kpmg.com/ng/en/home/insights/2023/09/the-nigeria-data-protection-act--2023.html) and [GAID 2025 (NDPC)](https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf)
