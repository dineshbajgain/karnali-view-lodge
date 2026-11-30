# Karnali View Lodge — Premium Website

A premium, bilingual (English/Nepali), SEO-optimized website for **Karnali View Lodge** in Chisapani, Kailali, Nepal. Built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, and Framer Motion.

## Tech Stack

| Layer        | Technology                           |
| ------------ | ------------------------------------ |
| Framework    | Next.js 15 (App Router, SSG)         |
| Language     | TypeScript (strict)                  |
| Styling      | Tailwind CSS v4                      |
| UI           | shadcn/ui (Dialog, Calendar, Sheet)  |
| Animations   | Framer Motion + CSS                  |
| i18n         | next-intl (EN/NE)                    |
| Icons        | Lucide React                         |
| Maps         | OpenStreetMap (iframe embed)         |
| Analytics    | Cloudflare Web Analytics (optional)  |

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
```

Open [http://localhost:3000](http://localhost:3000) in your browser. You'll be redirected to `/en` (default locale).

## Project Structure

```
content/              # Structured lodge data (rooms, facilities, etc.)
messages/             # i18n translation files (en.json, ne.json)
public/images/        # Lodge photographs (replace placeholders)
src/
  app/[locale]/       # Pages (homepage, about, rooms, gallery, etc.)
  components/
    layout/           # Navbar, Footer, LanguageSwitcher
    sections/         # Homepage sections (Hero, FeaturedRooms, etc.)
    rooms/            # RoomCard, RoomDetail, BookingForm, BookingModal
    gallery/          # GalleryGrid, LightboxModal
    shared/           # Container, AnimatedSection, SEOJsonLd, Breadcrumb
    ui/               # shadcn/ui components
  hooks/              # useReducedMotion, useMediaQuery
  i18n/               # next-intl routing and config
  lib/                # Constants, utilities, animations, SEO helpers
  types/              # TypeScript type definitions
```

## Content Updates

All lodge content is in TypeScript files in the `content/` directory. No CMS or database needed.

### Update Room Prices

Edit `content/rooms.ts` and change the `price` field:

```typescript
{
  slug: "deluxe-river-view",
  price: 3500,  // Change this value (NPR per night)
  // ...
}
```

### Add a New Room

Add a new room object to the `rooms` array in `content/rooms.ts`:

```typescript
{
  slug: "your-room-slug",
  name: { en: "Room Name", ne: "कोठाको नाम" },
  price: 3000,
  // ... (follow the existing room structure)
}
```

### Update Contact Information

Edit `src/lib/constants.ts`:

```typescript
export const LODGE_PHONE = "+977-986-4618675";
export const LODGE_WHATSAPP = "9779864618675";
```

### Update Translations

Edit `messages/en.json` and `messages/ne.json` for UI text changes.

### Replace Placeholder Images

Replace SVG placeholders in `public/images/` with real JPG/WebP photos. Keep the same filenames or update `content/rooms.ts` and `content/gallery.ts` accordingly.

Recommended image sizes:
- Hero: 1920x1080px
- Room images: 1200x800px
- Gallery images: 1200x800px

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import the repository in [Vercel Dashboard](https://vercel.com/new)
3. Vercel auto-detects Next.js — no configuration needed
4. Set environment variables if using analytics:
   - `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` (Cloudflare Web Analytics token)

### Custom Domain

1. Add your domain in Vercel project settings
2. Update DNS records as instructed by Vercel
3. Update `SITE_URL` in `src/lib/constants.ts`

## SEO

- All pages have unique metadata via `generateMetadata()`
- JSON-LD structured data (LodgingBusiness, BreadcrumbList)
- XML Sitemap at `/sitemap.xml`
- Robots.txt at `/robots.txt`
- `hreflang` alternate links for EN/NE locales
- Semantic HTML with proper heading hierarchy

### Google Search Console

1. Deploy the site
2. Add your domain to [Google Search Console](https://search.google.com/search-console)
3. Submit `/sitemap.xml`
4. Verify ownership via DNS or HTML tag

## Booking Flow

This site uses a **phone/WhatsApp booking enquiry** model — not an online reservation system:

1. Visitor selects a room and dates
2. Clicks "Continue Booking"
3. A confirmation modal appears with booking details
4. Visitor calls the lodge or sends a WhatsApp message
5. Lodge confirms availability by phone

No personal data is collected. No payments are processed online.

## License

Private project for Karnali View Lodge.
