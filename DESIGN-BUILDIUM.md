# DESIGN-BUILDIUM.md — Property Management Software Website Design Spec
> Design system + full page blueprint extracted from Buildium.com (all-in-one property management SaaS).
> Use this document to build a clone-style marketing site in the same design language.
> Implement EVERY section listed, in the exact order given. Nothing is optional.

---

## 1. BRAND PERSONALITY

- **Vibe:** Trustworthy, established B2B SaaS. Practical, operations-focused, conversion-heavy. Less flashy than AI-startup sites — more "reliable business tool".
- **Positioning angle:** All-in-one automation + purpose-built tools ("Built to Keep You Ahead of What's Next", "run on autopilot").
- **Tone of copy:** Benefit-first, plainspoken, checklist-driven. Lots of proof: support stats (95% satisfaction, 85% first-call resolution), unit counts in testimonials ("12,000+ Units"), review-site badges (G2, Capterra).
- **Visual style:** Clean white base with light gray alternating bands, ONE strong brand accent color (fresh green) used for CTAs and highlights, dark slate headings, big product screenshots (dashboard + mobile app combo), simple flat illustrations and line icons, rounded cards, **lead-capture form embedded directly on the homepage** (conversion-first layout), horizontal feature tab bar, and a very large multi-category FAQ for SEO.

---

## 2. COLOR SYSTEM

```css
:root {
  /* Core */
  --green-500: #62BB46;   /* PRIMARY brand green — CTAs, highlights, icons */
  --green-600: #4EA636;   /* hover */
  --green-100: #EAF6E4;   /* light green tint bg, badges */
  --slate-900: #22303E;   /* headings, dark sections, footer */
  --slate-700: #3C4A59;   /* secondary dark */

  --white:    #FFFFFF;
  --gray-50:  #F5F7F9;    /* alternating light section bg */
  --gray-100: #ECEFF3;    /* card/tab inactive bg */

  /* Secondary accent (use sparingly) */
  --teal-500: #17A2B8;    /* links variant, small accents */
  --purple-500:#6C4BB4;   /* optional accent for badges/illustrations */

  /* Text */
  --text-primary:   #22303E;
  --text-secondary: #5A6B7B;
  --text-on-dark:   #FFFFFF;
  --text-muted-dark:#AEBCC9;

  /* Support */
  --yellow-400: #FFC93C;  /* star ratings */
  --border:     #E2E8EE;
  --shadow-card: 0 8px 28px rgba(34, 48, 62, 0.10);
}
```

**Usage rules**
- Primary CTA = solid `--green-500`, white bold text, 8–10px radius (slightly squared, not full pill — feels "enterprise"), UPPERCASE or Title Case.
- Secondary CTA = outlined slate/green or plain text link with `›` arrow.
- Section rhythm: **White → Gray-50 → White → Slate-900 (proof band) → White** …
- Green appears in: buttons, checklist ticks, active tab underline, small icons, link arrows.
- Dark slate sections used for high-trust moments (support stats, final CTA).

---

## 3. TYPOGRAPHY

- **Font family:** Corporate-friendly humanist sans — use `"Source Sans 3"` or `"Open Sans"` (Google Fonts); fallback `"Inter", system-ui, sans-serif`.
- **Weights:** 400 (body), 600 (subheads/nav), 700 (headings).

| Token | Desktop | Mobile | Weight | Notes |
|---|---|---|---|---|
| `kicker / h1-eyebrow` | 16–18px | 14px | 700 | UPPERCASE, letter-spacing 0.15em, gray or green — sits ABOVE the main headline (e.g. "PROPERTY MANAGEMENT SOFTWARE") |
| `display / h1` | 46–54px | 30–34px | 700 | dark slate, line-height 1.15 |
| `h2` | 34–40px | 26–28px | 700 | section titles |
| `h3` | 22–24px | 18–20px | 700 | feature/card titles |
| `body-lg` | 18px | 16px | 400 | hero subtext |
| `body` | 16px | 15px | 400 | line-height 1.6 |
| `button` | 15px | 14px | 700 | UPPERCASE primary CTAs |
| `stat-number` | 40–56px | 30px | 700 | "95%", "85%", green or white-on-dark |

