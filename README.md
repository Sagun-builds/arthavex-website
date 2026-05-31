# ARTHAVEX Systems — Website

Production-ready Next.js 14 website for ARTHAVEX Systems.
**Tagline:** "Outsource with Confidence" — Enterprise IT, Finance & BPO from Nepal.

---

## Quick Start

### Prerequisites
- Node.js 18.17+ ([download](https://nodejs.org))
- npm 9+ (bundled with Node)

### Install & Run

```bash
cd arthavex-website
npm install
cp .env.local.example .env.local   # fill in your keys
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
arthavex-website/
├── pages/
│   ├── index.tsx                  # Homepage (main landing page)
│   ├── _app.tsx                   # App wrapper (GA, global styles)
│   ├── _document.tsx              # HTML document (fonts, lang)
│   ├── services/index.tsx         # Services detail page
│   ├── engagement-models.tsx      # Pricing/engagement page
│   ├── case-studies.tsx           # Social proof / case studies
│   └── api/
│       ├── contact.ts             # POST /api/contact
│       ├── consultation-booking.ts # POST /api/consultation-booking
│       └── sitemap.ts             # GET /sitemap.xml
│
├── components/
│   ├── Header.tsx                 # Sticky nav + mobile menu
│   ├── Hero.tsx                   # Above-fold hero section
│   ├── ProblemStatement.tsx       # 3-column pain points
│   ├── HubSpoke.tsx               # Nepal hub + global offices visual
│   ├── ServiceShowcase.tsx        # 4-service cards
│   ├── WhyArthavex.tsx            # 8 differentiator cards
│   ├── EngagementModels.tsx       # 3-model selector
│   ├── SocialProof.tsx            # Metrics + testimonials carousel
│   ├── FAQ.tsx                    # Accordion FAQ
│   ├── CTASection.tsx             # Final conversion section
│   ├── Footer.tsx                 # Full footer with links + offices
│   └── Form/
│       ├── ConsultationForm.tsx   # Full consultation request form
│       └── ContactForm.tsx        # Simple contact form
│
├── styles/
│   ├── globals.css                # Tailwind base + CSS variables
│   ├── layout.module.css          # CSS Modules grid/layout utilities
│   └── animations.css             # Scroll animations, keyframes
│
├── data/
│   ├── services.json              # Service metadata
│   ├── testimonials.json          # Client quotes
│   ├── faqs.json                  # FAQ content
│   └── metrics.json               # Key performance stats
│
├── public/
│   ├── icons/                     # SVG icons + favicon
│   ├── images/                    # Hero, client logos, testimonials
│   ├── robots.txt
│   └── manifest.json
│
├── next.config.js                 # Image optimization, headers, redirects
├── tailwind.config.js             # Brand colors, spacing, animations
├── tsconfig.json                  # Strict TypeScript
├── postcss.config.js
├── .env.local                     # Local dev secrets (never commit)
├── .env.production                # Production variable names (no values)
└── vercel.json                    # Vercel deployment config
```

---

## Environment Variables

Copy `.env.local` and fill in your values:

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Recommended | Google Analytics 4 ID |
| `NEXT_PUBLIC_CALENDLY_URL` | Yes | Calendly booking URL |
| `SENDGRID_API_KEY` | For email | SendGrid API key |
| `FROM_EMAIL` | For email | Sender address |
| `INTERNAL_NOTIFICATION_EMAIL` | For email | Where to receive leads |
| `SUPABASE_URL` | For bookings DB | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | For bookings DB | Supabase service key |
| `CALENDLY_API_KEY` | For bookings | Calendly v2 API key |
| `NEXT_PUBLIC_SITE_URL` | SEO | Canonical URL |

---

## Scripts

```bash
npm run dev         # Start development server (localhost:3000)
npm run build       # Production build
npm run start       # Start production server
npm run lint        # ESLint
npm run type-check  # TypeScript check (no emit)
```

---

## Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel login
vercel deploy
```

Or connect your GitHub repo in the [Vercel dashboard](https://vercel.com/new) — auto-deploys on every push to `main`.

Set all environment variables in **Vercel Dashboard → Project → Settings → Environment Variables**.

### Netlify

```bash
npm run build
# Deploy the `out/` folder or connect GitHub for CI/CD
```

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 14 | SSG/SSR, image optimization, routing |
| Language | TypeScript (strict) | Type safety across all components |
| Styling | Tailwind CSS 3 | Utility-first, no runtime overhead |
| Animation | Framer Motion | Declarative, performant animations |
| Forms | React Hook Form | Minimal re-renders, built-in validation |
| HTTP | Axios | Consistent error handling |
| Intersection | react-intersection-observer | Scroll-triggered animations |
| Hosting | Vercel | Zero-config Next.js deployment |

---

## Performance Targets

| Metric | Target | How |
|---|---|---|
| Lighthouse Performance | 90+ | next/image, dynamic imports, CSS purge |
| Lighthouse SEO | 95+ | Structured data, meta tags, sitemap |
| Lighthouse Accessibility | 90+ | Semantic HTML, ARIA, focus management |
| LCP | < 2.5s | Hero image preload, font preconnect |
| CLS | < 0.1 | Fixed image dimensions, no layout shifts |
| FID/INP | < 200ms | Minimal JS on first load, defer analytics |

---

## Adding Images

Replace placeholder references with real images in `/public/images/`:

- `hero-team.jpg` — 1920×1080px hero background (optional — site works without it)
- `og-image.jpg` — 1200×630px Open Graph image
- `client-logos/` — Client logo files (SVG preferred)
- `testimonial-photos/` — Square headshots (200×200px minimum)

---

## Customization

### Brand colors — `tailwind.config.js`
```js
colors: {
  primary: { DEFAULT: '#06B6D4' },  // Change this
  secondary: { DEFAULT: '#0F172A' }, // And this
}
```

### Content — `data/*.json`
All copy is in `/data` JSON files. Edit without touching components.

### Navigation — `components/Header.tsx`
Edit `navItems` array at the top of the file.

### Analytics — `.env.local`
Set `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX`

---

## License

Private — © 2024 ARTHAVEX Systems Pvt. Ltd. All rights reserved.
