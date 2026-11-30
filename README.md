# Karnali View Lodge

Premium, bilingual (EN/NE) website for **Karnali View Lodge** in Chisapani, Kailali, Nepal.

Built with Next.js 16, TypeScript, Tailwind CSS v4, Framer Motion, and a PostgreSQL-backed booking enquiry backend.

## Quick Start

```bash
# Install dependencies
npm install

# Local Postgres (any Postgres 15+ works)
docker run -d --name kvl-postgres -p 127.0.0.1:5432:5432 \
  -e POSTGRES_USER=kvl -e POSTGRES_PASSWORD=kvl -e POSTGRES_DB=kvl postgres:17-alpine

# Environment: then set SESSION_SECRET (openssl rand -base64 48)
cp .env.example .env.local

# Create tables, sync room types, create your admin login
npm run db:migrate
npm run admin:create

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the site and [http://localhost:3000/admin](http://localhost:3000/admin) for the dashboard.

| Script                  | Purpose                                              |
| ----------------------- | ---------------------------------------------------- |
| `npm run build`         | Production build (standalone server output)          |
| `npm run lint`          | ESLint (includes complexity ≤ 10 for backend code)   |
| `npm run typecheck`     | TypeScript                                           |
| `npm test`              | Unit + database tests (in-process Postgres, no setup) |
| `npm run test:coverage` | Tests with coverage thresholds                       |
| `npm run db:generate`   | New SQL migration after editing `src/server/db/schema.ts` |
| `npm run db:migrate`    | Apply migrations and add new room types from `content/rooms.ts` |
| `npm run db:studio`     | Browse the database (Drizzle Studio)                 |
| `npm run admin:create`  | Create an admin, or reset an admin's password        |

## Tech Stack

| Layer        | Technology                                        |
| ------------ | ------------------------------------------------- |
| Framework    | Next.js 16 (App Router, Partial Prerendering)     |
| Language     | TypeScript (strict mode)                          |
| Database     | PostgreSQL 17 + Drizzle ORM (SQL migrations)      |
| Validation   | Zod                                               |
| Admin auth   | scrypt password hashes + signed HttpOnly cookie (jose) |
| Hosting      | Docker Compose + Caddy (automatic HTTPS) on one VM |
| Tests        | Vitest + PGlite (real Postgres in-process)        |
| Styling      | Tailwind CSS v4                                   |
| UI           | shadcn/ui (Dialog, Calendar, Sheet, Tabs, Select) |
| Animations   | Framer Motion + CSS                               |
| i18n         | next-intl (English + Nepali)                      |
| Icons        | Lucide React                                      |
| Maps         | OpenStreetMap (iframe embed)                      |
| Analytics    | Cloudflare Web Analytics (optional)               |

## Project Structure

```
content/                    # Lodge data (rooms, facilities, etc.)
  rooms.ts                  # Room types, prices, amenities
  facilities.ts             # Lodge amenities and services
  attractions.ts            # Nearby attractions
  testimonials.ts           # Guest reviews
  lodge.ts                  # Contact info, coordinates, meta
  gallery.ts                # Gallery images and categories
messages/                   # i18n translations
  en.json                   # English
  ne.json                   # Nepali (नेपाली)
content-blog/               # MDX blog posts (future)
drizzle/                    # Generated SQL migrations (commit these)
scripts/                    # db:migrate and admin:create
tests/                      # Vitest suites (lib, server, api, admin)
public/images/              # Lodge photographs
src/
  proxy.ts                  # Locale routing + /admin guard
  app/api/v1/               # REST API (enquiries, availability, health)
  app/admin/                # Admin dashboard + Server Actions
  server/                   # Backend: db, services, validation, auth
  app/[locale]/             # Pages (locale-routed)
    page.tsx                # Homepage
    about/                  # About Us
    rooms/                  # Room listing + detail
    gallery/                # Photo gallery
    facilities/             # Facilities & Services
    contact/                # Contact & Location
    blog/                   # Travel Guide
    privacy/                # Privacy Policy
    terms/                  # Terms of Service
    not-found.tsx           # Custom 404
    layout.tsx              # Root layout (fonts, nav, footer)
  app/sitemap.ts            # XML sitemap
  app/robots.ts             # Robots.txt
  components/
    layout/                 # Navbar, Footer, LanguageSwitcher
    sections/               # Homepage sections (Hero, etc.)
    rooms/                  # Room components + booking flow
    gallery/                # Gallery grid + lightbox
    shared/                 # Reusable (Container, Breadcrumb, etc.)
    ui/                     # shadcn/ui primitives
  lib/
    constants.ts            # Site-wide constants
    seo.ts                  # SEO metadata helpers
    animations.ts           # Framer Motion presets
    icon-map.ts             # Tree-shakeable icon lookup
    utils.ts                # Utilities
  types/                    # TypeScript type definitions
  hooks/                    # Custom React hooks
  i18n/                     # next-intl config
