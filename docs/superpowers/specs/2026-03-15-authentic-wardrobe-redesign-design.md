# Authentic Wardrobe — Frontend Redesign Spec

## Overview
Build a static Astro site for authenticwardrobe.com — a historical costume artisan business run by master tailor William Weaver (30+ years, handmade in USA, lifetime guarantee). The site replaces their default Odoo theme with a stunning, editorial-quality storefront deployed on Vercel with zero ops.

## Architecture
- **Framework**: Astro (static-first SSG)
- **Styling**: Tailwind CSS v4
- **Content**: MDX for pages, JSON for product data
- **Deployment**: Vercel (free tier, auto-HTTPS, CDN)
- **Data Layer**: Dual-mode — static JSON files (default) or Odoo JSON-RPC API at build time

## Data Model

### Product
```typescript
interface Product {
  slug: string;
  name: string;
  price: number;
  currency: "USD";
  category: "medieval" | "cloaks" | "musketeer" | "complete-outfits" | "fantasy";
  description: string;
  shortDescription: string;
  images: { src: string; alt: string }[];
  customization: {
    twillColors: string[];
    liningColors: string[];
    embroideryColors: string[];
    crests: ("none" | "eagle" | "double-eagle" | "griffon" | "dragon" | "heraldry" | "custom-heraldry")[];
  };
  featured: boolean;
  inStock: boolean;
}
```

### Festival
```typescript
interface Festival {
  slug: string;
  name: string;
  location: string;
  state: string;
  startDate: string; // ISO date
  endDate: string;
  description: string;
  coordinates?: { lat: number; lng: number };
  year: number;
}
```

### Page
MDX files in content/pages/ for: home, about, custom-orders, photo-guide

## Pages

### Home (/)
- Hero: full-bleed craftsman imagery, tagline, CTA to shop
- Featured products carousel/grid (3-4 items)
- Brand promise bar: "Handmade in USA" | "Lifetime Guarantee" | "30+ Years"
- Upcoming festivals section (next 3)
- Testimonial/trust section

### Shop (/shop)
- Product grid with category filter tabs
- Sort by price/name
- Each card: image, name, price, category badge
- Responsive: 1-col mobile, 2-col tablet, 3-4 col desktop

### Product Detail (/shop/[slug])
- Large image gallery with thumbnails
- Full description (MDX rendered)
- Customization options displayed as visual swatches where possible
- Price, add-to-cart CTA (links to Odoo cart or contact for custom)
- Related products

### About / The Craftsman (/about)
- William Weaver's story — editorial layout
- Workshop process section
- Lifetime guarantee callout
- Team/artisan section

### Festival Schedule (/festivals)
- Interactive timeline of 2024-2025 season
- Card per festival with dates, location, link
- Optional: simple map visualization
- "Find us" CTA

### Custom Orders (/custom-orders)
- Process explanation
- Contact form (sends to authenticwardrobeshop@gmail.com)
- Examples of past custom work

### Photo & Content Guide (/guide)
- Product photography tips: lighting, backgrounds, angles
- Styling guidance for historical garments
- Equipment recommendations (phone-friendly)
- Downloadable PDF version

## Design Direction
- **Palette**: Deep charcoal (#1a1a2e), warm gold (#d4a843), cream/parchment (#f5f0e8), rich burgundy (#722F37)
- **Typography**: Serif headings (Playfair Display or Cormorant Garamond), clean sans body (Inter)
- **Feel**: Warm, editorial, artisan — like a luxury heritage brand, not a costume shop
- **Imagery**: Large, atmospheric, full-bleed hero sections
- **Responsive**: Mobile-first, beautiful at every breakpoint
- **Accessibility**: WCAG 2.1 AA compliance

## Data Layer
```
src/lib/data.ts — unified data interface
src/lib/static-provider.ts — reads from content/*.json
src/lib/odoo-provider.ts — fetches from Odoo JSON-RPC (build time)
```
Switch via `DATA_SOURCE=static|odoo` env var. Both implement the same interface.

## Product Data (Current Inventory)
Seed the content/products/ directory with all 18 known products:
- Standard Cloak ($175), Black Prince ($650), Archbishop of Canterbury, Cardinal Richelieu
- Cavalier Pants, Celtic Cloak, Coachman's Cloak, Colonial Shirt
- Dandy Shirt, Elven Cloak, Green Man Cloak, Lace-up Pants
- Monk, Pirate Pants, Standard Pants, Traveling Cloak
- Plus any visible in Complete Outfits and Musketeer categories

## Festival Data (Current Schedule)
Seed content/festivals/ with all 10 events from their locations page.

## File Ownership
| Agent | Owns |
|-------|------|
| frontend | src/components/, src/pages/, src/layouts/, src/styles/, public/ |
| backend (data layer) | src/lib/, content/, contracts/ data types |
| infrastructure | astro.config.mjs, tailwind.config.js, package.json, vercel.json, tsconfig.json |
| qe | tests/, e2e/ |

## Acceptance Criteria
1. All pages render with real product data
2. Responsive at mobile/tablet/desktop
3. Lighthouse performance > 90
4. All products and festivals display correctly
5. Contact form sends email
6. Photo guide is complete and downloadable
7. Site deploys to Vercel with zero config
8. Data layer can switch between static and Odoo modes
