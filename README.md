# 65Plus Health Assist — Medicare Lead Generation Platform

High-converting, scalable Medicare Advantage lead generation system built with Next.js 16, MongoDB, and smart lead routing.

## Features

- **4-step lead form** — ZIP → Age → Coverage → Contact with progress bar, validation, TCPA consent
- **Mobile-first UI** — Large fonts, high contrast, sticky call CTA
- **SEO state pages** — `/medicare-florida`, `/medicare-texas`, etc. with FAQ schema
- **Blog system** — 20 SEO articles across 3 categories
- **Lead API** — MongoDB storage, ZIP/state validation, GeoIP detection
- **Smart routing** — Routes to live buyers 9:30 AM–6 PM EST; queues off-hours leads
- **Integrations** — Ringba, buyer API, GTM, GA4, Meta Pixel hooks
- **A/B testing** — Headline and CTA variants via cookie
- **Admin dashboard** — `/admin` with lead stats and state distribution

## Quick Start

```bash
cd platform
cp .env.example .env.local
# Edit .env.local with your MongoDB URI, analytics IDs, API keys

npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB connection string |
| `ADMIN_API_KEY` | Key for `/admin` dashboard and `/api/admin/stats` |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container ID |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID |
| `NEXT_PUBLIC_META_PIXEL_ID` | Facebook/Meta Pixel ID |
| `NEXT_PUBLIC_PHONE_NUMBER` | Raw phone for tel: links |
| `BUYER_API_URL` | Live buyer API endpoint |
| `RINGBA_API_URL` | Ringba integration endpoint |

## API Endpoints

### `POST /api/leads`
Submit a lead. Validates ZIP, phone, TCPA consent. Stores in MongoDB and routes based on business hours.

### `GET /api/geo`
Returns GeoIP data and state detection from IP or ZIP param.

### `GET /api/admin/stats`
Returns lead analytics. Requires `x-api-key` header.

## Deployment

### Vercel (recommended)
```bash
npm run build
vercel deploy
```

Set environment variables in Vercel dashboard. Connect MongoDB Atlas for production database.

### AWS
Build Docker image or deploy to ECS/Lambda with MongoDB Atlas.

## Project Structure

```
platform/
├── src/
│   ├── app/              # Next.js App Router pages & API routes
│   ├── components/       # LeadForm, Header, CallButton, etc.
│   ├── data/             # State pages & blog content
│   ├── lib/              # MongoDB, routing, GeoIP, analytics
│   ├── models/           # Mongoose schemas
│   └── types/            # TypeScript interfaces
```

## Compliance

- TCPA consent checkbox required before submission
- Consent timestamp stored with each lead
- Disclaimer on all forms
- Privacy Policy and Terms of Use pages included

## Legacy Site

The original static HTML site files remain in the parent directory for reference. The new platform in `/platform` is the production system.
