# ARTHAVEX Component Documentation

All components live in `/components`. Each is a standalone React component with TypeScript.

---

## Header

**File:** `components/Header.tsx`

Sticky navigation header with mobile hamburger menu.

| Behavior | Detail |
|---|---|
| Sticky | Becomes opaque with backdrop blur after 20px scroll |
| Mobile | Hamburger menu with `AnimatePresence` slide animation |
| Active state | Hash-based active link highlighting |
| CTA | Always-visible "Schedule Free Consultation" button |

**No props** — nav items and CTA text are defined inline as constants.
To change nav items, edit the `navItems` array at the top of the file.

---

## Hero

**File:** `components/Hero.tsx`

Full-viewport above-fold section with headline, stats bar, and CTAs.

**No props** — all content is inline. To update:
- Headline: line 57–62
- Stats: `stats` array (line 13)
- Trust badges: `trustBadges` array (line 19)
- CTA URLs: Calendly URL on line 92

---

## ProblemStatement

**File:** `components/ProblemStatement.tsx`

3-column pain-point cards. Content defined in `problems` array (line 4).
Uses `react-intersection-observer` for scroll-triggered animation.

---

## HubSpoke

**File:** `components/HubSpoke.tsx`

Visual hub-spoke diagram (Nepal center + 6 global spokes) with animated SVG connectors.
Spoke positions are calculated from angles in the `spokes` array.

To add/remove spokes, edit the `spokes` array — angles are in degrees (0–360).

---

## ServiceShowcase

**File:** `components/ServiceShowcase.tsx`

4 service cards in a 2×2 grid. Content defined in `services` array.

| Prop behavior | Detail |
|---|---|
| Hover | Card lifts (`-translate-y-1`) and adds glow shadow |
| Highlighted | First card gets "Most Popular" badge and ring border |
| CTA | Links to `/services#[service-id]` anchor |

---

## WhyArthavex

**File:** `components/WhyArthavex.tsx`

8-column differentiator grid. Content in `differentiators` array (line 4).
Each item shows: icon, stat, title, description, evidence line.

---

## EngagementModels

**File:** `components/EngagementModels.tsx`

3-model selector with interactive highlight state.
Clicking a card activates it (highlight border + button style change).

---

## SocialProof

**File:** `components/SocialProof.tsx`

Animated metrics with count-up effect + auto-rotating testimonials carousel.

**`useCountUp` hook** — custom hook inside file that animates numeric values from 0 to target.
Testimonials auto-rotate every 6 seconds. Click dots to navigate manually.

---

## FAQ

**File:** `components/FAQ.tsx`

Accordion FAQ with smooth height animation using `AnimatePresence`.
Each `FAQItem` manages its own open/closed state.

To change FAQs, edit the `faqs` array at the top of the file, or import from `data/faqs.json`.

---

## CTASection

**File:** `components/CTASection.tsx`

Final conversion section. Benefits checklist, two CTA buttons (Calendly + email).
No props — content is inline.

---

## Footer

**File:** `components/Footer.tsx`

Full footer: brand + tagline, service links, company links, office locations, compliance badges, legal links.

To update:
- Office locations: `offices` array (line 29)
- Nav links: `services`, `company`, `legal` arrays

---

## Form / ConsultationForm

**File:** `components/Form/ConsultationForm.tsx`

Full consultation request form with 6 fields.

| Prop | Type | Default | Description |
|---|---|---|---|
| `onSuccess` | `() => void` | `undefined` | Called after successful submission |
| `className` | `string` | `''` | Additional CSS classes |

**Validation:**
- `name` — required, min 2 chars
- `email` — required, valid email format
- `company` — required
- `role` — required (select)
- `challenge` — required, min 20 chars
- `phone`, `service` — optional

**States:** `idle` → `loading` → `success` or `error`
On success shows thank-you screen with ticketId.

---

## Form / ContactForm

**File:** `components/Form/ContactForm.tsx`

Simplified 4-field contact form (name, email, subject, message).

| Prop | Type | Default |
|---|---|---|
| `onSuccess` | `() => void` | `undefined` |
| `className` | `string` | `''` |

---

## Shared CSS Classes (from globals.css)

| Class | Usage |
|---|---|
| `.btn-primary` | Standard primary CTA button |
| `.btn-primary-lg` | Large primary CTA button |
| `.btn-secondary` | Outlined secondary button |
| `.btn-secondary-lg` | Large outlined button |
| `.btn-ghost` | Text-only nav button |
| `.btn-white` | White button (for dark backgrounds) |
| `.card` | Base card styling |
| `.card-hover` | Card with hover lift effect |
| `.form-input` | Form field base style |
| `.form-label` | Form label style |
| `.form-error` | Validation error message |
| `.badge-primary` | Cyan badge pill |
| `.section-eyebrow` | Small uppercase label above headings |
| `.section-title` | Large section heading |
| `.section-subtitle` | Muted subtitle text |
| `.text-gradient` | Cyan gradient text |
| `.container-custom` | Max-width centered container |
| `.section-padding` | Standard vertical section padding |
| `.metric-value` | Large gradient stat number |
| `.metric-label` | Small uppercase stat label |
| `.grid-pattern` | CSS grid background pattern |
| `.pulse-glow` | Animated cyan glow on buttons |
| `.float` | Gentle floating animation |
| `.spin` | Rotation animation (loading) |
