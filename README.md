# LYSEE E-Commerce Platform

LYSEE is a premium e-commerce web application representing the brand LYSEE — a boutique destination for custom printed and everyday essentials in India. It is built using a modern, scalable tech stack, optimized for performance, accessibility, and clean search engine architecture.

## Project Overview

LYSEE provides a clean, minimal shopping experience optimized for both mobile and desktop screens. It contains custom components for product lookbooks, detailed specifications, shopping cart management, a localized checkout checkout flow with GST support, PWA webmanifest configurations, and responsive layouts.

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) & [Redux Persist](https://github.com/rt2zz/redux-persist)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [ShadCN UI](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)
- **Loader**: [Holy Loader](https://www.npmjs.com/package/holy-loader)

## Folder Structure

```
LYSEE/
├── public/                 # Static assets (images, icons, manifest.webmanifest)
├── src/
│   ├── app/                # Next.js App Router (pages & layout definitions)
│   │   ├── account/        # User Account pages and Saved Addresses
│   │   ├── cart/           # Shopping Cart page
│   │   ├── checkout/       # Checkout form (local PIN code & phone validation)
│   │   ├── collections/    # Collections coming-soon placeholder
│   │   ├── contact/        # Contact coming-soon placeholder
│   │   ├── emails/         # Transactional email templates preview
│   │   └── shop/           # Shop list page & Dynamic product details
│   ├── components/         # Reusable React components (layout, homepage, ui)
│   ├── lib/                # Shared utilities, Redux state slices, configurations
│   │   ├── brand.ts        # Centralized BRAND configuration metadata
│   │   ├── routes.ts       # Centralized ROUTES routing mappings
│   │   ├── pricing.ts      # Centralized PRICING configurations (thresholds, shipping fee)
│   │   ├── productData.ts  # Hardcoded product specifications & mock catalog
│   │   └── utils.ts        # CN tailwind class merger, price formatting
│   ├── styles/             # Global CSS stylesheets & font specifications
│   └── types/              # TypeScript type declaration files
├── package.json            # Scripts & project dependencies
├── tailwind.config.ts      # Tailwind styling presets & responsive boundaries
└── tsconfig.json           # TypeScript configuration
```

## Installation

To configure the project on your local machine, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mohammadoftadeh/next-ecommerce-shopco.git
   cd LYSEE
   ```

2. **Install node dependencies:**
   ```bash
   npm install
   ```

## Scripts

You can run the following package commands in the project folder:

- `npm run dev`: Launches the local hot-reloading development server on [http://localhost:3000](http://localhost:3000).
- `npm run build`: Compiles the project into a production-optimized build directory.
- `npm run start`: Runs the built production server locally.
- `npm run lint`: Performs an ESLint check across all codebase directories.

## Environment Variables

Currently, the frontend uses mock client-side state and static JSON configurations. When integrating backend services or payment processors (e.g. Razorpay/Stripe) in Phase 2, configure a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=https://api.lysee.in/v1
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxxxx
```

## Deployment

LYSEE is designed to be hosted seamlessly on platforms optimized for Next.js:

1. **Vercel**: Link your GitHub repository and import the root folder. Environment variables and route pre-rendering are handled automatically.
2. **Docker / Self-Hosted Node.js**: Run `npm run build` and launch via `npm run start` or set up a custom reverse-proxy container.

## Roadmap

- **Phase 1.1 (Current)**: Architecture stabilization, claims verification, centralized configs, dynamic model bindings, sitemaps, local mock inputs validation, SEO manifest tags.
- **Phase 2 (Upcoming)**: E-commerce API connection, CMS sync (Strapi/Shopify), customer login accounts registration, payment integration (Razorpay/UPI).

## Contribution

Feel free to open a pull request or file issues. Please ensure:
1. All linting checks pass by running `npm run lint`.
2. The project compiles successfully using `npm run build` without TypeScript or hydration errors.
3. Code changes conform to the established design system tokens.