```

## Content Updates

All lodge content is in TypeScript files in the `content/` directory. Edit, commit, and push to auto-deploy.

### Update Room Prices

Edit `content/rooms.ts`:

```typescript
// Change the price field for any room
{
  slug: "deluxe-river-view",
  price: 3500,  // NPR per night — change this value
  ...
}
```

### Add a New Room

Add an entry to the `rooms` array in `content/rooms.ts`:

```typescript
{
  slug: "your-room-slug",
  name: { en: "Room Name", ne: "कोठाको नाम" },
  description: { en: "Description", ne: "विवरण" },
  shortDescription: { en: "Short desc", ne: "छोटो विवरण" },
  price: 3000,
  currency: "NPR",
  maxOccupancy: 2,
  bedConfig: { en: "1 Double Bed", ne: "१ डबल बेड" },
  amenities: ["ac", "wifi", "privateBathroom"],
  images: ["/images/rooms/your-room-1.jpg"],
  view: "river",  // "river" or "town"
  featured: true,  // show on homepage
}
```

### Update Contact Information

Edit `content/lodge.ts` and `src/lib/constants.ts`:

- **Phone number**: Update `phone`, `phoneRaw` in `lodge.ts` and `LODGE_PHONE`, `LODGE_PHONE_RAW` in `constants.ts`
- **WhatsApp**: Update `whatsapp` in `lodge.ts` and `LODGE_WHATSAPP` in `constants.ts`
- **Address**: Update `address` in both files

### Update Gallery Photos

1. Add new images to `public/images/gallery/`
2. Add entries to `content/gallery.ts`:

```typescript
{
  src: "/images/gallery/your-photo.jpg",
  alt: { en: "Description", ne: "विवरण" },
  category: "views",  // exterior | rooms | dining | views | surroundings
  width: 1200,
  height: 800,
}
```

### Update Translations

Edit `messages/en.json` and `messages/ne.json` for UI text changes.

### Replace Placeholder Images

Replace SVG placeholders in `public/images/` with actual JPEG/WebP photographs:

- `public/images/hero/hero-main.jpg` — Hero background (1920x1080 recommended)
- `public/images/rooms/` — Room photos (1200x800 recommended)
- `public/images/gallery/` — Gallery photos (1200x800 recommended)
- `public/images/about/lodge-story.jpg` — About page photo

## Booking Flow

The website uses a **booking enquiry** model (no online payments):

1. Visitor picks dates on a room page. Fully booked nights are greyed out.
2. They enter their name and phone and click "Continue Booking". The enquiry is saved with a reference like `KV-7HQ2MX`.
3. A modal shows the reference with **Call Now** and **WhatsApp** buttons (the WhatsApp message includes the reference).
4. Staff see the enquiry in `/admin`, contact the guest and mark it **Confirmed**, which takes those nights off sale.

If the backend is unreachable, the modal still opens so guests can always call or WhatsApp.

## Backend

```
Browser ──HTTPS──► Caddy ──► Next.js (pages, /api/v1, /admin) ──► PostgreSQL
                                   └─ after response: email alert via Resend (optional)
