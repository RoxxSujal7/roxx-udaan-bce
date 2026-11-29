# UDAAN 2026 — Bhagalpur College of Engineering

> Official website, registration portal, and championship results platform for **UDAAN 2026**, the annual sports & cultural fest of **Bhagalpur College of Engineering (BCE), Sabour, Bhagalpur, Bihar – 813210** (27–30 November 2026).

**Live Site:** https://roxx-udaan-bce.pages.dev | **Repository:** https://github.com/RoxxSujal7/roxx-udaan-bce

![UDAAN 2026 Homepage](docs/homepage-preview.png)

---

## Overview

UDAAN 2026 combines a fast multi-page static HTML/CSS/JS core with isolated **React 19 + Tailwind CSS v4** interactive islands (`esbuild`), backed by **Cloudflare Pages Functions** and **Supabase PostgreSQL**.

It serves participants, coordinators, and campus visitors with:
- Event discovery (`12` UDAAN sports & cultural events + `3` IGNITION esports titles)
- A six-step online registration workflow (`POST /api/registrations`)
- Official Championship Results (`/Templates/apex`) with podiums and sortable rankings
- A 35-photo WebGL gallery, past-editions archive, torchbearers showcase, and password-protected admin dashboard

---

## Pages & Site Map

### Public Pages

| Page | Clean URL | Source | Key Features |
|---|---|---|---|
| **Home** | `/` | `index.html` | Landing hero, About Us (BCE & DSSTE logos), Principal's preview, 3D `CoverflowCarousel` (12 events), Contact Us, `LIVE NOW` strip, interactive `DoodleCrewFooter` |
| **Championship Results (Apex)** | `/Templates/apex` | `Templates/apex.html` | Official UDAAN 2026 Championship Results (`ChampionshipResultsView`): Winners at a Glance, competition filter tabs, stepped podiums, final rankings |
| **Registration** | `/Templates/registration` | `Templates/registration.html` | Six-step animated registration form with `+91`/international phone validation, event selection, conditional team details, review, and consent |
| **Gallery** | `/Templates/gallery` | `Templates/gallery.html` | WebGL-backed `FlexCarousel` showcasing UDAAN photographs |
| **Archive** | `/Templates/archive` | `Templates/archive.html` | Past editions & photo archive loaded from `Assets/archive/manifest.json` |
| **IGNITION Esports** | `/Templates/ignition` | `Templates/ignition.html` | Esports showcase for `COD Mobile`, `Valorant`, and `Clash Royale` |
| **Principal's Message** | `/Templates/director` | `Templates/director.html` | Official message and portrait of Prof. Bimlesh Kumar |
| **Torchbearers** | `/Templates/torchbearers` | `Templates/torchbearers.html` | Presidents & Vice Presidents showcase (`2025` & `2026`) |
| **Developers** | `/Templates/developers` | `Templates/developers.html` | `Elias` interactive author hero with developer portrait, Portfolio, LinkedIn, GitHub, and Instagram links |

### Non-Public Pages

| Page | Path | Visibility | Purpose |
|---|---|---|---|
| **Admin Dashboard** | `/Templates/admin` | `noindex, nofollow`, `no-store` | Password-authenticated console for registrations, live match control, announcements, teams, podiums, and brackets |
| **404 Error Page** | `404.html` | `noindex, nofollow` | Custom static not-found page |

---

## Technology Stack

- **Core:** HTML5, CSS3, vanilla JavaScript
- **UI Islands:** React `^19.0.0`, React DOM `^19.0.0`, TypeScript `^7.0.2`
- **Styling & Primitives:** Tailwind CSS `^4.3.5` (`@tailwindcss/cli`, no Preflight so legacy `Styles/*.css` stay intact), `tw-animate-css` `^1.4.0`, Radix UI primitives, `class-variance-authority` `^0.7.1`, `lucide-react` `^1.80.0`, `sonner` `^2.0.8`
- **Motion, WebGL & Data Viz:** `motion` `^14.14.0`, `ogl` `^1.0.11`, `recharts` `^3.11.1`, `brackets-manager` `^1.11.1`, `brackets-viewer` `^1.9.1`, `qrcode-generator` `^2.0.4`
- **Bundling & Media:** `esbuild` `^0.25.0`, `sharp` `^0.35.5`
- **Backend & Database:** Cloudflare Pages Functions (`functions/api/*`), `@supabase/supabase-js` `^2.109.0` (Supabase PostgreSQL)

---

## Architecture

Static HTML pages act as the outer shell and mount prebuilt React/Tailwind bundles into dedicated containers:

| Mount / Root | Entrypoint | Output Bundle (`Scripts/`) |
|---|---|---|
| `#events-carousel-root` | `src/events-entry.tsx` | `events-carousel.bundle.{js,css}` |
| `#udaan-footer-root` | `src/footer-entry.tsx` | `footer.bundle.js` |
| `#gallery-carousel-root` | `src/gallery-entry.jsx` | `gallery-carousel.bundle.{js,css}` |
| `#elias-root` | `src/developers-entry.tsx` | `developers-hero.bundle.{js,css}` |
| `#registration-form-root` | `src/registration-entry.tsx` | `registration-form.bundle.{js,css}` |
| `#live-board-root` | `src/live-entry.tsx` | `live-board.bundle.{js,css}` |
| `#live-strip-root` | `src/live-strip-entry.tsx` | `live-strip.bundle.{js,css}` |
| `#live-alerts-root` | `src/live-alerts-entry.tsx` | `live-alerts.bundle.{js,css}` |
| Archive root | `src/archive-entry.tsx` | `archive.bundle.{js,css}` |
| Torchbearers root | `src/torchbearers-entry.tsx` | `torchbearers.bundle.js` |
| Admin root | `src/admin-entry.tsx` | `admin.bundle.{js,css}` |

