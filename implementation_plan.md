# PennyWise — Fintech SaaS Landing Page

Build a modern, conversion-focused landing page for PennyWise, an AI-powered budgeting and expense tracking app targeting students, freelancers, and young professionals.

## Design System (from `design-tokens.tokens.json`)

The design tokens file provides a comprehensive Material Design 3-style token system. Here's how we'll map it to CSS:

### Color Palette (Primary Collection)

| Token | Hex | Usage |
|---|---|---|
| **Primary Key** | `#047de1` | Buttons, links, accents |
| Primary 90 | `#cde8fe` | Light container backgrounds |
| Primary 95 | `#e6f3ff` | Hero gradient tint |
| Primary 98 | `#f5faff` | Page background subtle wash |
| **Secondary Key** | `#5a7fa5` | Subheadlines, secondary elements |
| Secondary 90 | `#dee5ed` | Alternating section backgrounds |
| Secondary 95 | `#eff2f6` | Card hover states |
| **Tertiary Key** | `#33324f` | Dark text headings |
| Tertiary 14 | `#242424` | Primary body text |
| Tertiary 95 | `#efeff5` | Problem section background |
| **Neutral 15** | `#292424` | Footer background |
| Neutral 95 | `#f3f1f1` | Subtle card backgrounds |
| Neutral 98 | `#fafafa` | Page background |
| **Accent Key** | `#d005a4` | Highlights, badges, gradient accent |
| Accent 90 | `#fecdf3` | Accent container |
| **Success 40** | `#14b816` | Savings/positive indicators |

### Typography (Inter font family)

| Style | Size | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|
| Display Large | 60px | 500 | 64px | -0.6px |
| Display Medium | 48px | 500 | 52px | 0 |
| Display Small | 36px | 500 | 44px | 0 |
| Headline Large | 32px | 600 | 40px | -0.48px |
| Headline Medium | 28px | 600 | 36px | -0.336px |
| Headline Small | 24px | 500 | 32px | -0.24px |
| Title Large | 22px | 600 | 28px | -0.187px |
| Title Medium | 16px | 600 | 24px | -0.08px |
| Body Large | 16px | 500 | 24px | -0.152px |
| Body Medium | 14px | 500 | 20px | -0.133px |
| Label Large | 14px | 500 | 20px | -0.119px |

---

## Proposed Changes

### File Structure

```
PennyWise/
├── design-tokens.tokens.json   (existing — reference only)
├── index.html                  [NEW]
├── styles.css                  [NEW]
├── script.js                   [NEW]
└── assets/
    └── images/
        ├── hero-dashboard.webp     [NEW — generated]
        ├── favicon.svg             [NEW]
        └── og-image.webp           [NEW — generated]
```

---

### [NEW] [styles.css](file:///c:/Users/LENOVO/OneDrive/Desktop/PennyWise/styles.css) — Design System & All Styles

#### CSS Custom Properties (mapped from tokens)

```css
:root {
  /* Primary palette */
  --primary: #047de1;
  --primary-90: #cde8fe;
  --primary-95: #e6f3ff;
  --primary-98: #f5faff;
  --on-primary: #ffffff;

  /* Secondary */
  --secondary: #5a7fa5;
  --secondary-90: #dee5ed;
  --secondary-95: #eff2f6;

  /* Tertiary / Dark tones */
  --tertiary: #33324f;
  --tertiary-14: #242424;
  --tertiary-95: #efeff5;

  /* Neutral */
  --neutral-15: #292424;
  --neutral-95: #f3f1f1;
  --neutral-98: #fafafa;
  --neutral-100: #ffffff;

  /* Accent */
  --accent: #d005a4;
  --accent-90: #fecdf3;

  /* Feedback */
  --success: #14b816;
  --error: #fd2128;
  --warning: #e6dc23;

  /* Typography */
  --font-family: 'Inter', sans-serif;

  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
  --shadow-md: 0 4px 12px rgba(4,125,225,0.08), 0 2px 6px rgba(0,0,0,0.04);
  --shadow-lg: 0 12px 40px rgba(4,125,225,0.12), 0 4px 12px rgba(0,0,0,0.06);
  --shadow-hover: 0 16px 48px rgba(4,125,225,0.16), 0 6px 16px rgba(0,0,0,0.08);

  /* Borders */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-full: 9999px;
}
```

#### Sections styled

1. **Global reset & base** — Box-sizing, smooth scrolling, Inter font import
2. **Header / Navbar** — Sticky, glassmorphic backdrop-blur on scroll, logo + nav links + CTA
3. **Hero Section** — Full-viewport, gradient mesh background (`primary-95` → `white`), split layout (text left, dashboard mockup right), floating badge animation
4. **Problem Section** — Centered text, alternating background (`tertiary-95`), 3 pain-point cards with icons
5. **Features Section** — 2×2 responsive grid of rounded cards with icon, title, description; soft shadows; hover lift animation
6. **How It Works** — Horizontal 3-step flow with numbered badges, connector lines, icons
7. **Testimonials** — Carousel-style cards with avatar, quote, name/role, star rating
8. **Final CTA** — Bold gradient background (`primary` → `accent`), centered text, large CTA button with hover glow
9. **Footer** — Dark background (`neutral-15`), multi-column layout, social icons, copyright

