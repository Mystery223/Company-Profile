# AG Project Hub - Documentation Index

Welcome to AG Project Hub documentation! This guide will help you navigate all available resources.

## 📚 Documentation Files

### 1. **SETUP_AND_DEPLOYMENT.md** ⭐ START HERE
   - **Purpose**: Initial setup and production deployment
   - **For**: New developers, DevOps engineers
   - **Contains**:
     - Prerequisites and installation steps
     - Environment variables configuration
     - Database setup
     - Available npm scripts
     - Project structure overview
     - Technology stack details
     - API endpoints summary
     - Deployment to Vercel, Docker, self-hosted

### 2. **TESTING_GUIDE.md** ⭐ TEST FEATURES HERE
   - **Purpose**: Comprehensive testing procedures for all features
   - **For**: QA engineers, developers
   - **Contains**:
     - Test environment setup
     - Authentication testing (register, login, OAuth)
     - User profile testing
     - Project management testing
     - Bidding system testing
     - Invoice management testing
     - Payment processing testing (Midtrans webhook)
     - Email service testing
     - Authorization & access control testing
     - Database consistency testing
     - Performance testing
     - Complete user journey workflow
     - Testing checklist

### 3. **API_DOCUMENTATION.md** ⭐ API REFERENCE HERE
   - **Purpose**: Complete API endpoint documentation
   - **For**: Frontend developers, API consumers
   - **Contains**:
     - Base URL and authentication
     - Response format and status codes
     - Authentication endpoints (register, signin)
     - User endpoints (profile get/update)
     - Project endpoints (CRUD operations)
     - Bid endpoints (create, get, update status)
     - Invoice endpoints (list, create)
     - Payment endpoints (checkout, webhook)
     - Email endpoints (send)
     - Error codes and handling
     - Rate limiting information
     - cURL, Postman, JavaScript examples
     - Changelog

### 4. **DOCKER_GUIDE.md** 🐳 CONTAINERIZATION
   - **Purpose**: Docker and containerization setup
   - **For**: DevOps engineers, Docker users
   - **Contains**:
     - Quick start with Docker Compose
     - Docker configuration files
     - Production Dockerfile
     - Docker Swarm deployment
     - Kubernetes deployment
     - Health checks
     - Performance optimization
     - Monitoring and logging
     - Security best practices
     - CI/CD integration examples

### 5. **ag-project-development-plan.md**
   - **Purpose**: Original development plan and requirements
   - **For**: Project managers, requirements reference
   - **Contains**:
     - Project overview and goals
     - Technology choices
     - Development phases (1-10)
     - Feature list
     - Database schema
     - API structure
     - Timeline and milestones

## 🚀 Quick Start Guide

### For First-Time Setup

1. **Read**: [SETUP_AND_DEPLOYMENT.md](SETUP_AND_DEPLOYMENT.md)
2. **Execute**: 
   ```bash
   bash quickstart.sh
   ```
3. **Configure**: Copy `.env.example` to `.env.local` and fill in variables
4. **Start**: 
   ```bash
   npm run dev
   ```

### For API Integration