**Signature pattern:** hero uses a **small uppercase kicker line + big H2-style headline** stacked (kicker names the category, headline sells the benefit).

---

## 4. LAYOUT & SPACING

- **Container:** 1200px max, centered, 24px side padding (16px mobile).
- **Section padding:** 80–100px desktop, 48–56px mobile (denser than typical startup sites — more content per screen).
- **Radius:** cards 12–16px; screenshots 10–12px; buttons 8–10px.
- **Shadows:** soft slate-tinted (`--shadow-card`); screenshots float with light shadow, often dashboard + phone mockup combined in one composition.
- **Decorative:** minimal — flat spot illustrations, thin divider `<hr>` lines between some sections, simple line icons in green. No heavy gradients or blobs.

---

## 5. TOP BANNER + NAVBAR

**(a) Promo banner (above navbar, dismissible ✕):**
- Slim bar: small thumbnail + tag "FREE PLAYBOOK" + resource title + [Download Now] button. Light bg or green tint.

**(b) Utility row (thin, above main nav, right-aligned):**
- "Schedule a Demo" · "Sign In" — small text links.

**(c) Main navbar (white, sticky, shadow on scroll):**
1. Logo (left).
2. Menu:
   - **Platform** ▾ — **3-column mega menu:**
     - Col 1 "Platform Capabilities": Intuitive AI, Automation, Customization, Business Operations, Leasing, Accounting & Payments, Resident Experience, Marketing, Business Performance.
     - Col 2 "Key Features" (each link = bold title + one-line gray description): Property Accounting, Collect Rent Online, Maintenance Requests, 1099 e-Filing, Resident Center, Listing Syndication, Tenant Screening, Free Website, Online Leasing, Marketplace, Open API, Maintenance Contact Center.
     - Col 3 "Customer Success": Help Hub, Onboarding, Rewards, Customer Care, Data Security, Resources, Customer Stories, All Features.
   - **Portfolios** ▾ — simple dropdown list: Residential, Community Associations, Mixed-Use, Single Family, Multifamily, Commercial, Student Housing, Enterprise.
   - **Pricing** (plain link)
   - **Resources** ▾ — All Resources, Annual Industry Report, Customer Stories, Industry Research, Academy, Help Hub (`NEW` badge).
3. Right: **[Buy Now]** outlined button + **[Free Trial]** solid green button.

**Behavior:** hover mega menus, 150ms fade; mobile hamburger accordion; sticky.

---

## 6. PAGE SECTIONS — FULL BLUEPRINT (implement ALL, in order)

### SECTION 1 — HERO (white bg, 2-col)
- Left column:
  - Kicker (uppercase, tracked): "PROPERTY MANAGEMENT SOFTWARE" (adapt to your product category).
  - H1: "Built to Keep You Ahead of What's Next" style — short forward-looking promise.
  - Sub: one sentence listing core jobs "on autopilot" + AI angle ("…AI built to expand your business, not your workload").
  - CTA row: [FREE TRIAL] green + [WATCH DEMO] outlined.
- Right column: **composite product shot** — desktop dashboard screenshot with mobile app screen overlapping it, soft shadow.

### SECTION 2 — INLINE FREE-TRIAL FORM (gray-50 bg) ⭐ signature conversion section
- Centered H2: "Start your free trial today".
- Sub: "It takes just 30 seconds. No credit card required. Use sample data…"
- **Embedded lead form** (2-col grid of fields on desktop): Name, Email, Phone, Company, Units/size dropdown + [Start Free Trial] green button.
- Tiny consent line below with Terms/Privacy links.
- Form card: white, radius 16px, shadow, generous padding.

### SECTION 3 — THREE PILLARS (white bg)
- H2: "More intelligence. More automation. More flexibility."
- Intro paragraph (2–3 lines) tying pillars together ("agentic AI that scales… automation that runs quietly… customization that adapts…").
- **3 cards** row (icon top, H3, 1–2 lines, "Learn More ›" green link):
  - Intuitive AI · Advanced Automation · Flexible Customization.

### SECTION 4 — FEATURE TAB SHOWCASE (gray-50 bg) ⭐ signature section
- H2 centered: "Every feature. All in one platform."
- **Horizontal tab bar** (7 tabs, green underline on active, scrollable on mobile):
  `Accounting · Payments · Leasing · Maintenance · Screening · Mobile Apps · Integrations`
