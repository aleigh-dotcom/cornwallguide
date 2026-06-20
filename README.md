# Cornwall Guide

A hyperlocal real estate + relocation guide for Cornwall, NY, built with Next.js 14 (App Router), TypeScript, and Tailwind CSS. Powered by **Colin Seitz**, Licensed Associate Real Estate Broker, RE/MAX Benchmark Realty Group.

This is NOT a brokerage website — it's a local lifestyle/relocation resource (think NYT Travel meets a neighborhood guide), with real estate woven in naturally and Colin positioned as the trusted local expert.

## What's built

- **Multi-town architecture**: `/town/[town]/...` routes work for any town. Cornwall is fully populated; nine more Hudson Valley towns (New Windsor, Monroe, Warwick, Washingtonville, Montgomery, Goshen, Chester, Beacon, Fishkill) exist as "coming soon" entries in `lib/data/towns.ts` — add their data files and flip `live: true` to bring them online with zero new routing code.
- **Neighborhood guides** — 6 Cornwall neighborhoods, each with price range, pros/cons, walkability, commute, amenities, school zone, and trends.
- **Schools section** — 5 schools with programs, sports, commute notes, and parent considerations.
- **Business directory** — 10 categories, sample listings per category, detail pages with map query, hours, and review summary.
- **Relocation hub** — 9 pages (Moving to Cornwall, Living in Cornwall, Pros/Cons, three town comparisons, Best Neighborhoods, Cost of Living, Commuting to NYC).
- **Events calendar** — filterable by category, family-friendly, and free.
- **Real estate section** — market snapshot + 5 category pages (Homes for Sale, Luxury, Waterfront, New Construction, Open Houses), seeded with Colin's real listings (105 Jessica Court, 117 Lake Shore Drive West) as launch placeholder content.
- **Interactive commute guide** — driving/train times to Manhattan, West Point, Stewart Airport, Beacon, White Plains.
- **Local AI assistant** — chat UI (`/town/cornwall/assistant`) backed by a serverless API route (`app/api/assistant/route.ts`) that calls the Anthropic API, grounded in the site's own content (it's told to search site data first).
- **SEO infrastructure** — dynamic metadata on every page, JSON-LD schema (RealEstateAgent, Place, LocalBusiness, School, Event, FAQ helper) in `lib/seo/schema.tsx`, auto-generated `sitemap.xml` and `robots.txt`.

## Running locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## The AI assistant

The assistant needs an Anthropic API key at runtime (server-side only — never exposed to the browser):

```bash
cp .env.example .env.local
# edit .env.local and add your ANTHROPIC_API_KEY
```

Without a key set, the assistant page still loads and shows a clear message instead of failing silently.

## Deploying

This is a standard Next.js app — it deploys cleanly to **Netlify** (via the Next.js Runtime) or Vercel.

On Netlify:
1. Push this repo to GitHub and connect it in Netlify (matches the existing GitHub-connected workflow used for Colin's other tools).
2. Set the `ANTHROPIC_API_KEY` environment variable in Netlify's site settings so the assistant works.
3. Deploy — the build command is `npm run build`.

## Adding photography

No real photos are wired in yet (image paths in the data files like `/images/neighborhoods/quaker-mill.jpg` are placeholders). Recommended next step: drop optimized photos into `public/images/...` matching those paths, or swap to Cloudinary-hosted URLs (already used elsewhere in Colin's marketing stack) and update `next.config.js` `remotePatterns` accordingly.

## Adding a new town

1. In `lib/data/towns.ts`, set `live: true` and fill in `marketSnapshot` + `intro` for the town.
2. Add entries to `lib/data/neighborhoods.ts`, `schools.ts`, `businesses.ts`, `relocation.ts`, `events.ts`, and `listings.ts` with that town's `townSlug`.
3. Every route — neighborhoods, schools, directory, relocation, events, real estate, commute, assistant — picks the new town up automatically. No new page code needed.

## Project structure

```
app/
  page.tsx                     → site homepage (Cornwall-flagship)
  town/[town]/page.tsx         → town hub (works for any town)
  town/[town]/neighborhoods/   → listing + [slug] detail
  town/[town]/schools/         → listing + [slug] detail
  town/[town]/businesses/      → directory + [category] + [category]/[slug]
  town/[town]/relocation/      → hub index + [slug] detail
  town/[town]/events/          → filterable calendar
  town/[town]/real-estate/     → [slug] category pages (homes-for-sale, luxury, etc.)
  town/[town]/commute/         → interactive commute guide
  town/[town]/assistant/       → AI assistant chat UI
  api/assistant/route.ts       → serverless proxy to the Anthropic API
  sitemap.ts / robots.ts       → auto-generated SEO files
lib/
  data/                        → all content — towns, neighborhoods, schools, businesses, events, relocation, listings, commute
  seo/schema.tsx                → JSON-LD generators
components/                     → Header, Footer, LeadForm, cards, client widgets
```

## Design

Navy / cream / gold editorial palette (Fraunces display serif + Inter body + IBM Plex Mono for data/labels), styled as a field-guide: numbered index cards, hairline gold rules, and a stat-strip treatment for market data — built to feel like a travel-section guide rather than a brokerage site.
