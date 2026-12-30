# Nutri Tattav — E-commerce starter

A responsive Next.js + Supabase + Vercel storefront with product catalogue, cart, COD checkout, admin product management and order-status management.

## Included
- Public home, shop, product detail, cart, checkout, order-success, about and contact pages
- Admin login, dashboard, product create/edit and order status management
- Supabase Postgres schema with Row Level Security (RLS)
- Server-side COD order creation using a Postgres function that rechecks live product prices and stock inside a transaction
- Responsive storefront styling

## 1. Requirements
- Node.js 20.9+ (recommended)
- GitHub account
- Vercel account
- Supabase project

## 2. Set up Supabase
1. Create a project at https://supabase.com/.
2. Open SQL Editor and run `supabase/schema.sql`.
3. In Supabase Project Settings → API, copy Project URL and anon/public key.
4. Create your admin user in Authentication → Users (invite or create user).
5. Run the admin bootstrap SQL at the bottom of `supabase/schema.sql`, replacing `YOUR_ADMIN_EMAIL` with the exact admin email. This sets the role to admin. Never expose the service-role key in browser code.
6. Add product rows using the Admin UI after signing in. Prices are stored in paise (₹280 = 28000).

## 3. Run locally
```bash
cp .env.example .env.local
# Fill in NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
npm install
npm run dev
```
Open http://localhost:3000.

## 4. Deploy with GitHub + Vercel
1. Create a GitHub repository named `nutri-tattav-commerce`.
2. Upload/push all files in this folder to the repository root.
3. In Vercel, choose Add New → Project → import the repository.
4. Framework preset: Next.js. Build command and output directory can stay at defaults.
5. Add the two environment variables from `.env.local` in Vercel Project Settings → Environment Variables. Apply to Production, Preview and Development as needed.
6. Deploy. After adding or changing environment variables, redeploy.
7. In Supabase Auth URL Configuration, set Site URL to your Vercel URL and add your production and preview callback URLs if using OAuth (email/password does not need OAuth callback).

## 5. Admin
- Visit `/admin/login`.
- Sign in with the Supabase Auth admin user whose profile has `role='admin'`.
- Add/edit products at `/admin/products`.
- Review and update order statuses at `/admin/orders`.

## 6. COD order flow
The browser sends product IDs and quantities only. The server calls `place_cod_order`, which reads the actual product prices from the database, locks product rows, verifies stock, inserts the order and order items, and deducts inventory in one transaction.

## Before accepting real customer orders — launch checklist
This is a functional starter, not a fully audited turnkey store. Complete these tasks:
- Replace sample brand copy and add verified product photos, exact weights, ingredient/allergen and FSSAI/licensing details where applicable.
- Confirm shipping fee, free-shipping threshold, delivery coverage, return/refund/cancellation policies, privacy policy and terms.
- Add verified business support email, phone, legal business details and GST details if applicable.
- Test order creation, stock races, mobile layouts, admin permissions and Supabase RLS with separate customer/admin accounts.
- Add bot/rate-limit protection and CAPTCHA to checkout; add order notification email/SMS/WhatsApp and fulfilment integration.
- Configure backups, monitoring and error reporting. Review Supabase and Vercel usage limits/pricing.
- Do not put Supabase service-role keys or other secrets in `NEXT_PUBLIC_*` variables or client-side files.
- COD-only is enabled. No online payment gateway is included.

## Notes
- Free plans have quotas and fair-use limits; they are not unlimited. Check current Vercel and Supabase plan terms.
- The sample shipping rule is ₹60 below ₹999 and free at/above ₹999. Configure your actual shipping rule before launch.
- The product image field accepts a public HTTPS image URL. Use a controlled image bucket or trusted CDN for production.