- Each tab panel = 2-col (text left, illustration/screenshot right):
  - H3 feature title + short paragraph + **3 checklist bullets** (green ✓) + [View X Features] outlined button.
  - Panels (write in this pattern):
    1. **Accounting** — purpose-built workflows; bullets: auto bank reconciliation, tax e-filing in minutes, property-specific reporting.
    2. **Payments** — automate rent/owner/vendor payments; bullets: ACH & card, auto bank transfers, optional fees as revenue.
    3. **Leasing** — fill vacancies fast; bullets: one-touch listing syndication, online applications + screening, 100% paperless leasing.
    4. **Maintenance** — efficiency per work order; bullets: 24/7 status tracking, recurring tasks, integrated invoicing.
    5. **Screening** — smarter decisions; bullets: instant credit/criminal/eviction reports, custom criteria per property, fast applicant workflow.
    6. **Mobile Apps** — smoothest experience; bullets: top-rated manager + resident apps, on-the-go responses, self-service portal.
    7. **Integrations** — expand your stack; bullets: proven partner apps, pay-as-you-go, one-click connection.
- Below tabs, centered CTA row: [Start a Free Trial] + [View All Features].

### SECTION 5 — PORTFOLIO TYPES ICON ROW (white bg)
- H2: "Made for mixed portfolios".
- **5 icon tiles** in a row (icon + label, each clickable): Single Family · Small Multifamily · Community Association · Student Housing · Commercial.
- Simple flat icons, hover lift. Thin divider lines above/below the section.

### SECTION 6 — TESTIMONIAL SLIDER (gray-50 bg)
- H2: "Here's what people are saying about [Product]" + [Explore Customer Stories] link.
- **Quote carousel** (1 large card visible, arrows/dots): long quote + name + **unit-count badge** ("12,000+ Units") + role + company. 3+ slides.
- Card: white, big quotation styling, radius 16px.

### SECTION 7 — CUSTOMER SUPPORT PROOF (slate-900 dark bg, 2-col) ⭐ trust section
- Left: **giant stat** `95%` + label "Customer Support Satisfaction Rating" (white/green on dark).
- Right: H2 "Success is our middle name (literally)" + paragraph + **3 proof bullets**:
  - Reliable **live phone support** in minutes (not hours)
  - 85% of support calls resolved on the first call
  - 34% increase in support staffing since [year]
- CTA links: [Customer Care] [Onboarding].
- Optional support-team photo.

### SECTION 8 — MARKETPLACE / INTEGRATIONS (white bg)
- H2: "Need an app? Add it in a snap."
- Paragraph: on-demand access to 50+ tools & integrations from leading partners.
- **Partner logo grid** (8–12 grayscale logos) with label "Select integrations:".
- CTA: [Discover Marketplace].

### SECTION 9 — MEGA FAQ (gray-50 bg) ⭐ SEO section
- H2: "Frequently Asked Questions".
- **Category tab bar above the accordion:** `Basics · Company · Pricing · Features · Compare`.
- Each category = accordion list (5–8 questions each, single-open, +/− icons). Question patterns to replicate with original answers:
  - Basics: What is [category] software? / What is [Product] & who is it for? / Why use it? / What does it do? / What benefits? / What property types? / Suitable for individuals & companies?
  - Company: When did [Product] launch? / Is it a good company? / How long in business? / Is support available?
  - Pricing: How much does it cost? (list 3 plans w/ starting prices) / Is there a free trial?
  - Features: What's included? / Custom options? / Screening? / Expense tracking? / Maintenance handling? / How to get a demo?
  - Compare: What's the best software? / How often to evaluate tools? / What factors to consider? / Integrations possible?
- Answers 2–4 short paragraphs, internal links inside answers (SEO-style).

### SECTION 10 — FINAL CTA (white or green-tint bg, centered)
- H2: "Start your free trial today" + sub "30 seconds. No credit card required…"
- [Start Free Trial] green button.

### SECTION 11 — STICKY/FLOATING DEMO WIDGET (bottom-right)
- Small floating card: calendar icon + "Your Demo is just two steps away!" + [Schedule a Demo] mini button + close ✕. Appears after scroll, session-dismissible.

