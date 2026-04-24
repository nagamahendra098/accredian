# Accredian Enterprise — Partial Clone

A responsive Next.js landing page cloning the key sections of [enterprise.accredian.com](https://enterprise.accredian.com), built as part of the Full Stack Developer Intern assignment.

---

## Live Demo

> **[https://accredian-enterprise.vercel.app](https://accredian-enterprise.vercel.app)**  
> *(Replace with your Vercel URL after deploying)*

---

## GitHub Repository

> **[https://github.com/YOUR_USERNAME/accredian-enterprise](https://github.com/YOUR_USERNAME/accredian-enterprise)**  
> *(Replace with your repo URL)*

---

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm

### Run locally

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/accredian-enterprise.git
cd accredian-enterprise

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev

# 4. Open in browser
# http://localhost:3000
```

### Build for production

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
# Install Vercel CLI (if not already)
npm i -g vercel

# Deploy
vercel
```

Or connect the GitHub repo directly in the [Vercel dashboard](https://vercel.com/dashboard) — it auto-detects Next.js.

---

## Project Structure

```
accredian-enterprise/
├── app/
│   ├── layout.js          # Root layout — fonts (Sora + DM Sans), metadata
│   ├── page.js            # Landing page — assembles all section components
│   ├── globals.css        # CSS variables, Tailwind base, global resets
│   └── api/
│       └── leads/
│           └── route.js   # POST /api/leads — lead capture API (BONUS)
├── components/
│   ├── Navbar.jsx         # Sticky top nav, mobile hamburger
│   ├── Hero.jsx           # Hero headline + CTA + live dashboard card
│   ├── Hero.module.css    # Scoped styles for Hero (CSS Modules)
│   ├── StatsStrip.jsx     # 4 KPI stat blocks
│   ├── Features.jsx       # 6-card platform feature grid
│   ├── HowItWorks.jsx     # 4-step process + mock analytics dashboard
│   ├── Programs.jsx       # 4-card program catalog
│   ├── Partners.jsx       # Academic partner pill strip
│   ├── Testimonials.jsx   # 3 customer testimonial cards
│   ├── LeadForm.jsx       # Lead capture form with validation (BONUS)
│   └── Footer.jsx         # Footer with brand + link columns
├── lib/
│   └── data.js            # Centralised mock data (stats, programs, testimonials)
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── .gitignore
```

---

## Sections Built

| # | Section | Description |
|---|---------|-------------|
| 1 | **Navbar** | Sticky nav with smooth-scroll links and mobile hamburger menu |
| 2 | **Hero** | Headline, sub-copy, CTA buttons, animated progress-bar dashboard card |
| 3 | **Stats Strip** | 50K+ learners, 200+ clients, 94% completion, 40% productivity gain |
| 4 | **Platform Features** | 6-card grid (certifications, analytics, mentorship, cohorts, custom curriculum, adaptive AI) |
| 5 | **How It Works** | 4-step process with a live-style learning analytics dashboard visual |
| 6 | **Program Catalog** | 4 program cards (Data & AI, Leadership, Product, Finance) |
| 7 | **Academic Partners** | Partner pill strip (IIT Kanpur, IIT Guwahati, IIMs, XLRI, SP Jain) |
| 8 | **Testimonials** | 3 customer quotes (CHRO Infosys, VP Juspay, Head L&D Razorpay) |
| 9 | **Lead Capture Form** | ✅ BONUS — 8-field form with validation, calls `/api/leads` |
| 10 | **Footer** | Brand description, link columns (Platform / Programs / Company), copyright |

---

## Approach Taken

### Architecture
- **Next.js App Router** (Next 14) — using the `app/` directory with Server Components by default, `'use client'` only where interactivity is needed (Navbar scroll state, LeadForm state).
- **CSS Modules + inline styles** — scoped CSS Modules for the Hero section, inline styles elsewhere for self-contained components. Tailwind used for utility classes in responsive breakpoints.
- **Component-per-section** — each page section is an isolated, reusable component. Data lives in `lib/data.js` so it can be swapped for a real CMS fetch without touching component logic.
- **API route** — `/app/api/leads/route.js` handles POST validation and storage. Uses an in-memory array during development; the file includes clear comments on where to plug in Supabase, PlanetScale, or MongoDB.

### Design Decisions
- **Font pairing**: Sora (headings) + DM Sans (body) — matches the editorial yet professional feel of the original site.
- **Color system**: CSS variables (`--navy`, `--blue`, `--teal`) defined in `globals.css` and reused across all components, making theming a single-file change.
- **Responsive**: CSS Grid with `auto-fit` / `minmax` handles most column collapses without needing breakpoints.
- **No pixel-perfect copy** — the layout and structure follow the reference site; the visual design is a clean reinterpretation rather than a copy.

---

## AI Usage Explanation

This project was built with **Claude (Anthropic)** as the primary AI tool.

### Where AI helped

| Area | How AI was used |
|------|----------------|
| **Scaffolding** | Generated the full component file structure, `package.json`, config files, and `globals.css` in one pass |
| **Component code** | All JSX components (Hero, Features, HowItWorks, etc.) were first-drafted by Claude |
| **API route** | `route.js` validation logic and REST response format were scaffolded by Claude |
| **CSS variables** | The color system and CSS variable naming convention were suggested by Claude |
| **README** | This README was drafted by Claude and reviewed/amended manually |

### What was modified manually

- **Content accuracy** — all text copy (program names, partner names, testimonial quotes, KPI numbers) was cross-referenced against public Accredian content and corrected where AI hallucinated details
- **Layout adjustments** — the `auto-fit minmax` grid breakpoints were tuned manually after checking the rendered output
- **Form UX** — error state colors, inline validation logic, and the success state UI were refined manually for better UX
- **API route** — added the `GET /api/leads` endpoint, the UUID generation, and the production-readiness comments manually
- **Component composition** — the final `page.js` section ordering was decided manually after reviewing the reference site

---

## Improvements With More Time

1. **Real database** — replace the in-memory leads store with Supabase (free tier, perfect for this use case) and add a `/admin/leads` protected dashboard
2. **Animations** — add Framer Motion scroll-triggered reveals for each section, and animate the progress bars in the Hero card using an IntersectionObserver
3. **CMS integration** — move programs, testimonials, and partner data to Contentful or Sanity so non-devs can update content
4. **Form enhancements** — add a multi-step wizard (Company info → Team info → Goals), real-time email validation, and a confirmation email via Resend
5. **Accessibility** — add `aria-label` attributes, keyboard-nav testing, and WCAG 2.1 AA contrast audit
6. **SEO** — add structured data (Organization, FAQPage JSON-LD), Open Graph images, and sitemap
7. **Analytics** — add Vercel Analytics + a custom event for form submissions
8. **Testing** — add Playwright end-to-end tests for the form flow and Jest unit tests for the API route validation

---

## Tech Stack

| Technology | Usage |
|------------|-------|
| Next.js 14 (App Router) | Framework |
| React 18 | UI library |
| Tailwind CSS 3 | Utility classes |
| CSS Modules | Scoped component styles |
| Google Fonts (Sora + DM Sans) | Typography |
| Next.js API Routes | Lead capture backend |
| Vercel | Deployment |