1. **Reference**: [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
2. **Example**: Use provided cURL, Postman, or JavaScript examples
3. **Test**: Follow [TESTING_GUIDE.md](TESTING_GUIDE.md) endpoints

### For Testing Features

1. **Setup**: Ensure dev server is running (`npm run dev`)
2. **Follow**: [TESTING_GUIDE.md](TESTING_GUIDE.md) test cases in order
3. **Verify**: Check each feature with provided test data

### For Docker Deployment

1. **Reference**: [DOCKER_GUIDE.md](DOCKER_GUIDE.md)
2. **Choose**: Development or production setup
3. **Deploy**: Use provided docker-compose or Dockerfile

## 📋 Technology Overview

| Layer | Technology | Version |
|-------|-----------|---------|
| **Frontend** | Next.js | 14.2.35 |
| | React | 18+ |
| | TailwindCSS | 3.3+ |
| | Framer Motion | - |
| **Backend** | Next.js API Routes | 14.2.35 |
| | Node.js | 18+ |
| **Database** | PostgreSQL | 12+ |
| | Prisma ORM | 7.3.0 |
| **Authentication** | NextAuth.js | 5.0.0-beta |
| | bcryptjs | 2.4.3 |
| **Payment** | Midtrans | - |
| | Xendit | - |
| **Email** | Resend | - |
| **File Upload** | Cloudinary | - |
| **Real-time** | Pusher | - |
| **Deployment** | Vercel/Docker | - |

## 📁 Project Structure

```
Company-Profile/
├── app/                          # Next.js app directory
│   ├── (admin)/                  # Admin panel routes
│   ├── (auth)/                   # Auth pages (signin, signup, forgot-password)
│   ├── (client)/                 # Client portal
│   ├── (freelancer)/             # Freelancer dashboard
│   ├── (public)/                 # Public pages (landing, about, pricing)
│   ├── api/                      # API routes
│   │   ├── auth/                 # Authentication APIs
│   │   ├── users/                # User management
│   │   ├── projects/             # Project CRUD
│   │   ├── bids/                 # Bid management
│   │   ├── invoices/             # Invoice CRUD
│   │   ├── payment/              # Payment processing
│   │   ├── email/                # Email service
│   │   └── notifications/        # Notification system
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
│
├── components/                   # Reusable React components
│   ├── sections/                 # Landing page sections
│   ├── layout/                   # Layout components
│   ├── forms/                    # Form components
│   ├── ui/                       # UI components
│   └── dashboard/                # Dashboard components
│
├── lib/                          # Utility functions and configs
│   ├── auth/                     # Authentication setup
│   ├── prisma.ts                 # Prisma client singleton
│   ├── payment/                  # Payment service
│   ├── email/                    # Email service
│   └── utils/                    # Helper functions
│
├── prisma/                       # Database configuration
│   ├── schema.prisma             # Database schema
│   ├── seed.ts                   # Database seeding
│   └── migrations/               # Database migrations
│
├── public/                       # Static files
│   ├── images/
│   ├── icons/
│   └── fonts/
│
├── styles/                       # Global styles
│
├── types/                        # TypeScript type definitions
│   └── next-auth.d.ts            # NextAuth type extensions
│
├── middleware.ts                 # NextAuth middleware
├── next.config.js                # Next.js configuration
├── tsconfig.json                 # TypeScript configuration
├── tailwind.config.ts            # TailwindCSS configuration
├── .env.example                  # Environment variables template
├── .env.local                    # Local environment variables (not committed)
├── package.json                  # Dependencies
├── SETUP_AND_DEPLOYMENT.md       # Setup guide
├── TESTING_GUIDE.md              # Testing procedures
├── API_DOCUMENTATION.md          # API reference
├── DOCKER_GUIDE.md               # Docker setup
├── quickstart.sh                 # Quick start script
└── README.md                     # Project README
```

## 🔧 Environment Variables Quick Reference

### Essential (Must Configure)
- `DATABASE_URL` - PostgreSQL connection
- `NEXTAUTH_SECRET` - NextAuth secret (min 32 chars)
- `NEXTAUTH_URL` - Your domain

### Payment & Email
- `MIDTRANS_SERVER_KEY` - Midtrans server key
- `NEXT_PUBLIC_MIDTRANS_CLIENT_KEY` - Midtrans client key
- `RESEND_API_KEY` - Resend email service

### Optional
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` - Google OAuth
- `CLOUDINARY_*` - File upload service
- `PUSHER_*` - Real-time chat
- `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID` - Analytics

See [.env.example](.env.example) for complete list.

## 📝 Common Tasks

### Task: Run Development Server
```bash
npm run dev
# Opens http://localhost:3000
```

### Task: Run Database Migrations
```bash
# Apply pending migrations
npx prisma migrate deploy

# Create new migration
npx prisma migrate dev --name migration_name

# Reset database (development only)
npx prisma migrate reset
```

### Task: View Database
```bash
# Open Prisma Studio GUI
npx prisma studio
```

### Task: Test API Endpoint
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"User","email":"user@example.com","password":"Pass123!","role":"CLIENT"}'
```

### Task: Build for Production
```bash
npm run build
npm start
```

### Task: Deploy to Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Login and deploy
vercel
```

### Task: Run with Docker
```bash
docker-compose up -d
# Services available at http://localhost:3000 and postgresql://localhost:5432
```

## 🐛 Troubleshooting

| Issue | Solution | Reference |
|-------|----------|-----------|
| Database connection error | Check `DATABASE_URL` in `.env.local` | [Setup Guide](SETUP_AND_DEPLOYMENT.md#2-environment-variables) |
| NextAuth not working | Generate new `NEXTAUTH_SECRET`: `openssl rand -base64 32` | [Setup Guide](SETUP_AND_DEPLOYMENT.md) |
| Payment webhook failing | Verify Midtrans `SERVER_KEY` and check signature verification | [API Docs](API_DOCUMENTATION.md#payment-endpoints) |
| Email not sending | Verify `RESEND_API_KEY` and sender email in Resend dashboard | [Setup Guide](SETUP_AND_DEPLOYMENT.md) |
| Port 3000 in use | Change port in `npm run dev` or stop other service | Terminal |
| Prisma type errors | Run `npx prisma generate` and restart dev server | [Setup Guide](SETUP_AND_DEPLOYMENT.md) |
| Docker build fails | Check Node.js version matches Dockerfile: `node --version` | [Docker Guide](DOCKER_GUIDE.md) |

## 🔐 Security Best Practices

1. **Environment Variables**
   - Never commit `.env.local` to git
   - Use `.env.example` for reference
   - Rotate `NEXTAUTH_SECRET` in production

2. **Database**
   - Use strong PostgreSQL password
   - Enable SSL connections in production
   - Regular backups

3. **Authentication**
   - Enforce HTTPS in production
   - Use secure cookies (HttpOnly, SameSite)
   - Implement rate limiting on login

4. **Payment**
   - Always verify webhook signatures
   - Use Midtrans server key only on server side
   - Never expose secret keys in client code

5. **Email**
   - Verify sender email in Resend
   - Implement rate limiting on email endpoints
   - Sanitize user input in emails

6. **Deployment**
   - Use environment-specific secrets
   - Enable security headers (HSTS, CSP)
   - Regular security audits

## 📞 Getting Help

### For Setup Issues
→ See [SETUP_AND_DEPLOYMENT.md](SETUP_AND_DEPLOYMENT.md)

### For API Issues
→ See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) and [TESTING_GUIDE.md](TESTING_GUIDE.md)

### For Docker Issues
→ See [DOCKER_GUIDE.md](DOCKER_GUIDE.md)

### For Feature Testing
→ See [TESTING_GUIDE.md](TESTING_GUIDE.md)

### For Original Requirements
→ See [ag-project-development-plan.md](ag-project-development-plan.md)

## ✅ Development Checklist

- [ ] Environment variables configured (`.env.local`)
- [ ] PostgreSQL running and database created
- [ ] Dependencies installed (`npm install`)
- [ ] Database migrations applied (`npx prisma migrate deploy`)
- [ ] Development server running (`npm run dev`)
- [ ] API endpoints tested (follow [TESTING_GUIDE.md](TESTING_GUIDE.md))
- [ ] NextAuth signin page accessible
- [ ] User registration working
- [ ] Payment webhook configured
- [ ] Email service configured (optional)

## 📊 Feature Completion Status

| Feature | Status | Reference |
|---------|--------|-----------|
| Landing Page & Auth UI | ✅ Complete | `app/(public)/` |
| Client Portal | ✅ Complete | `app/(client)/` |
| Freelancer Dashboard | ✅ Complete | `app/(freelancer)/` |
| Admin Panel | ✅ Complete | `app/(admin)/` |
| Database & Prisma | ✅ Complete | `prisma/schema.prisma` |
| NextAuth.js Setup | ✅ Complete | `lib/auth/auth.ts` |
| API Routes | ✅ Complete | `app/api/` |
| Payment Integration | ✅ Complete | `app/api/payment/`, `lib/payment/` |
| Email Service | ✅ Complete | `app/api/email/`, `lib/email/` |
| Testing & Deployment | 🔄 In Progress | [TESTING_GUIDE.md](TESTING_GUIDE.md) |

## 📈 Next Steps

After completing initial setup:

1. **Test all features** using [TESTING_GUIDE.md](TESTING_GUIDE.md)
2. **Configure external services** (Midtrans, Resend, Cloudinary)
3. **Deploy to staging** using [DOCKER_GUIDE.md](DOCKER_GUIDE.md)
4. **Run performance tests** and optimize
5. **Deploy to production** following deployment guides
6. **Monitor and maintain** using logging and monitoring

## 📝 Version Information

- **Project Version**: 1.0.0
- **Created**: February 8, 2026
- **Last Updated**: February 8, 2026
- **Node.js**: 18+
- **Package Manager**: npm 9+

---

**Need more help?** Check the relevant documentation file above or review the code comments in the source files.

**Found an issue?** Create detailed notes referencing the relevant guide and steps to reproduce.

**Want to contribute?** Follow the project structure and conventions outlined in the documentation.