### SECTION 12 — FOOTER (slate-900 dark bg)
- **Top row:** logo + two CTAs ([Take a Tour] outlined, [Start My Free Trial] green).
- **Newsletter block:** "Join our blog newsletter…" + email input + [Subscribe].
- **2 link columns:**
  1. Features · Pricing · Blog · Resources · Customer Stories · Academy · Knowledge Base
  2. Careers · Integrations · Affiliate Program · Referral Program · Partner with Us · Product Research · Sitemap
- **Review badges row:** G2, Capterra (star rating), Software Advice, SourceForge badges.
- **Contact block:** phone + HQ address.
- **Bottom bar:** © line with company name · Website Terms · Privacy Policy · Subscriber Center · Cookie Settings · DMCA.
- **Social icons:** Facebook, LinkedIn, Instagram, Twitter/X.
- Mobile: columns → accordions.

---

## 7. COMPONENTS LIBRARY (reusable)

| Component | Spec |
|---|---|
| `Button.primary` | Solid green-500, white 700 text, radius 8–10px, padding 14px 28px, hover darken |
| `Button.outline` | 2px slate/green border, transparent bg |
| `Link.arrow` | Green text + `›` suffix, underline on hover |
| `Kicker` | Uppercase tracked mini-heading above H1/H2 |
| `Checklist` | Green ✓ circle icon + 15–16px text, 12px gap |
| `Tabs.underline` | Horizontal bar, active = green 3px underline + bold, scrollable overflow on mobile |
| `Card.pillar` | Icon top, H3, text, arrow link; white, shadow, hover lift |
| `QuoteSlider` | Single large quote card carousel + unit-count badge pill |
| `StatBig` | 40–56px number + label (used on dark trust band) |
| `LeadForm` | 2-col field grid, white card, consent microcopy, single green submit |
| `FAQ.tabbed` | Category tabs + accordions, +/− toggles, single-open per category |
| `LogoGrid` | Grayscale partner/review logos |
| `PromoBanner` | Dismissible top strip w/ thumbnail + CTA |
| `FloatingDemoWidget` | Bottom-corner sticky card w/ CTA + close |
| `MegaMenu.columns` | 3-col: plain links col + described-links col + secondary links col |

---

## 8. INTERACTIONS & ANIMATION

- Conservative motion (enterprise feel): fade-in only, 300ms; no bouncy effects.
- Sticky navbar + shadow after scroll; promo banner dismiss persists in-session.
- Feature tabs: instant or 200ms crossfade panel switch.
- Testimonial slider: manual arrows + dots, optional 8s autoplay.
- FAQ accordions: 200ms height animation.
- Floating demo widget: slides up after 40% scroll.
- Respect `prefers-reduced-motion`.

## 9. RESPONSIVE RULES

- Breakpoints: 1200 / 992 / 768 / 480.
- Hero 2-col → stacked (text first) below 992; composite screenshot scales down.
- Lead form fields 2-col → 1-col below 768.
- Feature tab bar → horizontal scroll with edge fade; panels stack text-then-image.
- Portfolio icon row 5 → 3 → 2 wrap.
- FAQ category tabs → dropdown select on mobile (optional) or scrollable pills.
- Footer columns → accordions below 768; CTAs full-width mobile.

## 10. ASSET NOTES

- **Do NOT copy Buildium's logo, screenshots, photos, exact copy, or partner/review badges.** Recreate the style: original headlines in the same practical voice, own dashboard/phone mockups, placeholder partner logos, generic review-style badges ("Rated 4.5★" custom badge art).
- Illustrations: simple flat spot illustrations (people + UI elements) in brand green/slate palette.
- Icons: consistent 2px-stroke line icons, green.

## 11. TECH DEFAULTS

- Semantic HTML5, CSS variables from Section 2, Google Font preloaded, vanilla JS for tabs/accordion/slider (no heavy libs needed), lazy-load below-fold images (.webp), Lighthouse 90+, full a11y (aria-selected on tabs, aria-expanded on accordions, labeled form fields, AA contrast on dark sections), FAQ section output with FAQPage schema.org JSON-LD for SEO.
