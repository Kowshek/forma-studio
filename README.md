# FORMA Studio — Design Agency Homepage

A modern, dark-editorial design agency homepage built with Next.js 14, TypeScript, and Tailwind CSS.

## Live Demo

> Deploy to Vercel after setup (see Deployment section below)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3
- **Fonts**: Playfair Display (serif display), DM Sans (body) via Google Fonts
- **Animations**: CSS keyframes + IntersectionObserver (no external animation libraries)
- **Package Manager**: npm

## Features

- Hero section with animated canvas dot grid, marquee ticker, and stat cards
- Services section with 4 cards (UI/UX, Web Dev, Branding, Digital Marketing), scroll-triggered reveal, hover effects
- Portfolio section with asymmetric 6-project grid, hover overlays with project details
- Contact section with form validation, focused-field highlighting, and success state
- Sticky navbar with scroll-aware blur/background transition + mobile hamburger menu
- SEO metadata via Next.js `Metadata` API (title, description, OG tags, Twitter card)
- Scroll-triggered fade-up animations using `IntersectionObserver`
- Responsive — mobile-first design, tested at 375px, 768px, 1280px+
- Zero heavy UI libraries — all components hand-built

## Project Structure

```
forma-studio/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout + SEO metadata
│   │   ├── page.tsx         # Home page — composes all sections
│   │   └── globals.css      # Tailwind directives + Google Fonts import
│   └── components/
│       ├── Navbar.tsx       # Sticky nav with scroll state + mobile menu
│       ├── Hero.tsx         # Full-screen hero with canvas animation
│       ├── Services.tsx     # 4-card services grid
│       ├── Portfolio.tsx    # Asymmetric 6-project portfolio grid
│       └── Contact.tsx      # Contact form with validation + footer
├── public/                  # Static assets
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── tsconfig.json
```

## Setup

### Prerequisites

- Node.js 18+
- npm

### Install & Run

```bash
# Clone or download the project
cd forma-studio

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Deployment (Vercel)

1. Push the project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repo
3. Vercel auto-detects Next.js — no config needed
4. Click **Deploy**

## Design Decisions

- **Dark editorial aesthetic**: #0A0A0A background, Playfair Display serif headlines, electric lime (#CBFF4D) accent — intentionally avoids the generic purple-gradient AI look
- **No animation libraries**: All animations use CSS keyframes and `IntersectionObserver` to keep the bundle lean
- **`use client` only where needed**: Only interactive components are client components — layout and page are server components
- **Inline SVG icons**: Custom SVG icons per service to match the brand aesthetic without icon library overhead
- **Form validation**: Client-side validation with real-time error clearing on focus, no external form library

## Assumptions

- Portfolio project images are represented as inline SVG visuals (no external image CDN required)
- Contact form simulates submission (1.8s delay + success state) — wire up to your backend/email service of choice
- Social links in the footer are placeholder `<span>` elements — replace with `<a href="...">` when URLs are available
