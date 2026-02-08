# Setup Guide

## Local Development
1. Install dependencies:
   - `npm install`
2. Configure `.env.local`:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL`
   - `RESEND_API_KEY`
   - `EMAIL_FROM`
   - `PUSHER_APP_ID`
   - `PUSHER_KEY`
   - `PUSHER_SECRET`
   - `PUSHER_CLUSTER`
   - `NEXT_PUBLIC_PUSHER_KEY`
   - `NEXT_PUBLIC_PUSHER_CLUSTER`
   - `NEXT_PUBLIC_MIDTRANS_CLIENT_KEY`
   - `MIDTRANS_SERVER_KEY`
3. Run migrations:
   - `npm run db:migrate`
4. Start dev server:
   - `npm run dev`

## Optional
- Seed admin user:
  - `npm run db:seed`