> `Templates/apex.html` currently renders `ChampionshipResultsView` via `RESULTS_ONLY_MODE = true` in `src/live/live-board.tsx`. Explore the interactive system diagram: [Live Interactive View](https://roxx-udaan-bce.pages.dev/docs/architecture.html) · [docs/architecture.html](docs/architecture.html).

![UDAAN 2026 System Architecture](docs/architecture-preview.png)

---

## Quick Start (Local Development)

**Prerequisites:** Node.js 20+, npm

```bash
# 1. Install dependencies
npm install

# 2. Serve the static site locally
python -m http.server 4173
```

Open `http://localhost:4173/index.html` (or `/Templates/apex.html`, `/Templates/registration.html`, etc.).

To run Cloudflare Pages Functions (`/api/*`) locally, copy `.dev.vars.example` to `.dev.vars` with your local secrets and start Wrangler:

```bash
npx wrangler pages dev .
```

---

## Build & Verification

Build scripts defined in `package.json`:

```bash
npm run build:gallery
npm run build:events
npm run build:footer
npm run build:developers
npm run build:registration
npm run build:admin
npm run build:torchbearers
npm run build:archive
npm run build:live
npm run build:live-strip
npm run build:live-alerts
npm run build:api
```

TypeScript verification:

```bash
npx tsc --noEmit
```

### Adding a New Apex Championship Result

1. Append a new `ChampionshipCompetition` entry to `CHAMPIONSHIP_COMPETITIONS` in `src/live/championship-results-data.ts`.
2. Rebuild the Apex bundle: `npm run build:live:js`.
3. Verify types: `npx tsc --noEmit`.
4. Commit both `src/live/championship-results-data.ts` and `Scripts/live-board.bundle.js` (prebuilt bundles are served directly by Cloudflare Pages).

---

## Backend, API & Database

### API Endpoints (`functions/api/`)

- `POST /api/registrations` — Public event registration (`application/json`, `16 KB` payload cap, honeypot `website`, `+91`/international phone normalization, event/department/year allowlists, UUID `submission_id` idempotency).
- `POST /api/admin/login` & `POST /api/admin/logout` — Constant-time SHA-256 `ADMIN_PASSWORD` check with DB-backed rate limiting (`admin_login_attempts`), issuing an 8-hour HMAC-SHA256 signed `HttpOnly` cookie (`udaan_admin_session`).
- `GET /api/admin/registrations` — Admin registration table & CSV export.
- `POST | PATCH /api/admin/matches` — Match creation, bulk creation, score updates, and finish actions.
- `POST | PATCH /api/admin/announcements` — Live announcement management.
- `POST | PATCH /api/admin/teams` — Team management.
- `POST /api/admin/podiums` & `PUT /api/admin/brackets` — Championship podiums and tournament brackets.

### Supabase Migrations (`supabase/migrations/`)

- `001_create_event_registrations.sql` — `event_registrations` (RLS enabled, zero public policies; server-only writes).
- `002_live_updates.sql` — `matches`, `announcements` (RLS enabled, public `SELECT` only).
- `004_scorecard.sql` — `teams` (RLS enabled, public `SELECT` only).
- `005_championship.sql` — `event_types`, `points_rules`, `podiums`, `brackets` (RLS enabled, public `SELECT` only).
- `006_security_hardening.sql` — Security hardening policies.
- `007_admin_login_rate_limit.sql` — `admin_login_attempts` (RLS enabled, zero public policies).

### Environment Variables

Configure in `.dev.vars` locally and as encrypted Secrets in Cloudflare Pages (never commit `.dev.vars` or `.env*`):

| Variable | Purpose |
|---|---|
| `SUPABASE_URL` | Supabase project REST API base URL |
| `SUPABASE_SECRET_KEY` | Server-side Supabase secret key used in `functions/api/*` |
| `ADMIN_PASSWORD` | Password verified at `POST /api/admin/login` |
| `ADMIN_SESSION_SECRET` | HMAC-SHA256 signing secret for `udaan_admin_session` cookies |
| `NTFY_ENABLED`, `NTFY_SERVER`, `NTFY_TOKEN`, `NTFY_TOPIC` | Optional ntfy push notifications (`lib/server/ntfy.ts`) |

---

## Cloudflare Pages Deployment & SEO

- **Root directory:** `.` (prebuilt `Scripts/*.bundle.*` files must be committed).
- **Routing & Headers:** `_redirects` handles `.html` → clean URL 301s; `_headers` configures `nosniff`, `SAMEORIGIN`, `strict-origin-when-cross-origin`, static asset caching, and `noindex` on `/Templates/admin*` and source directories.
- **Search & Crawlers:** `sitemap.xml`, `robots.txt`, Schema.org JSON-LD, Open Graph/Twitter cards, and Google Search Console verification are configured for `https://roxx-udaan-bce.pages.dev`.

---

## Maintainer & Credits

- **Maintainer:** Sujal Kumar ([GitHub](https://github.com/RoxxSujal7) · [Portfolio](https://portfolio-roxx.vercel.app/))
- **Developers page attribution:** `Original design by Roxx` (`Templates/developers.html`)
