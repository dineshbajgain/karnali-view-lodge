# Karnali View Lodge

Premium, bilingual (EN/NE) website for **Karnali View Lodge** in Chisapani, Kailali, Nepal.

Built with Next.js 15, TypeScript, Tailwind CSS v4, and Framer Motion.

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

| Layer        | Technology                                        |
| ------------ | ------------------------------------------------- |
| Framework    | Next.js 15 (App Router, SSG)                      |
| Language     | TypeScript (strict mode)                          |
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
public/images/              # Lodge photographs
src/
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

The website uses a **booking enquiry** model (not a reservation engine):

1. Visitor selects a room and chooses dates
2. Clicks "Continue Booking"
3. A modal shows booking summary with **Call Now** and **WhatsApp** buttons
4. Customer calls the lodge to confirm availability

No online payments or reservation database is involved.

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

### Vercel (Recommended)

1. Push repository to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Set environment variables from `.env.example`
4. Deploy — Vercel auto-detects Next.js

**Free tier limits**: 100 GB bandwidth/month, 1000 image optimizations/month.

### Custom Domain

1. In Vercel dashboard, go to Settings > Domains
2. Add your domain (e.g., `karnaliviewlodge.com`)
3. Update DNS records as instructed by Vercel
4. Update `NEXT_PUBLIC_SITE_URL` env variable to match

### Cloudflare Pages (Alternative)

Requires `@cloudflare/next-on-pages` adapter. Benefits: unlimited bandwidth. Drawback: no built-in `next/image` optimization.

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
| `NEXT_PUBLIC_SITE_URL`           | No       | Production URL for SEO (has default) |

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
