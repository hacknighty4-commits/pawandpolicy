# Paw & Policy — Car & Pet Insurance Guides for US Beginners

A clean, fast, AdSense-friendly website that helps US beginners understand
how much car insurance and pet insurance cost, and which option is most
worth it for their budget. We are an educational guide — not an insurance
company, agent, or broker.

## Stack

- **Framework:** Next.js (App Router) + TypeScript + Tailwind CSS
- **Hosting:** Vercel (Free Hobby Tier), deployed from GitHub
- **Content:** MDX files in `content/` (static generation, no CMS)
- **Database:** Supabase (Free Tier) — only for calculator reference data,
  newsletter signups, and contact form submissions

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Environment variables

Copy `.env.example` to `.env.local` for local development. Never commit
real keys or secrets.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public site URL, e.g. `https://pawandpolicy.com`. Until the domain is set, the site falls back to a placeholder URL. |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL (only when Supabase is connected). |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key (only when Supabase is connected). |

## Project structure

```text
app/
├── page.tsx                    # Home
├── about/ contact/ privacy-policy/ disclaimer/ terms/
├── auto/page.tsx               # Auto hub (lists all Auto articles)
├── auto/[slug]/page.tsx        # Auto article template (MDX)
├── pet/page.tsx                # Pet hub
├── pet/[slug]/page.tsx         # Pet article template (MDX)
├── tools/page.tsx              # Tools hub (2 calculators live, 1 coming soon)
├── tools/car-insurance-cost-estimator/page.tsx
├── tools/pet-vet-bill-calculator/page.tsx
├── sitemap.ts                  # sitemap.xml, generated automatically
└── robots.ts                   # robots.txt, generated automatically
content/
├── auto/*.mdx                  # Auto articles (18 planned)
└── pet/*.mdx                   # Pet articles (9 planned)
components/
├── AdPlaceholder.tsx           # Ad slots (header, in-article, sidebar) — NO real AdSense code yet
├── ArticleLayout.tsx           # Article page layout (breadcrumb, ads, FAQ, disclaimer, author)
├── AuthorBox.tsx               # Named author + last-reviewed date (E-E-A-T)
├── CalculatorEmbed.tsx         # Wrapper for calculator tools
├── CarInsuranceEstimator.tsx  # Car insurance calculator (client component)
├── PetVetBillCalculator.tsx   # Pet vet bill calculator (client component)
├── NewsletterForm.tsx          # Footer newsletter signup (Supabase)
├── FaqSchema.tsx               # FAQ JSON-LD
├── Header.tsx / Footer.tsx
lib/
├── articles.ts                 # Reads MDX frontmatter (title, description, dates, author, FAQ)
├── rates.ts                    # Calculator rate data: Supabase first, static fallback
├── site.ts                     # Site URL (from env) and site name
└── supabase.ts                 # Supabase client (env only, null when unconfigured)
```

## Supabase tables

Project `isurance-us` (`us-east-1`, Postgres 17). The site only uses the
public anon key; row-level security allows public SELECT on the rate
tables and public INSERT on the form tables.

| Table | Columns | Used by |
|---|---|---|
| `state_auto_rates` | `state_code`, `state_name`, `age`, `coverage` (`full` / `liability`), `monthly_low`, `monthly_high`, `source` | Car Insurance Cost Estimator |
| `pet_rates` | `pet_type` (`dog` / `cat`), `breed` (nullable), `plan` (`accident-only` / `accident-illness`), `monthly_low`, `monthly_high`, `source` | Pet Vet Bill Calculator |
| `contact_submissions` | `name`, `email`, `message` | Contact form |
| `newsletter_subscribers` | `email` (unique) | Footer newsletter form |

Notes:

- If Supabase env vars are missing or a rates query fails, both
  calculators fall back to the static reference ranges in `lib/rates.ts`
  (the same values currently stored in Supabase) and still show the
  source and the estimate disclaimer.
- The contact form has a Topic dropdown but the table has no `topic`
  column, so the topic is stored as the first line of `message`.
- A newsletter signup for an email that is already subscribed is
  reported as "already on the list", not as an error.
- The calculators have no data for most state/age combinations. In that
  case they show the national average (19-year-old reference data) and
  say so honestly, plus a note that prices vary by age.
- Vet cost figures shown as "not covered" come from the AVMA
  (2024–2026): routine care $200–$400/year (dog), $150–$300/year (cat);
  average total vet spending $598/year (dog), $529/year (cat); emergency
  visits $800–$1,500, emergency surgery $3,000–$8,000+.

## Adding an article

Create a file `content/auto/<slug>.mdx` or `content/pet/<slug>.mdx` with
frontmatter:

```mdx
---
title: "How Much Is Car Insurance for a 19-Year-Old in Texas?"
description: "Full coverage averages $312–$342 a month for a 19-year-old in Texas. Here's the breakdown."
date: 2026-12-10
lastReviewed: 2026-12-10
author: "Your Full Name"
faq:
  - question: "What is the cheapest car insurance in Texas for a 19-year-old?"
    answer: "GEICO's minimum coverage starts around $151 a month, but your price depends on your profile."
---

Your article body in Markdown (min. 1,200 words, US English, answer in
the first paragraph, comparison table, FAQ section, disclaimer is added
automatically by the template).
```

Rules for every article:

- A real named author in frontmatter — never "Admin".
- Prices are ranges from public sources (NAIC, III, NAPHIA), never a
  quote. Cite the source and the review date.
- One main keyword per article; no keyword cannibalization.
- Auto and pet insurance only — no life, health, home, crypto, investing,
  tax, news, or gossip.

## Ads

Ad slots are placeholders (`components/AdPlaceholder.tsx`). They reserve
layout space and contain no AdSense code. Real AdSense code is added only
after the site is approved.

## Deploy

Push to GitHub; Vercel deploys automatically. Set `NEXT_PUBLIC_SITE_URL`
in the Vercel dashboard to the real domain once it is bought and connected.
