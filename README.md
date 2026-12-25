# Auth Dashboard CRUD App

A **CRUD (Create, Read, Update, Delete) web application** built with the **Next.js App Router** and **Supabase**. It demonstrates Server Components for data fetching, Server Actions for database mutations, Next.js Proxy for session refresh, a products catalog with a localStorage cart/wishlist, and a crypto dashboard powered by public market APIs.

[**Demo**](https://crud-next-app-vladnew91.vercel.app/)

## Key Features

### Authentication & Profile (Supabase Auth)

- Email/password **signup** and **login** with email confirmation support.
- One-click **OAuth** login with **Google** and **GitHub** via `/auth/callback`.
- Automatic session refresh on every request through `proxy.ts` (Next.js 16 Proxy) and `@supabase/ssr`.
- Anonymous visitors are allowed — registration is not required to browse or try the CRUD demo.
- **Profile page** (`/profile`): displays the user's avatar (upgraded to high resolution for Google accounts) and full name, with an editable full name saved via a Server Action.

### Posts CRUD (Supabase PostgreSQL)

- **Create** posts from the home page (`/`) with toast feedback and a pending-state submit button.
- **Read** all posts on `/posts`, sorted by last update, showing author email (joined with `profiles`) plus formatted creation/update dates and total count.
- **Update** and **Delete** posts on `/posts/[id]`, with a confirmation dialog before deletion and path revalidation afterward.
- Intentionally open to anonymous users for this pet project (no ownership restrictions).

### Products Catalog (DummyJSON)

- **Paginated product grid** (`/products`, 12 per page) with **search** (`?q=`) and **sorting** by title, price, or rating (`?sortBy=`).
- **Product detail page** (`/products/[slug]`) with an image gallery, discounted pricing, rating, stock status, technical metadata, and customer reviews.
- **Add to Cart** and **Save to Wishlist** buttons with stock limits and toast notifications.
- **Cart** (`/cart`): quantity controls capped by available stock, per-item and total prices, remove item, and clear cart.
- **Wishlist** (`/wishlist`): saved products with quick "Add to Cart" and remove actions.
- Cart and wishlist store only **product IDs (and quantities) in localStorage**, with SSR-safe hydration and cross-tab synchronization; `/api/products?ids=...` resolves saved IDs back to product data.

### Crypto Dashboard (`/dashboard`)

- **Bitcoin price history chart** (Recharts) with selectable ranges: `1D`, `1W`, `1M`, `3M`, `1Y`, live price, and percentage change.
- **ETH/USDT 24h ticker** widget with price, 24h change, low/high, and 60-second polling via SWR.
- `/api/btc-history` and `/api/ticker` route handlers proxy Binance's public market-data mirror with 60-second server-side caching.

### UI / UX

- Responsive layout with a desktop navigation bar, slide-out mobile menu, avatar dropdown menu, and breadcrumbs.
- Dark/light theme tokens, skeleton loading states, toast notifications, confirmation dialogs, and custom `error.tsx` / `not-found.tsx` pages.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/docs) (App Router, Server Components, Server Actions, Route Handlers, Proxy, Turbopack)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **UI:** [React 19](https://react.dev/), [Tailwind CSS 4](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/), [Base UI](https://base-ui.com/), [Headless UI](https://headlessui.com/), [Geist](https://vercel.com/font) fonts, `lucide-react`, `react-icons`, `heroicons`
- **Backend / Data:** [Supabase](https://supabase.com/docs) (PostgreSQL, Auth, `@supabase/ssr`), [DummyJSON](https://dummyjson.com/docs/products), Binance public market data API
- **Data fetching & charts:** [SWR](https://swr.vercel.app/), [Recharts](https://recharts.github.io/en-US/guide/)
- **Tooling:** ESLint, Prettier (with Tailwind CSS plugin)
- **Deployment:** Vercel

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local` with your Supabase project values:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

   Configure Google and/or GitHub OAuth providers in your Supabase dashboard with the callback URL `${NEXT_PUBLIC_SITE_URL}/auth/callback`.

3. Create a `posts` table in Supabase (with `id`, `title`, `body`, `created_at`, `updated_at`, `user_id`) and a `profiles` table related via `user_id`, with policies allowing anonymous read/write for the demo.

4. Run the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Script             | Description                  |
| ------------------ | ---------------------------- |
| `npm run dev`      | Start the development server |
| `npm run build`    | Create a production build    |
| `npm run start`    | Start the production server  |
| `npm run lint`     | Run ESLint                   |
| `npm run prettier` | Format files with Prettier   |
