# Golf Charity Subscription Platform

## Quick Start (After npm install)

1. Copy `.env.local.example` to `.env.local` and fill in your keys:
   - Create new Supabase project: https://supabase.com
   - Create Stripe account: https://stripe.com
   - Get Resend API key: https://resend.com (optional for emails)
   - Uploadthing (for proofs): https://uploadthing.com

2. Push DB schema: `npm run db:push` (after Drizzle setup)

3. Run dev: `npm run dev` – open http://localhost:3000

## Deploy
- Vercel: Connect repo, add env vars.
- Supabase: Link DB.

See TODO.md for feature progress.

