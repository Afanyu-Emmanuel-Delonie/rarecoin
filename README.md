# Rarecoin

Marketing + community site for **Rarecoin (RARE)** — a fixed-supply, fair-launch SPL token on Solana, launched publicly through [Proof](https://proof.fun)'s bonding curve with no presale and no team allocation. Built with Next.js App Router, Tailwind CSS, GSAP, and Firebase; deployed on Vercel.

Live: https://rarecoin-nine.vercel.app

> **Note for contributors (human or AI):** this repo runs a customized fork of Next.js. Read [`AGENTS.md`](./AGENTS.md) before touching framework-level code (routing, Server Actions, config) — APIs and conventions may differ from a stock Next.js install.

## Screenshots

| | |
|---|---|
| **Home** | **About** |
| ![Home](docs/screenshots/home.jpg) | ![About](docs/screenshots/about.jpg) |
| **Tokenomics** | **Get RARE** |
| ![Tokenomics](docs/screenshots/tokenomics.jpg) | ![Get RARE](docs/screenshots/get-rare.jpg) |
| **Articles** | **FAQ** |
| ![Articles](docs/screenshots/articles.jpg) | ![FAQ](docs/screenshots/faq.jpg) |
| **Facts & Contract** | **Disclaimer & Risk Factors** |
| ![Facts](docs/screenshots/facts.jpg) | ![Legal](docs/screenshots/legal.jpg) |
| **Contact** | |
| ![Contact](docs/screenshots/contact.jpg) | |

## Tech stack

- **Framework:** Next.js 16 (App Router, Server Actions, Turbopack), React 19, TypeScript
- **Styling:** Tailwind CSS 4
- **Animation:** GSAP + ScrollTrigger
- **Data:** Firebase (Firestore for storage, Firebase Auth for the admin dashboard)
- **Analytics:** Vercel Analytics (page views) + Firebase Analytics (GA4 events)
- **Email:** Resend
- **Hosting:** Vercel

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in real values — see below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

## Environment variables

All secrets live in `.env.local` (gitignored — never commit real values). Set the same variables in Vercel's project settings for production.

| Variable | Where to get it | Notes |
|---|---|---|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase Console → Project Settings → General → Your apps | Public web config — safe to expose client-side |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | same | |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | same | |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | same | |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | same | |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | same | |
| `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID` | same | GA4 measurement ID, powers Firebase Analytics |
| `FIREBASE_PROJECT_ID` | Firebase Console → Project Settings → Service Accounts → Generate new private key | **Server-only.** One of the three fields from the downloaded JSON |
| `FIREBASE_CLIENT_EMAIL` | same JSON | **Server-only** |
| `FIREBASE_PRIVATE_KEY` | same JSON | **Server-only.** Keep the `\n` line breaks intact (quote the value) |
| `RESEND_API_KEY` | [resend.com](https://resend.com) → API Keys | **Server-only.** Sends contact-form notification emails |
| `RESEND_FROM_EMAIL` | — | Must be a verified sender/domain in Resend. Falls back to `onboarding@resend.dev` if unset |
| `ADMIN_EMAIL` | — | Where contact notification emails are sent |
| `ADMIN_CC` | — | Optional, comma-separated extra recipients |
| `NEXT_PUBLIC_SITE_URL` | — | Optional. Canonical origin used for metadata, sitemap, robots, and JSON-LD. Defaults to `https://rarecoin-nine.vercel.app`; set this once the `.io` custom domain is live |

## Project structure

```
src/
  app/
    page.tsx                 Homepage (hero, features, tokenomics, roadmap, community, utility — scroll-anchored sections)
    about/, tokenomics/,       Standalone routed pages
    articles/, faq/, facts/,
    get-rare/, legal/, contact/
    vault/                    Internal admin dashboard (see below)
    api/vault/                 Auth-gated JSON endpoints the dashboard reads from
    actions/                   Server Actions: contact form submission
    llms.txt/, llms-full.txt/   Plain-text facts for AI/LLM crawlers (GEO)
    sitemap.ts, robots.ts       SEO
    opengraph-image.tsx,        Dynamic OG/Twitter share image (next/og)
    twitter-image.tsx
  components/                  UI building blocks (nav, footer, hero, sections, breadcrumb schema)
  lib/
    firebase.ts                 Client-side Firebase SDK (auth, firestore, analytics)
    firebaseAdmin.ts             Server-only Firebase Admin SDK singleton
    vaultAuth.ts                 ID-token verification for /vault's API routes and Server Actions
    analytics.ts                 GA4 event/page-view helpers
    hash-nav.ts                  Scroll-to-section nav behavior
    collections.ts               Firestore collection name constants
    token-config.ts              Contract address, launch/graduation status, DEX/swap links
    site-config.ts                Canonical site origin (env-overridable)
    facts.ts                      Canonical description + facts used by /facts and llms.txt
    faq-data.ts                   Shared FAQ content for /faq and llms-full.txt
```

## Features

**Single-page navigation** — Utility, Tokenomics, Roadmap, and Community are sections on the homepage (`/#section`), not separate routes. `lib/hash-nav.ts` handles smooth-scrolling to them, including from other pages. About, Tokenomics, Articles, FAQ, Facts, Legal, and Contact remain standalone routes.

**Entity disambiguation** — Rarecoin (RARE) shares its name with an unrelated `$RARECOIN` token on Solana and with SuperRare's unrelated `RARE` governance token. The `/facts` page, `/faq`, and the footer all carry an explicit non-affiliation notice and the one official contract address, and `lib/facts.ts` centralizes the canonical description so it's worded identically everywhere.

**AI/LLM visibility (GEO)** — `/llms.txt` and `/llms-full.txt` expose the same facts and FAQ content as clean, structured markdown for AI crawlers (GPTBot, ClaudeBot, PerplexityBot, etc.), which `robots.ts` explicitly allows alongside standard search engine bots.

**Contact form** (`app/actions/sendNotification.ts`) — submissions write straight to Firestore (`contacts` collection) via the client SDK, gated by `firestore.rules` (write-only, field-validated, no public read), then best-effort email a notification via Resend to `ADMIN_EMAIL`.

**Vault admin dashboard** (`/vault`) — internal view of collected contact messages, plus a read-only view of waitlist signups collected before launch (no public form writes to it anymore). Supports CSV/Excel export and delete. Protected by Firebase Authentication (Google or email/password); `/api/vault/contacts` and `/api/vault/waitlist` verify the caller's Firebase ID token server-side before returning any data — being signed in is required, there's no separate admin role. Create your own login in Firebase Console → Authentication → Users (no public sign-up).

**Analytics** — Vercel Analytics tracks page views automatically. Firebase Analytics (GA4 property `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID`) tracks the same page views plus key interactions (contact submissions, nav/CTA clicks, social link clicks). See Firebase Console → Analytics → DebugView for real-time verification.

## Firebase setup

1. Enable **Firestore** (production mode) and deploy the rules in this repo:
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase deploy --only firestore:rules,firestore:indexes
   ```
2. Enable **Authentication** → Sign-in method → Google, and/or Email/Password.
3. Create your own admin login under Authentication → Users (used to sign in to `/vault`).
4. Generate a service account key (Project Settings → Service Accounts) and split its `project_id` / `client_email` / `private_key` fields into `FIREBASE_PROJECT_ID` / `FIREBASE_CLIENT_EMAIL` / `FIREBASE_PRIVATE_KEY`.

## SEO / GEO

- `sitemap.ts` / `robots.ts` cover every public route and explicitly allow AI crawlers (GPTBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended) alongside Bingbot.
- `layout.tsx` renders `Organization` and `WebSite` JSON-LD with `sameAs` links to official socials; each page adds `BreadcrumbList` JSON-LD via `components/breadcrumb-schema.tsx`.
- `opengraph-image.tsx` / `twitter-image.tsx` generate the 1200×630 share image dynamically — no static asset to go stale.
- `/llms.txt` and `/llms-full.txt` give AI answer engines a structured, canonical summary of the project to cite.
- `src/lib/facts.ts` and `src/lib/faq-data.ts` are the single sources of truth behind `/facts`, `/faq`, and both `llms*.txt` routes — update facts in one place.

## Deployment

Deploys to Vercel from this repo (`next.config.ts` sets security headers; `vercel.json`, if present, sets region/clean URLs). Set all the environment variables above in the Vercel project settings — `.env.local` is not deployed. The site currently serves from `rarecoin-nine.vercel.app`; once the custom `.io` domain is attached in Vercel, set `NEXT_PUBLIC_SITE_URL` there so canonical URLs, the sitemap, and JSON-LD switch over without a code change.