```

One Next.js server handles pages, the API and the admin dashboard. There's no separate API service to deploy or keep in sync.

**Availability rules**

- Only **confirmed** enquiries and admin **date blocks** take rooms off sale. New or contacted enquiries never block dates.
- Each room type has a unit count (`/admin/availability`). A night is full when confirmed stays plus blocks reach that count. The check-out day stays free.
- Confirming an enquiry or adding a block locks that room type's row (`SELECT … FOR UPDATE`), so two staff members can't sell the last unit twice.

### API

All responses are JSON: `{ "data": … }` on success, `{ "error": { "code", "message", "fields"?, "unavailableDates"? } }` on failure.

| Method | Path | Notes |
| ------ | ---- | ----- |
| `GET`  | `/api/v1/health` | `200` when the database answers, `503` otherwise |
| `GET`  | `/api/v1/rooms/{slug}/availability?from=&to=` | Fully booked nights. Defaults to the next 180 days, max 366. 60 requests/min per IP |
| `POST` | `/api/v1/enquiries` | Body: `roomSlug, checkIn, checkOut, guests, guestName, guestPhone, message?, locale?`. Returns `201` with `{ reference, nights, totalPrice, currency }`. 5 requests/10 min per IP |

Error codes: `VALIDATION_ERROR`/`INVALID_DATES`/`INVALID_JSON` (400), `ROOM_NOT_FOUND`/`NOT_FOUND` (404), `UNAVAILABLE` (409), `PAYLOAD_TOO_LARGE` (413), `RATE_LIMITED` (429, with `Retry-After`), `INTERNAL_ERROR` (500).

### Admin dashboard

- **Enquiries** (`/admin`): filter by status, search by reference/name/phone, call or WhatsApp the guest, then mark as Contacted, Confirmed or Cancelled.
- **Availability** (`/admin/availability`): set how many rooms of each type exist, pause online enquiries for a room type, and block dates for phone bookings, walk-ins or maintenance.

Room types come from `content/rooms.ts`. After adding one, `npm run db:migrate` (or a redeploy) adds it to the database without touching existing settings. Prices are copied onto each enquiry when it's made, so changing a price later doesn't alter old enquiries.

## SEO

Every page includes:

- Unique `<title>` and `<meta description>` via `generateMetadata()`
- `hreflang` alternate links for EN/NE
- JSON-LD structured data (LodgingBusiness, BreadcrumbList)
- Open Graph and Twitter Card tags
- XML sitemap at `/sitemap.xml`
- `robots.txt` at `/robots.txt`
- Semantic HTML with proper heading hierarchy
- Canonical URLs

### Google Search Console Setup

1. Deploy the site
2. Go to [Google Search Console](https://search.google.com/search-console)
3. Add your domain
4. Verify ownership (DNS TXT record or HTML file)
5. Submit the sitemap: `https://yourdomain.com/sitemap.xml`

## Deployment

