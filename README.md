# SLP - AI-Powered Subscription Listing Platform

Canada's premier platform for buying and selling businesses. AI-powered listings, secure buyer connections, and expert tools to help you achieve the best outcome for your business sale.

## Features

### Public Site
- **Home Page**: Premium landing with stats, features, testimonials, and pricing preview
- **Pricing**: Transparent pricing with plan comparison and FAQs
- **How It Works**: Step-by-step guide for sellers and buyers
- **Listings**: Searchable business listings with filters

### Seller Dashboard
- **Overview**: Stats, quick actions, and recent activity
- **Listings Management**: Create, edit, and manage business listings
- **AI Listing Builder**: Generate professional listing copy from structured inputs
- **Deal Readiness Score**: Comprehensive assessment with recommendations
- **Inquiries**: Manage buyer messages with reply functionality
- **Settings**: Profile, subscription, and notification preferences

### Buyer Features
- Browse all listings with advanced filters
- Confidential mode support (hidden business details until approved)
- Direct seller contact through secure messaging

### Admin Panel
- Overview dashboard with key metrics
- User management
- Listing moderation

## Tech Stack

- **Framework**: Next.js 14 (App Router, Server Components)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Storage**: LocalStorage (MVP - ready for Supabase integration)

## Color Scheme

- **White**: Primary background
- **Navy**: #102a43 - Primary text and accents
- **Gold**: #d4a012 - Premium accents and CTAs (no gradients)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Demo Accounts

Use these pre-configured accounts to test the platform:

| Role | Email | Password |
|------|-------|----------|
| Seller | seller@demo.ca | seller123 |
| Buyer | buyer@demo.ca | buyer123 |
| Admin | admin@slp.ca | admin123 |

## Project Structure

```
├── app/
│   ├── (public)/           # Public pages (home, pricing, listings, etc.)
│   ├── (auth)/             # Authentication pages (login, register)
│   ├── (dashboard)/        # Seller dashboard
│   └── (admin)/            # Admin panel
├── components/
│   ├── ui/                 # Reusable UI components (shadcn)
│   └── layout/             # Layout components (header, footer)
├── lib/
│   ├── utils.ts            # Utility functions
│   ├── storage.ts          # LocalStorage data layer
│   ├── store.ts            # Zustand stores
│   └── ai.ts               # AI utilities and constants
```

## MVP Scope (Phase 1) ✅

1. ✅ Public site: Home, Pricing, How it Works, core SEO pages
2. ✅ Auth: Seller + Buyer + Admin roles
3. ✅ Seller dashboard: create/edit/publish listings
4. ✅ Confidential listing toggle (hide exact business name/address)
5. ✅ Subscription gating: plans control number of active listings + features
6. ✅ Inquiries: buyers message sellers via platform
7. ✅ AI listing builder: generate listing description + teaser
8. ✅ Deal Readiness Score v1: questionnaire + weighted score + explanations
9. ✅ Admin basics: view users/listings, moderate listings

## Future Enhancements

- [ ] Supabase integration (Postgres + Auth)
- [ ] Stripe Billing (real subscriptions)
- [ ] Email notifications (SendGrid/Resend)
- [ ] Real AI integration (OpenAI/Anthropic API)
- [ ] Image upload and management
- [ ] Advanced analytics dashboard
- [ ] NDA signing workflow
- [ ] Due diligence document room
- [ ] Buyer verification system

## License

Private - All rights reserved.
