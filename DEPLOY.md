# Deployment Guide

## Prerequisites
- Vercel account
- Production PostgreSQL database
- Resend account for transactional email
- Pusher account for realtime chat
- Midtrans account for payments

## Environment Variables
Set these in Vercel project settings:
- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`
- `DATABASE_URL`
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

## Steps
1. Push repository to GitHub.
2. Import project into Vercel.
3. Add environment variables.
4. Deploy.
5. Run database migrations in production:
   - `npx prisma migrate deploy`
6. Create admin user (optional):
   - `npm run db:seed`

## Post-Deploy Checklist
- Verify login and registration
- Verify project creation
- Verify realtime chat
- Verify payment checkout/webhook
- Verify admin dashboard access