Everything runs on one Linux VM with Docker Compose: `db` (PostgreSQL), `migrate` (runs on every start, then exits), `app` (Next.js) and `caddy` (HTTPS reverse proxy). The free option that allows commercial use is an [Oracle Cloud Always Free](https://www.oracle.com/cloud/free/) Ampere (ARM) VM. Any Ubuntu VM with 1 GB+ RAM also works.

### 1. Prepare the server (Ubuntu 24.04)

```bash
# Docker
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER && newgrp docker

# Oracle's Ubuntu images block ports in iptables as well as in the VCN security list.
# Open 80 and 443 in both: add ingress rules in the console, then:
sudo iptables -I INPUT 6 -p tcp -m multiport --dports 80,443 -j ACCEPT
sudo iptables -I INPUT 6 -p udp --dport 443 -j ACCEPT
sudo netfilter-persistent save
```

Oracle can reclaim Always Free VMs that stay idle (very low CPU, network and memory) for 7 days. A quiet lodge site can look idle, so upgrade the account to Pay As You Go. Always Free resources stay free, and reclamation no longer applies.

### 2. Configure and start

```bash
git clone <your-repo-url> hotel && cd hotel
cp .env.example .env
openssl rand -hex 24      # → POSTGRES_PASSWORD
openssl rand -base64 48   # → SESSION_SECRET
nano .env
```

Pick one mode for your server IP (example: `203.0.113.10`):

| Mode | `SITE_HOST` | `NEXT_PUBLIC_SITE_URL` | `SESSION_COOKIE_SECURE` |
| ---- | ----------- | ---------------------- | ----------------------- |
| Plain HTTP on the IP (first smoke test) | `:80` | `http://203.0.113.10` | `false` |
| Free HTTPS, no domain yet (recommended) | `203-0-113-10.sslip.io` | `https://203-0-113-10.sslip.io` | `true` |
| Your domain | `karnaliviewlodge.com, www.karnaliviewlodge.com` | `https://karnaliviewlodge.com` | `true` |

[sslip.io](https://sslip.io) resolves `203-0-113-10.sslip.io` to `203.0.113.10`, so Caddy can get a real Let's Encrypt certificate before you own a domain.

```bash
docker compose up -d --build
docker compose run --rm migrate npm run admin:create   # prompts for email + password
curl -s https://203-0-113-10.sslip.io/api/v1/health    # {"data":{"status":"ok",...}}
```

### 3. Move to your domain

1. At your DNS provider, add `A` records for `@` and `www` pointing to the server IP.
2. Update `SITE_HOST` and `NEXT_PUBLIC_SITE_URL` in `.env` (see the table above).
3. `docker compose up -d --build`. The rebuild is needed because `NEXT_PUBLIC_SITE_URL` is compiled into canonical URLs and the sitemap. Caddy fetches the new certificate automatically.
4. Submit `https://yourdomain.com/sitemap.xml` in Google Search Console.

### Updates and backups

```bash
git pull && docker compose up -d --build   # migrations run automatically

# Nightly database backup (mkdir -p ~/backups, then crontab -e), keeps 14 days
0 2 * * * cd ~/hotel && docker compose exec -T db pg_dump -U kvl kvl | gzip > ~/backups/kvl-$(date +\%F).sql.gz && find ~/backups -name 'kvl-*.sql.gz' -mtime +14 -delete

# Restore a backup
gunzip -c ~/backups/kvl-2026-12-01.sql.gz | docker compose exec -T db psql -U kvl kvl
```

Copy backups off the server occasionally (for example to Google Drive), and point a free uptime monitor at `/api/v1/health`.

## Analytics

### Cloudflare Web Analytics (Free)

1. Create a free Cloudflare account
2. Go to Web Analytics > Add a site
3. Copy the token
4. Set `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` in environment variables

### Event Tracking

The site tracks these events via `data-analytics` attributes:

- `book_now_click` — Book Now button clicks
- `call_now_click` — Call Now button clicks
- `whatsapp_click` — WhatsApp button clicks

## Environment Variables

| Variable                       | Required | Description                          |
| ------------------------------ | -------- | ------------------------------------ |
| `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` | No       | Cloudflare Web Analytics token       |
| `NEXT_PUBLIC_SITE_URL`           | Server   | Public URL for SEO; baked in at build time |
| `DATABASE_URL`                   | Local dev | Postgres connection (Compose builds it from `POSTGRES_*`) |
| `SESSION_SECRET`                 | Yes      | 32+ random characters for signing admin sessions |
| `SESSION_COOKIE_SECURE`          | No       | `false` only for plain-HTTP testing (default `true` in production) |
| `RESEND_API_KEY`, `NOTIFY_EMAIL_FROM`, `NOTIFY_EMAIL_TO` | No | Email alert for each new enquiry (all three required to enable) |
| `SITE_HOST`                      | Server   | Hostname(s) Caddy serves (see Deployment) |
| `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD` | Server | Database credentials (password must be URL-safe) |

## Design System

### Colors (Karnali-Inspired Palette)

| Name           | Hex       | Usage                     |
| -------------- | --------- | ------------------------- |
| River Teal     | `#2A7C6F` | Primary CTA, accent       |
| Deep Forest    | `#1A3A2A` | Dark backgrounds, footer  |
| Warm Sand      | `#E8DCC8` | Borders, light accents    |
| Terracotta     | `#C4704B` | Secondary accent, stars   |
| Soft Cream     | `#F7F3ED` | Page backgrounds          |
| Charcoal       | `#1C1C1E` | Primary text, dark CTAs   |

### Typography

- **Headings**: Playfair Display (serif)
- **Body**: DM Sans (sans-serif)
- **Nepali**: Noto Sans Devanagari

### Animations

All animations respect `prefers-reduced-motion`. Defined in `src/lib/animations.ts`:

- `fadeInUp` — Scroll-triggered section reveal
- `staggerContainer` — Sequential child animations
- `imageReveal` — Clip-path wipe effect
- `scaleIn` — Modal entrance
- `heroTextReveal` — Staggered word animation

## License

Private. All rights reserved by Karnali View Lodge.
