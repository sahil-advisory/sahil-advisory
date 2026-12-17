# Sahil Advisory tax platform: project state

Single source of truth for what exists, what is next, and what the owner must decide.
Blueprint: `TAX-PLATFORM-BLUEPRINT.md` at the repo root.

## Phase 0 status (7 September 2026)

Verified: `pnpm build` produces 118 static pages, `pnpm lint` and `tsc --noEmit`
are clean, the sitemap lists 110 URLs, every page type serves exactly one
FAQPage with a self-referencing canonical, no page scrolls horizontally at
390px, the lead API validates and rate-limits, and the tax engine passes 12
known-value checks (including 87A marginal relief just above ₹12 lakh).

Built and type-checked:

| Area | Where | Notes |
|---|---|---|
| Design tokens | `app/globals.css` | Navy + emerald, Geist Sans, Geist Mono for money |
| Site identity | `app/lib/site.ts` | Brand, phone, email, address, GSTIN (env), FY constants |
| SEO helpers | `app/lib/seo.ts`, `app/components/{JsonLd,FaqJsonLd}.tsx` | `buildMetadata()` sets canonical/OG/robots. Root layout has NO canonical. FAQ JSON-LD is client-rendered (duplicate-FAQPage bug) |
| Tax rules | `app/lib/tax/rules/fy2025-26.ts`, `app/lib/tax/compute.ts` | One file per FY. Never hardcode rates in components |
| Services registry | `app/lib/services.ts` | 6 categories, 45 SKUs, consultations. Prices are launch proposals |
| Due dates | `app/lib/due-dates.ts` | 11 deadlines with recurrence rules, `lastVerified` stamps |
| Calculators | `app/lib/calculators.ts`, `app/components/calculators/*` | 8 live, 8 marked phase 1 (shown as coming soon, not in sitemap) |
| Guides | `app/lib/guides/*` | Typed content blocks, 14 guides across 8 clusters incl. the FY 2025-26 slabs pillar, `plannedCount` gap tracking |
| Reference pages | `app/lib/reference/*`, `app/sections`, `app/forms` | One page per Income-tax section and per form: snippet summary, key-facts table, worked example, FAQs, Act 2025 mapping. Reverse-linked from guides, calculators and plans |
| Experts | `app/lib/experts.ts` | 1 published (CMA lead). CA partners hidden until confirmed |
| Routes | `app/**` | Home, services hub, 6 category pages, 45 SKU pages, pricing, consult, calculators, due-dates, guides, experts, about, contact, 7 legal/trust pages, 404 |
| Leads | `app/api/leads/route.ts`, `app/lib/db/*`, `app/lib/notify/*` | Rate-limited, honeypot. Writes to Supabase, alerts WhatsApp and email after the response. Degrades to logging when unconfigured |
| SEO plumbing | `app/sitemap.ts`, `app/robots.ts`, `app/api/indexnow/*`, `proxy.ts`, `vercel.json` | Honest lastmod, AI crawlers allowed, daily IndexNow cron, URL junk stripping |
| Analytics | `app/layout.tsx` | GA4 (`NEXT_PUBLIC_GA_ID`), Clarity (`NEXT_PUBLIC_CLARITY_ID`), Vercel Analytics |
| OG cards | `app/lib/og.tsx`, `app/**/opengraph-image.tsx` | One `ogCard()` design for all 117 pages. Geist TTFs vendored at `assets/fonts` (satori cannot use the woff2 from `next/font`). Add a route, add its `opengraph-image.tsx` |

Not built yet: cart/checkout, Razorpay, WhatsApp BSP templates, slot picker, Hindi mirrors, notice upload triage flow, the filing engine (`docs/FILING-ENGINE-DESIGN.md`).

## Conventions

- Every indexable route: `buildMetadata({ title ≤ 60, description 145–160, path })` + `<JsonLd>` graph + `<FaqJsonLd>` for FAQs.
- Every indexable route also needs its own `opengraph-image.tsx`. `buildMetadata()` sets an `openGraph` object, and that stops a parent segment's OG image from being inherited, so a route without its own file ships with no `og:image` at all.
- Content and catalogue live in typed TS registries under `app/lib`. Adding an entry auto-flows into routes, sitemap, hub pages, footer and IndexNow.
- Prices in rupees ex-GST; render with `formatINR` in `font-mono tabular`.
- Copy rules: "expert-assisted" or "qualified professional (CMA/CA)", never "CA-assisted". Audit work is by empanelled CAs. No Hinglish, no emoji, no em-dashes.
- Facts marked `verify` in `fy2025-26.ts` or guides came from secondary sources. Check against the primary source before relying on them.
- pnpm only. Read `node_modules/next/dist/docs` before using an unfamiliar Next API.

## Owner decisions still open

