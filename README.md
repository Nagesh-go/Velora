# VELORA — Beauty Atelier

Premium booking website for a beauty artist: catalogue, portfolio, appointments, orders, Razorpay, and an admin studio.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Local JSON store (`data/store.json`) so everything works immediately
- Optional Supabase schema in `supabase/schema.sql`
- Optional Razorpay (India)

## Run locally

```bash
npm install
copy .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Admin

- URL: `/admin/login`
- Default password: `velora-admin` (change `ADMIN_PASSWORD` in `.env.local`)

From the dashboard you can edit services, prices, categories, portfolio photos, hours, bookings, orders, offers, reviews, and studio settings. Public pages update immediately.

## Payments

Without Razorpay keys, checkout confirms in **demo mode** (order marked paid).

To go live, add Razorpay test/live keys:

```
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=...
```

## Supabase (optional)

The site persists on disk for local/VPS use. When you want hosted Postgres + Storage:

1. Create a Supabase project
2. Run `supabase/schema.sql`
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Replace sample content

Use the admin panel to swap Unsplash placeholders for your photographs, INR prices, WhatsApp number, and Instagram URL.
