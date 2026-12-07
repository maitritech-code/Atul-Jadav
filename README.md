# Atul-Jadav

Original Blog: https://atuljadav.blogspot.com/

## અતુલ જાદવ — શૈક્ષણિક અને શાળા વહીવટ પોર્ટલ (Atul Jadav Education Portal)

A modern, Gujarati-first educational knowledge and school administration portal built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS**, preserving and organizing all accessible content from [`https://atuljadav.blogspot.com/`](https://atuljadav.blogspot.com/).

---

## Key Features

- **100% Migrated Blog Content:** Preserves all **98 blog posts**, **75 static resource pages**, **1,506 indexed file/Drive/Sheet/PDF/Excel/Word/Video links**, and **96 sidebar widget directory links** from `atuljadav.blogspot.com`.
- **Gujarati-First Typography:** Uses `Noto Sans Gujarati` + `Plus Jakarta Sans` with clean navy/white/teal palette and restrained saffron accents.
- **Full-Text Search & Multi-Filters:** Instant Gujarati & English search across titles, full text, categories, years, resource types, and attachment metadata.
- **Dedicated Section Hubs:**
  - `/` — Home (hero search, latest updates, featured circulars, category cards, quick tools)
  - `/resources` & `/resources/[slug]` — Complete searchable archive + 173 statically generated detail pages (with print mode, copy link, WhatsApp share, Drive/PDF inline preview, and source attribution)
  - `/gseb` — GSEB & Board Updates
  - `/school-admin` — School Administration, Registers, SMDC, PFMS & Blank Forms
  - `/gunotsav` — Gunotsav & Shala Siddhi Guidelines, Checklists & SDP
  - `/teachers` — Teacher Corner (Salary, Income Tax, Leave, Pension/NPS, TA/DA, LTC, CCC)
  - `/circulars` — Government Circulars & Rules (GCSR, Treasury Rules, Finance/Education GRs)
  - `/students` — Student Corner (Std 9–12, Textbooks, Swadhyay Pothi, Gyansetu, Career Guidance)
  - `/calculators` — 5 Interactive Web Calculators (Age, GSEB Grade, Loan EMI, Salary/DA, Retirement Date) with formula disclosures + migrated Excel utilities
  - `/downloads` — Searchable Download Centre for PDFs, Excel sheets, Word docs, and Google Drive files
  - `/videos` — Educational Videos, Prayer MP3s & External Portal Directory
  - `/about` — Verified biographical & school background from the blog (no invented claims)
  - `/contact` — Verified public contact details + static feedback composer
  - `/bookmarks` — Browser `localStorage` bookmarks (no login required)

---

## Local Development Setup

### Prerequisites
- **Node.js 20+** (tested on Node v24.11.1) and **npm 10+**

### Steps

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Copy environment template
cp .env.example .env.local

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build & Verification Commands

```bash
# TypeScript type checking
npm run typecheck

# ESLint check
npm run lint

# Production build (generates all 173 static resource pages + section hubs)
npm run build

# Start production server locally
npm run start
```

---

## Maintaining & Adding New Content (Without Rewriting Code)

You can add new circulars, notices, or resource pages without modifying React/TypeScript code:

1. **Add Custom Resources (`src/data/custom-resources.json`):**
   Add a JSON entry following the `ResourceItem` structure in `src/lib/types.ts` (with `slug`, `title`, `published`, `section`, `sections`, `sanitizedHtml`, `attachments`, `isOfficialCircular`). Run `npm run build` and deploy.
2. **Re-sync from Blogger (`scripts/migrate_blog_data.mjs`):**
   Update raw snapshots in `data/raw/` (`posts_feed.json`, `pages_feed.json`) from Blogger's public JSON feeds and run:
   ```bash
   npm run migrate:data
   ```
   This regenerates `src/data/migrated-content.json`, `src/data/downloads-index.json`, `CONTENT_INVENTORY.json`, and `CONTENT_INVENTORY.csv`.

---

## Vercel Deployment Instructions

1. Push this repository to GitHub / GitLab / Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Framework Preset: **Next.js** (auto-detected).
4. Build Command: `npm run build` | Output Directory: `.next` (default).
5. Optional Environment Variables (see `.env.example`):
   - `NEXT_PUBLIC_SITE_URL` — your production domain (e.g., `https://atuljadav-portal.vercel.app`) for `sitemap.xml` and `robots.txt`.
   - `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` — optional privacy-conscious analytics domain (leave blank if unused).
6. Click **Deploy**. No paid database or authentication service is required.

---

## Project Audit & Inventory Files

- [`BLOG_AUDIT.md`](./BLOG_AUDIT.md) — Complete structural & link-health audit of `https://atuljadav.blogspot.com/`
- [`CONTENT_INVENTORY.json`](./CONTENT_INVENTORY.json) & [`CONTENT_INVENTORY.csv`](./CONTENT_INVENTORY.csv) — Migration status for every discovered post, page, and homepage widget link
- [`TESTING_REPORT.md`](./TESTING_REPORT.md) — Build, route, search, and verification test results
