# AG Project Hub - Setup & Deployment Guide

## Project Overview

AG Project Hub is a comprehensive freelance platform built with Next.js 14, Prisma, PostgreSQL, and Next-Auth. It connects clients with freelancers for web development projects.

## Technology Stack

- **Frontend**: Next.js 14, React 18, TailwindCSS, Framer Motion
- **Backend**: Next.js API Routes, Node.js
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js v5
- **Payment**: Midtrans/Xendit
- **Email**: Resend
- **File Upload**: Cloudinary
- **Real-time**: Pusher

## Prerequisites

- Node.js 18+ 
- PostgreSQL 12+
- npm or yarn

## Installation & Setup

### 1. Clone and Install Dependencies

```bash
git clone <repository-url>
cd Company-Profile
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the project root:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/ag_project"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-min-32-chars"

# OAuth (Optional)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# Payment Gateway
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=""
MIDTRANS_SERVER_KEY=""

# Email Service
RESEND_API_KEY=""

# File Upload
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""

# Real-time
NEXT_PUBLIC_PUSHER_APP_KEY=""
PUSHER_APP_ID=""
PUSHER_SECRET=""
```

### 3. Database Setup

```bash
# Run migrations
npx prisma migrate dev --name init

# Seed database with test data (optional)
npm run db:seed
```

### 4. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Project Structure

```
├── app/
│   ├── (admin)/          # Admin dashboard routes
│   ├── (auth)/           # Authentication pages
│   ├── (client)/         # Client portal routes
│   ├── (freelancer)/     # Freelancer dashboard routes
│   ├── (public)/         # Public pages
│   ├── api/              # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   ├── users/        # User management
│   │   ├── projects/     # Project management
│   │   ├── bids/         # Bid management
│   │   ├── invoices/     # Invoice management
│   │   ├── payment/      # Payment processing
│   │   ├── email/        # Email service
│   │   └── notifications/ # Notification system
│   └── page.tsx          # Home page
├── lib/
│   ├── auth/             # Authentication setup
│   ├── prisma.ts         # Prisma client
│   ├── payment/          # Payment service
│   └── email/            # Email service
├── components/
│   ├── sections/         # Landing page sections
│   └── layout/           # Layout components
├── prisma/
│   ├── schema.prisma     # Database schema
│   ├── seed.ts           # Database seeding
│   └── migrations/       # Database migrations
└── public/               # Static files
```

## Available Scripts

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm start                # Start production server

# Database
npm run db:push          # Push schema to database
npm run db:migrate       # Run migrations
npm run db:studio        # Open Prisma Studio
npm run db:seed          # Seed database

# Linting
npm run lint             # Run ESLint
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/[...nextauth]` - NextAuth routes

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

### Projects
- `GET /api/projects` - List user's projects
- `POST /api/projects` - Create new project
- `GET /api/projects/[id]` - Get project details
- `PUT /api/projects/[id]` - Update project
- `DELETE /api/projects/[id]` - Delete project

### Bids
- `GET /api/bids` - List bids
- `POST /api/bids` - Create bid
- `PATCH /api/bids/[id]` - Update bid status

### Invoices
- `GET /api/invoices` - List invoices
- `POST /api/invoices` - Create invoice

### Payment
- `POST /api/payment/checkout` - Create payment session
- `POST /api/payment/webhook` - Handle payment webhook

### Email
- `POST /api/email/send` - Send email

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

```bash
vercel
```

### Docker

```bash
docker build -t ag-project-hub .
docker run -p 3000:3000 ag-project-hub
```

## Database Schema

### Core Models
- **User** - Users with roles (CLIENT, FREELANCER, ADMIN)
- **Project** - Projects posted by clients
- **Bid** - Bids submitted by freelancers
- **Invoice** - Payment invoices
- **Payment** - Payment transactions
- **Review** - Project reviews
- **Message** - Project communications
- **Milestone** - Project milestones

## Features Checklist

- ✅ User Authentication (Email/Password, Google OAuth)
- ✅ Client Dashboard
- ✅ Freelancer Dashboard
- ✅ Admin Panel
- ✅ Project Management
- ✅ Bidding System
- ✅ Payment Processing (Midtrans)
- ✅ Email Notifications (Resend)
- ✅ Real-time Chat (Pusher)
- ✅ Reviews & Ratings
- ✅ Milestones & Deliverables

## Troubleshooting

### Database Connection Issues
```bash
# Check PostgreSQL service
sudo service postgresql status

# Reset database
npx prisma migrate reset
```

### NextAuth Issues
- Ensure `NEXTAUTH_SECRET` is set and is at least 32 characters
- Check `NEXTAUTH_URL` matches your deployment URL

### Payment Gateway Issues
- Verify Midtrans server key and client key
- Test with Midtrans sandbox mode first

## Support & Documentation

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs/)
- [NextAuth.js Docs](https://next-auth.js.org/)
- [Midtrans Docs](https://docs.midtrans.com/)
- [Resend Docs](https://resend.com/docs)

## License

MIT License

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

---

**Last Updated**: February 8, 2026
**Version**: 1.0.0