#### Animations & Micro-interactions

- Scroll-triggered **fade-in-up** for all sections via Intersection Observer
- Button **ripple** and **glow** effects on hover
- Feature cards **lift** (translateY + shadow increase) on hover
- Hero dashboard **floating** subtle animation (translateY oscillation)
- Counter **count-up** animation for social proof numbers
- Smooth header **background transition** on scroll

---

### [NEW] [index.html](file:///c:/Users/LENOVO/OneDrive/Desktop/PennyWise/index.html) — Full Landing Page

#### SEO & Meta

- `<title>` PennyWise — AI-Powered Budgeting & Expense Tracking
- OpenGraph + Twitter meta tags
- Proper `<h1>` → `<h2>` → `<h3>` hierarchy
- Semantic HTML5: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`

#### Section Structure

**1. Header/Nav**
- Logo: "PennyWise" text with coin icon (SVG inline)
- Nav links: Features, How It Works, Testimonials
- CTA: "Start Free" button (primary)

**2. Hero Section** (`id="hero"`)
- Badge pill: "🤖 AI-Powered Finance" 
- `<h1>`: "Take Control of Your Money With PennyWise"
- `<p>`: "Track your spending, build smarter budgets, and grow your savings — all in one app."
- Primary CTA: "Start Free" → link
- Secondary CTA: "Learn More" → smooth scroll to features
- Social proof bar: "50K+ users • 4.9★ rating • $120M tracked"
- Right side: AI-generated dashboard mockup image

**3. Problem Section** (`id="problem"`)
- `<h2>`: "Managing Money Shouldn't Be This Hard"
- `<p>`: Supporting copy about budget struggles
- 3 pain-point cards with icons:
  - "Lost track of subscriptions piling up"
  - "No clear picture of where money goes"
  - "Savings goals feel impossible to reach"

**4. Features Section** (`id="features"`)
- `<h2>`: "Everything You Need to Master Your Money"
- 4 feature cards (2×2 grid):
  1. **Smart Expense Tracking** — Icon + description
  2. **AI Budget Recommendations** — Icon + description
  3. **Spending Analytics Dashboard** — Icon + description
  4. **Savings Goals Tracking** — Icon + description

**5. How It Works** (`id="how-it-works"`)
- `<h2>`: "Get Started in 3 Simple Steps"
- 3 numbered steps with icons:
  1. "Connect Your Accounts" — Bank link icon
  2. "Track Spending Automatically" — Chart icon
  3. "Get Smart Insights" — AI sparkle icon

**6. Testimonials** (`id="testimonials"`)
- `<h2>`: "Trusted by Thousands of Smart Savers"
- 3 testimonial cards:
  1. **Sarah K.**, Freelance Designer — "PennyWise helped me save $3,200 in 6 months..."
  2. **James M.**, College Student — "Finally a budgeting app that actually makes sense..."
  3. **Priya R.**, Marketing Manager — "The AI insights showed me I was overspending on..."

**7. Final CTA** (`id="cta"`)
- `<h2>`: "Start Managing Your Money Smarter Today"
- `<p>`: "Join 50,000+ users already taking control of their finances."
- Button: "Start Free With PennyWise"

**8. Footer** (`id="footer"`)
- 4-column layout: Product, Company, Resources, Legal
- Social media icons (Twitter/X, LinkedIn, Instagram, GitHub)
- Copyright line

---

### [NEW] [script.js](file:///c:/Users/LENOVO/OneDrive/Desktop/PennyWise/script.js) — Interactivity

- **Scroll-triggered animations**: Intersection Observer for fade-in-up on sections
- **Sticky header**: Add/remove `.scrolled` class for glassmorphic effect
- **Smooth scroll**: Nav links scroll to anchored sections
- **Mobile menu**: Hamburger toggle for responsive nav
- **Count-up animation**: Animate social proof numbers on scroll into view

---

### Generated Images

Two images will be generated using the `generate_image` tool:

1. **`hero-dashboard.webp`** — A clean, modern PennyWise app dashboard mockup showing:
   - Budget overview with circular progress charts
   - Recent transactions list
   - Savings goal progress bars
   - Blue/white color scheme matching primary palette
   
2. **`og-image.webp`** — OpenGraph social sharing card

---

## User Review Required

> [!IMPORTANT]
> **Color scheme**: I'm using the **Primitive Color Collection** primary palette from the tokens file (`#047de1` blue) as the primary brand color, with `#d005a4` (accent magenta) as the gradient accent. Does this match your intended brand direction, or should I use the Health Color Collection (`#2f80ed` blue) instead?

> [!IMPORTANT]
> **Light mode only**: The plan implements a light-mode landing page. The tokens file has both light and dark role mappings — should I add a dark mode toggle?

---

## Verification Plan

### Automated Tests
1. Open the page with the browser tool and verify:
   - All 7 sections render correctly
   - Header is sticky and glassmorphic on scroll
   - Feature cards are responsive (2×2 desktop → 1-column mobile)
   - CTA buttons are visible and styled
   - Smooth scroll navigation works
   - Mobile hamburger menu toggles
2. Resize browser to mobile viewport (375px) and verify responsive layout

### Manual Verification
- Visual review of typography against design token specs
- Color matching against the token hex values
- Performance check (page load, animation smoothness)
