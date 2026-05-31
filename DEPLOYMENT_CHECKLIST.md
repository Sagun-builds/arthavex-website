# ARTHAVEX Systems — Pre-Launch Deployment Checklist

Complete every item before pushing to production.

---

## Phase 1: Local Build Verification

- [ ] `npm install` completes without errors
- [ ] `npm run type-check` passes with zero TypeScript errors
- [ ] `npm run lint` passes with zero ESLint errors
- [ ] `npm run build` completes successfully
- [ ] `npm run start` serves the production build at localhost:3000
- [ ] All 4 pages load without console errors: `/`, `/services`, `/engagement-models`, `/case-studies`
- [ ] Both API routes respond correctly (test with Postman or curl):
  - `POST /api/contact` returns `{ success: true, ticketId: "..." }`
  - `POST /api/consultation-booking` returns `{ success: true, bookingId: "..." }`
- [ ] `/api/sitemap` returns valid XML

---

## Phase 2: Content Review

- [ ] Hero headline matches approved copy
- [ ] All CTA buttons point to correct Calendly URL (`https://calendly.com/arthavex`)
- [ ] Email address `hello@arthavex.com` appears correctly in Footer and CTASection
- [ ] Company email in `.env.production` is set correctly
- [ ] `NEXT_PUBLIC_SITE_URL` is set to `https://arthavex.com`
- [ ] All testimonial names/companies are approved for publication
- [ ] FAQ answers reviewed by legal/compliance
- [ ] Pricing in EngagementModels reviewed and approved
- [ ] Case study client names approved for publication

---

## Phase 3: SEO

- [ ] `<title>` tag is correct on all pages (check browser tab)
- [ ] `<meta name="description">` is unique and under 160 chars on each page
- [ ] Open Graph image (`/public/images/og-image.jpg`) exists and is 1200×630px
- [ ] Canonical URLs correct (`https://arthavex.com`, `/services`, etc.)
- [ ] Structured data JSON-LD validates at [schema.org/validator](https://validator.schema.org)
- [ ] `robots.txt` allows crawling of all public pages
- [ ] Sitemap accessible at `https://arthavex.com/sitemap.xml`
- [ ] Google Analytics ID set in `.env.production`

---

## Phase 4: Images & Assets

- [ ] `/public/icons/favicon.svg` displays correctly in browser tab
- [ ] `/public/images/og-image.jpg` exists (1200×630px)
- [ ] All images use `next/image` with explicit `width` and `height`
- [ ] No broken image links (check Network tab in DevTools)
- [ ] Hero background renders on mobile (375px)

---

## Phase 5: Forms & API

- [ ] Consultation form submits successfully (test end-to-end)
- [ ] Email notification received at `INTERNAL_NOTIFICATION_EMAIL`
- [ ] Confirmation email received at test address
- [ ] Form validation works: required fields, email format
- [ ] Error state displays correctly when API fails (disconnect from internet and test)
- [ ] Rate limiting / bot protection considered (add Cloudflare or similar)
- [ ] All form `aria-label` attributes correct for screen readers

---

## Phase 6: Responsive Design

- [ ] 375px (iPhone SE) — all sections readable, no horizontal scroll
- [ ] 768px (iPad) — two-column layouts display correctly
- [ ] 1024px (laptop) — desktop layouts activate
- [ ] 1440px (desktop) — max-width container correct, no excessive whitespace
- [ ] Mobile hamburger menu opens/closes smoothly
- [ ] All CTA buttons minimum 48px touch target height
- [ ] Font size minimum 16px on all body text (no zoom on iOS)
- [ ] Forms are usable on mobile keyboard (no input obscured by virtual keyboard)

---

## Phase 7: Performance

- [ ] Run Lighthouse on `/` — target scores: Performance 90+, SEO 95+, Accessibility 90+
- [ ] Run Lighthouse on mobile — target: Performance 85+
- [ ] LCP < 2.5 seconds on 4G throttled
- [ ] No render-blocking resources
- [ ] Google Fonts preconnected in `_document.tsx`
- [ ] `next/image` used for all images (WebP serving verified)
- [ ] Bundle analyzer check: `ANALYZE=true npm run build` — no unexpectedly large chunks

---

## Phase 8: Security

- [ ] Security headers present: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`
- [ ] HSTS header set for production
- [ ] No secrets in `git log` or committed `.env` files
- [ ] API routes validate and sanitize all user inputs
- [ ] No SQL injection vectors (no raw database queries from user input)
- [ ] CORS not open to all origins on API routes
- [ ] External links use `rel="noopener noreferrer"`

---

## Phase 9: Deployment

- [ ] All environment variables set in Vercel/Netlify dashboard (not in code)
- [ ] `NEXT_PUBLIC_SITE_URL` = `https://arthavex.com`
- [ ] Custom domain connected and SSL certificate issued
- [ ] `www.arthavex.com` redirects to `arthavex.com` (or vice versa — be consistent)
- [ ] Preview deployment tested on staging URL before promoting to production
- [ ] `vercel.json` / `netlify.toml` config reviewed

---

## Phase 10: Post-Launch

- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools
- [ ] Verify Google Analytics is recording sessions
- [ ] Set up uptime monitoring (UptimeRobot, Better Uptime, or Vercel Analytics)
- [ ] Test contact form one final time on live URL
- [ ] Test consultation booking on live URL
- [ ] Share staging URL with stakeholders for final approval
- [ ] Announce launch

---

## KPI Baselines to Capture on Launch Day

Record these from Google Analytics on day 1 as your baseline:

| KPI | Target | Actual (Day 1) |
|---|---|---|
| Page load time | < 3 seconds | |
| Bounce rate | < 40% | |
| Avg session duration | > 2 min | |
| CTA click-through rate | > 5% | |
| Form completion rate | > 20% | |
| Consultations booked/week | 3-5 | |

---

*Last updated: 2026-05-29*
