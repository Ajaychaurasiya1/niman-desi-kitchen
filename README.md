# Niman Desi Kitchen

**Flavours That Feel Like Home**

Premium desi cloud kitchen website for authentic Chicken, Mutton, and Egg Curry, cooked with Organic Cold Press Mustard Oil from Uttarakhand. Built as a conversion-focused, mobile-first ordering experience with WhatsApp integration.

---

## Highlights

- Cinematic dark luxury UI (black, deep brown, gold)
- Full WhatsApp ordering with pre-filled messages
- Clickable dishes with ingredients, cooking steps, and nutrition
- Sticky navbar + animated mobile menu
- Gallery, reviews, delivery hours, and dual locations
- SEO-ready: metadata, Open Graph, sitemap, robots, Restaurant JSON-LD
- Smooth Framer Motion transitions and page loader

---

## Tech Stack

| Layer | Tools |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Motion | Framer Motion |
| Icons | Lucide React |
| UI | Radix Dialog + Shadcn-style Button |
| Orders | WhatsApp (`wa.me`) |

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server (Turbopack) |
| `npm run build` | Create production build |
| `npm start` | Run production server |
| `npm run lint` | Run ESLint |

---

## Project Structure

```text
app/                 # App Router pages, layout, SEO (sitemap, manifest)
components/          # Reusable UI (Navbar, Hero, MenuCard, Modal, Footer…)
sections/            # Page sections (Menu, About, Why Us, Contact…)
lib/                 # Brand constants, dish details, WhatsApp helpers
public/images/       # Local food photography assets
```

### Key files

| File | Purpose |
| --- | --- |
| `lib/constants.ts` | Brand info, menu, locations, gallery, reviews |
| `lib/dish-details.ts` | Ingredients, how-it's-made, nutrition per dish |
| `lib/whatsapp.ts` | WhatsApp deep-link builder |
| `components/DishDetailModal.tsx` | Dish detail sheet (mobile + desktop) |
| `app/layout.tsx` | Fonts, metadata, Open Graph, JSON-LD |

---

## Features

### Menu & Ordering
- Chicken, Mutton, Egg Curry + sides + Gulab Jamun
- Portion pricing with WhatsApp **Add / Order** buttons
- Floating WhatsApp button (bottom-right)
- Pre-filled order template:

```text
Hello Niman Desi Kitchen,
I want to order:
Item:
Quantity:
Address:
```

### Dish Details
Tap any menu or gallery dish to view:
- Cook time & spice level
- Ingredients
- Step-by-step preparation
- Nutrition estimates
- Order sizes

### Business Info
| Detail | Value |
| --- | --- |
| Contact | Ravi · 8800218121 |
| Cloud Kitchen | 10 AM to 2 AM · Dream Home 4, Sarfabad, Noida Sec 73 |
| Niman Cart | 6 PM to 12 AM · Golf City Plot 7 Market, Noida Sec 75 |
| Delivery | ₹10/km |
| FSSAI | 22725925001484 |

---

## Customization

### Update brand / contact
Edit `lib/constants.ts` → `BRAND` object (phone, hours, locations, FSSAI, slogans).

### Update menu
Edit `MENU_ITEMS` in `lib/constants.ts`, then add matching details in `lib/dish-details.ts`.

### Replace images
Drop files into `public/images/` and point paths from `MENU_ITEMS` / `GALLERY_IMAGES`.

### Change WhatsApp number
Update `BRAND.whatsapp` (country code + number, digits only) in `lib/constants.ts`.

### Site URL for SEO
Update `metadataBase` / sitemap domain in:
- `app/layout.tsx`
- `app/sitemap.ts`
- `public/robots.txt`
- `components/JsonLd.tsx`

---

## Design System

- **Background:** near-black with warm brown ambience
- **Accent:** gold gradients and soft glow
- **Surfaces:** glassmorphism cards
- **Display font:** Cormorant Garamond
- **Body font:** Outfit

Theme tokens live in `app/globals.css`.

---

## SEO & Performance

- Semantic sections and accessible dialogs
- Open Graph + Twitter cards
- `sitemap.xml`, `robots.txt`, web manifest
- Restaurant schema (JSON-LD)
- Next.js Image optimization (AVIF/WebP)
- Local images for reliable Lighthouse scores

---

## Deploy on Vercel

Repo: [Ajaychaurasiya1/niman-desi-kitchen](https://github.com/Ajaychaurasiya1/niman-desi-kitchen)

### One-click (recommended)

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import **`Ajaychaurasiya1/niman-desi-kitchen`**
3. Framework preset: **Next.js** (auto-detected)
4. Leave Build / Output settings as default
5. Click **Deploy**

No environment variables are required.

### After deploy

- Update the live site URL in:
  - `app/layout.tsx` (`metadataBase`)
  - `app/sitemap.ts`
  - `public/robots.txt`
  - `components/JsonLd.tsx`
- Push to `main` → Vercel auto-redeploys

### Local production check

```bash
npm run build
npm start
```

---

## Built By

© 2026 [Velthrix Lab](https://velthrix-lab.vercel.app/), All rights reserved.

Crafted for **Niman Desi Kitchen**, Noida.
