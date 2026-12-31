# Auth Dashboard CRUD App

A web app for browsing products, managing posts, and tracking crypto prices.

[**Demo**](https://crud-next-app-vladnew91.vercel.app/)

## What you can do

- **Sign up and sign in** with email/password, or with Google/GitHub.
- **Create, view, edit, and delete posts** (available without registration in this demo).
- **Browse products** with search, sorting (title/price/rating), and pagination.
- **Open product details** to see images, price, discount, rating, stock, and reviews.
- **Add products to cart** and manage quantities, or **save products to a wishlist**.
- **For signed-in users:** open a dashboard with a Bitcoin price chart (1D, 1W, 1M, 3M, 1Y) and a live ETH/USDT ticker;\
view your profile and update your display name.

## List of technologies

- Next.js, React, TypeScript
- Supabase (Auth, PostgreSQL)
- Tailwind CSS, shadcn/ui
- SWR, Recharts
- DummyJSON (products), Binance market data (crypto)

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local`:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

3. Start the app:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script             | Description                  |
| ------------------ | ---------------------------- |
| `npm run dev`      | Start the development server |
| `npm run build`    | Create a production build    |
| `npm run start`    | Start the production server  |
| `npm run lint`     | Run ESLint                   |
| `npm run prettier` | Format files with Prettier   |