1. Domain: **done.** `sahiladvisory.in` is live on the business Vercel account (team `sahil-advisory`), registered at Hostinger, with `www` and the old `sahil-advisory.vercel.app` redirecting to it. `NEXT_PUBLIC_BASE_URL` is set in production.
2. Legal entity, GSTIN (`NEXT_PUBLIC_COMPANY_GSTIN`), CIN, registered address. Footer shows GSTIN only when set.
3. Sign off on prices in `app/lib/services.ts` and consultation fees. Strikethrough MRPs are valid until 31 March 2027 per the pricing page.
4. **CA partner details, now blocking.** The audit category is live and sells tax audit under 44AB and statutory audit, both of which say the report is "signed by an empanelled Chartered Accountant". No CA is named anywhere yet, which is honest but incomplete. Send name, membership number, firm, years and a photo, and I will add them to `app/lib/experts.ts` with `isPublished: true` so the audit pages, order pages and `reviewedBy` schema name a real signatory.
5. Expert photo and bio for the CMA lead. Currently initials avatar and a generic bio.
6. Testimonials in `app/lib/testimonials.ts` were carried over from the old site; confirm consent and add the Google Business Profile reviews URL to `SITE.social.googleBusiness`.
7. `SITE.returnsFiled` (640) and `yearsInPractice` (8) are placeholders; replace with real counts.
8. Trust page states AES-256, TLS 1.2+, daily backups, admin 2FA. Confirm these match infrastructure before launch.
9. Resend account and sending domain for lead emails; WhatsApp Business number.
10. Refund policy includes a 75% tier for "work started, no draft shared"; keep or remove.

## Launch checklist

- [ ] Set env vars on Vercel production (see `.env.example`), not just `.env.local`
- [ ] Google Search Console + Bing Webmaster verified; sitemap submitted
- [ ] `INDEXNOW_KEY` set and `/<key>.txt` returns the key
- [ ] Google Business Profile category "Tax preparation service"; reviews link in `SITE.social`
- [ ] Rich Results Test on one page of each type (service, calculator, guide, due-date, expert)
- [ ] Lighthouse ≥ 90 mobile on a service, a guide and a calculator page
- [ ] GA4 `lead_submitted` event visible; exclude `accounts.google.com` referral
- [ ] Verify every `[verify]` fact in `fy2025-26.ts` and the Act 2025 guide

## Audit category (added 7 September 2026)

`/services/audit` with five SKUs. Signing rights are stated explicitly and
must stay that way:

| Service | Signed by | Why |
|---|---|---|
| Tax audit under 44AB | Empanelled Chartered Accountant | Section 44AB reserves the report for a CA |
| Statutory audit | Empanelled Chartered Accountant | Companies Act reserves it for a CA |
| Cost audit under s.148 | Our CMA | Section 148 reserves cost audit for a Cost Accountant |
| Internal audit | CMA-led | Section 138 permits a CA, a CMA or another professional |
| Stock audit and bank certification | CMA-led | No statutory reservation |

Never move a service between those rows without checking the statute. The
cost audit line is a genuine differentiator: it is work a CA cannot sign.

## Accounting and loans categories (added 16 November 2026)

`/services/accounting` (bookkeeping, cleanup, payroll, virtual CFO, global
accounting for US/UK/AU/CA) and `/services/loans` (working capital, term loan,
BG and LC limits, Mudra and CGTMSE, renewal and takeover). The existing
`cma-project-report` stays under registrations so its indexed URL is unchanged.

Rules for loan copy: we are advisers, not a lender; never imply guaranteed
sanction, a rate, or lender tie-ups we do not have. Scheme figures (Mudra
tiers, CGTMSE ₹10 crore from 1 April 2025, 20% turnover method up to ₹5
crore) were checked on 16 November 2026; recheck after each Budget.

Owner to confirm: all ten prices (launch proposals), the one-month pilot and
NDA-before-access promises on global accounting, and the 150-transaction band.

## Content refresh (16 November 2026)

Every dated fact was re-checked against Finance Act 2026, the enacted
Income-tax Act 2025, CBDT/CBIC notices and agreed secondary sources. The
facts and their status live in `docs/VERIFIED-FACTS-2026-11.md`; content may
state only what is listed there. Key changes: ITR-3/4 non-audit due 31 August
(law change), audit cases extended to 21 November 2026, revised returns to
31 March 2027 with the 234-I fee, new TDS forms (138/140/144/130/141) from
1 April 2026, GST 2.0 rates (5/18/40), STT increase on F&O, slabs unchanged
for tax year 2026-27.

`app/lib/act2025.ts` rows carry `checked: 'act'` when the number was read in
the enacted Act; those render as verified. Form numbers stay `reported`.

Monthly due-date pages (GSTR-1, GSTR-3B, TDS deposit, 26QB) generate a
month-by-month table and a "due date for <month>" FAQ. One-off extensions
go in the deadline's `extensions` map keyed by tax period ('YYYY-MM').

Next refresh triggers: GSTR-9 extension (watch late December), Budget
1 February 2027, any CBDT circular. Re-date a page only when its facts change.

## Backend

Design and build order: `docs/BACKEND.md`. Shape and running cost:
`docs/ARCHITECTURE.md`. Setup, step by step: `docs/SETUP-BACKEND.md`.

**Live in production (13 September 2026):** Supabase (Mumbai), Brevo email from
`leads@sahiladvisory.in` to both owner inboxes, passwordless sign-in with two
admins, the admin inbox. **Still dormant:** WhatsApp alerts and analytics keys.

**What each piece needs:**

| Piece | Where | Switched on by |
|---|---|---|
| Leads to Postgres, alert log | `app/api/leads/route.ts`, `app/lib/db/*` | `DATABASE_URL`, `DIRECT_URL` |
| Email + WhatsApp alerts | `app/lib/notify/*` | `RESEND_API_KEY`, `WHATSAPP_PROVIDER` |
| Passwordless sign-in, roles | `auth.ts`, `app/login`, `app/lib/auth-guard.ts` | `AUTH_SECRET`, `ADMIN_EMAILS` |
| Admin inbox | `app/admin/*`, `app/lib/leads/*` | Sign-in plus database |
| Analytics events | `app/lib/analytics`, `instrumentation-client.ts`, `TrackedLink`, `PageEvent` | `NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_CLARITY_ID` |

Not started: orders, payments.

## Client portal (14 September 2026)

Design: `docs/DOCUMENT-PORTAL-DESIGN.md`. Built, Phase A:

| Piece | Where |
|---|---|
| Tables: engagements, requirements, files, deliverables, engagement_events, access_log | `app/lib/db/schema.ts`, `drizzle/0002_engagements.sql` |
| Checklists with intake questions (ITR plans, GST monthly; keyword fallback for the rest) | `app/lib/checklists.ts` |
| Private storage, signed upload and download URLs | `app/lib/storage.ts` (bucket `client-files`) |
| Core flow: create from lead, verify, reject, waive, add, consent, upload, draft approval, status, reminders | `app/lib/engagements/core.ts` |
| Server actions and route handlers | `app/lib/engagements/actions.ts`, `app/api/portal/*` |
| Admin: list, create, review | `app/admin/engagements/*` |
| Client: dashboard, checklist, uploads, approval | `app/dashboard/*` |
| Reminder cron, 04:30 UTC daily | `app/api/cron/engagements`, `vercel.json` |
| Portal emails | `app/lib/notify/portal-email.ts`, sent through `sendPortalEmail` and logged in `notifications.engagement_id` |

Sign-in: admins from `ADMIN_EMAILS`; anyone else only if a `users` row exists
(created when an engagement is opened for them). Experts see assigned
engagements only. Needs `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (set on
Vercel). **Migration 0002 must be applied with `DIRECT_URL` before first use.**

Test the whole flow without any keys: `pnpm test:flow` (in-process Postgres).

Next: Phase B (message thread, SLA flags, board), Phase C (WhatsApp inbound,
phone OTP, consent-based fetch), then the filing engine.

## Verification commands

```bash
pnpm exec tsc --noEmit -p tsconfig.json   # types
pnpm lint                                  # eslint
pnpm build                                 # 241 pages
pnpm test:flow                             # engagement flow on pglite
```

Tax math was checked against known values (₹12.75L salary is nil under the new
regime; ₹13L pays exactly ₹26,000 through marginal relief; HRA takes the least
of the three statutory limits). Re-run those checks after any edit to
`app/lib/tax/`.

## Industrial area pages (17 Dec 2026)

`/locations` hub plus Baddi, Nalagarh, Parwanoo, Kala Amb (HP, GST 02), Derabassi/Lalru, Zirakpur (Punjab, 03) and Barwala (Haryana, 06). Entries carry `group`, `h1`, `nearby` and `callbackValues`. Facts used: HP professional tax repealed w.e.f. 1 Nov 2005; pharma is a regulated (Table A) cost-audit sector, records from ₹35 cr, audit at ₹50 cr overall and ₹25 cr product, micro/small exempt; ITC-04 half-yearly above ₹5 cr AATO (N/N 35/2021-CT). Drug licence plan is not listed on HP pages (plan covers Chandigarh, Punjab, Haryana only).

Owner to confirm: the pages say audit and stock verification visits to the unit are planned with the engagement. Wave 2 added 17 Dec: Kharar, Pinjore-Kalka, Rajpura, Paonta Sahib, Ambala. New facts: PG/hostel accommodation exempt up to ₹20,000 per person a month for 90+ days (N/N 04/2024-CTR, from 15 Jul 2024); hotel rooms up to ₹7,500 at 5% without ITC from 22 Sep 2025; inverted duty refund s.54(3) for pharma after the 5% rate.
