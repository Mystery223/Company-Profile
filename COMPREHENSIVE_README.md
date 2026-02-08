# AG Project Hub

A comprehensive freelance platform built with **Next.js 14**, **PostgreSQL**, **Prisma**, and **NextAuth.js** that connects clients with freelancers for web development projects.

**Status**: ✅ Development Complete | 🔄 Testing & Deployment Phase

---

## 🎯 Quick Links

| Resource | Link | Purpose |
|----------|------|---------|
| 📚 **Documentation Index** | [DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md) | Start here - navigate all guides |
| 🚀 **Setup & Deploy** | [SETUP_AND_DEPLOYMENT.md](SETUP_AND_DEPLOYMENT.md) | Initial setup and production deployment |
| 🧪 **Testing Guide** | [TESTING_GUIDE.md](TESTING_GUIDE.md) | Comprehensive testing procedures |
| 📖 **API Documentation** | [API_DOCUMENTATION.md](API_DOCUMENTATION.md) | Complete API endpoint reference |
| 🐳 **Docker Guide** | [DOCKER_GUIDE.md](DOCKER_GUIDE.md) | Containerization and K8s deployment |
| 🆘 **Troubleshooting** | [TROUBLESHOOTING.md](TROUBLESHOOTING.md) | Common issues and solutions |
| 📋 **Project Plan** | [ag-project-development-plan.md](ag-project-development-plan.md) | Original requirements & phases |

---

## ✨ Features

### Authentication & Security
- ✅ Email/Password registration with bcrypt hashing
- ✅ NextAuth.js with JWT sessions
- ✅ Google OAuth single sign-on
- ✅ Role-based access control (CLIENT, FREELANCER, ADMIN)
- ✅ Secure HTTPOnly cookies

### Core Platform Features
- ✅ Project management (create, edit, delete)
- ✅ Bidding system (freelancers submit proposals)
- ✅ Invoice generation and tracking
- ✅ Payment processing with Midtrans
- ✅ Email notifications (Resend)
- ✅ Real-time messaging (ready for Pusher)
- ✅ User profiles and portfolios

### Admin Features
- ✅ Admin dashboard
- ✅ User management
- ✅ Project moderation
- ✅ Transaction monitoring
- ✅ Dispute resolution
- ✅ Analytics and reporting

### Frontend Interfaces
- ✅ Landing page with hero, services, portfolio sections
- ✅ Client portal and dashboard
- ✅ Freelancer dashboard
- ✅ Complete admin panel
- ✅ Responsive design with TailwindCSS
- ✅ Smooth animations with Framer Motion

---

## 🛠 Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Framework** | Next.js | 14.2.35 |
| **Runtime** | Node.js | 18+ |
| **Language** | TypeScript | 5.3+ |
| **Database** | PostgreSQL | 12+ |
| **ORM** | Prisma | 7.3.0 |
| **Auth** | NextAuth.js | 5.0.0-beta |
| **Styling** | TailwindCSS | 3.3+ |
| **Animation** | Framer Motion | Latest |
| **Password Hash** | bcryptjs | 2.4.3 |
| **Payment** | Midtrans API | Latest |
| **Email** | Resend API | Latest |
| **Files** | Cloudinary | Latest |
| **Real-time** | Pusher | Latest |

---

## 🚀 Quick Start

### 1. Clone and Install
```bash
git clone <repository-url>
cd Company-Profile
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

### 3. Setup Database
```bash
# PostgreSQL must be running
psql -U postgres -c "CREATE DATABASE ag_project;"

# Run migrations
npx prisma migrate deploy
```

### 4. Start Development
```bash
npm run dev
# Open http://localhost:3000
```

---

## 📁 Project Structure

```
app/
├── (admin)/          # Admin panel routes
├── (auth)/           # Authentication pages
├── (client)/         # Client portal
├── (freelancer)/     # Freelancer dashboard
├── (public)/         # Public landing page
├── api/              # API routes
│   ├── auth/         # Authentication endpoints
│   ├── users/        # User management
│   ├── projects/     # Project CRUD
│   ├── bids/         # Bid management
│   ├── invoices/     # Invoice operations
│   ├── payment/      # Payment processing
│   ├── email/        # Email service
│   └── notifications/# Notification system
└── layout.tsx        # Root layout

lib/
├── auth/             # NextAuth configuration
├── prisma.ts         # Prisma client
├── payment/          # Midtrans integration
└── email/            # Resend email service

prisma/
├── schema.prisma     # Database schema
├── seed.ts           # Database seeding
└── migrations/       # Schema migrations
```

---

## 🔑 Environment Variables

### Essential
```env
DATABASE_URL="postgresql://user:password@localhost:5432/ag_project"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"
```

### Payment
```env
MIDTRANS_SERVER_KEY="your-midtrans-server-key"
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY="your-client-key"
```

### Email
```env
RESEND_API_KEY="re_your-api-key"
```

### Optional
```env
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

See [.env.example](.env.example) for complete list.

---

## 📊 API Endpoints Summary

| Method | Endpoint | Purpose |
|--------|----------|---------|
| **Auth** | | |
| POST | `/api/auth/register` | Register new user |
| GET,POST | `/api/auth/[...nextauth]` | NextAuth routes |
| **Users** | | |
| GET | `/api/users/profile` | Get user profile |
| PUT | `/api/users/profile` | Update profile |
| **Projects** | | |
| GET | `/api/projects` | List projects |
| POST | `/api/projects` | Create project |
| GET | `/api/projects/[id]` | Get project details |
| PUT | `/api/projects/[id]` | Update project |
| DELETE | `/api/projects/[id]` | Delete project |
| **Bids** | | |
| GET | `/api/bids` | List bids |
| POST | `/api/bids` | Submit bid |
| PATCH | `/api/bids/[id]` | Update bid status |
| **Invoices** | | |
| GET | `/api/invoices` | List invoices |
| POST | `/api/invoices` | Create invoice |
| **Payment** | | |
| POST | `/api/payment/checkout` | Create payment session |
| POST | `/api/payment/webhook` | Handle webhook |
| **Email** | | |
| POST | `/api/email/send` | Send email |

Full details in [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

---

## 🧪 Testing

Run comprehensive tests following [TESTING_GUIDE.md](TESTING_GUIDE.md):

```bash
# 1. User registration and authentication
# 2. Project creation and management
# 3. Bidding workflow
# 4. Invoice generation
# 5. Payment processing
# 6. Email notifications
# 7. All API endpoints
# 8. Access control and authorization
```

---

## 🚢 Deployment

### Vercel (Recommended)
```bash
vercel
# Follow prompts and set environment variables
```

### Docker
```bash
docker-compose up -d
# Services available at localhost:3000 and localhost:5432
```

### Self-Hosted
```bash
npm run build
npm start
# Configure reverse proxy (Nginx/Apache)
```

See [SETUP_AND_DEPLOYMENT.md](SETUP_AND_DEPLOYMENT.md) and [DOCKER_GUIDE.md](DOCKER_GUIDE.md) for detailed instructions.

---

## 📚 Documentation

| Guide | Content |
|-------|---------|
| [DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md) | Navigation hub for all docs |
| [SETUP_AND_DEPLOYMENT.md](SETUP_AND_DEPLOYMENT.md) | Installation, configuration, deployment |
| [TESTING_GUIDE.md](TESTING_GUIDE.md) | Test procedures and workflows |
| [API_DOCUMENTATION.md](API_DOCUMENTATION.md) | Complete API reference |
| [DOCKER_GUIDE.md](DOCKER_GUIDE.md) | Containerization & K8s |
| [TROUBLESHOOTING.md](TROUBLESHOOTING.md) | Common issues & solutions |
| [ag-project-development-plan.md](ag-project-development-plan.md) | Original requirements |

---

## 🔧 Available Commands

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

# Linting & Format
npm run lint             # Run ESLint
npm run format           # Format with Prettier

# Docker
docker-compose up        # Start all services
docker-compose down      # Stop services
```

---

## 🏗 Development Phases

| Phase | Title | Status |
|-------|-------|--------|
| 1 | Landing & Auth UI | ✅ Complete |
| 2 | Client Portal UI | ✅ Complete |
| 3 | Freelancer Dashboard | ✅ Complete |
| 4 | Admin Panel | ✅ Complete |
| 5 | Database & Prisma | ✅ Complete |
| 6 | NextAuth.js Setup | ✅ Complete |
| 7 | API Routes | ✅ Complete |
| 8 | Payment Integration | ✅ Complete |
| 9 | Email Service | ✅ Complete |
| 10 | Testing & Deployment | 🔄 In Progress |

See [ag-project-development-plan.md](ag-project-development-plan.md) for details.

---

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| Database connection error | Check PostgreSQL is running and `DATABASE_URL` is correct |
| NextAuth not working | Verify `NEXTAUTH_SECRET` is set (min 32 chars) |
| Payment webhook failing | Verify Midtrans server key and signature verification |
| Email not sending | Verify `RESEND_API_KEY` and sender email verified in Resend |
| Port 3000 in use | `lsof -ti :3000 \| xargs kill` or change port |

See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for more issues and solutions.

---

## 🔐 Security Features

- ✅ Password hashing with bcryptjs (10 salt rounds)
- ✅ SQL injection prevention via Prisma ORM
- ✅ CSRF protection with NextAuth
- ✅ XSS protection with Response headers
- ✅ HTTPOnly secure cookies
- ✅ JWT session tokens
- ✅ Payment webhook signature verification
- ✅ Role-based access control
- ✅ Rate limiting on endpoints
- ✅ Input validation on all endpoints

---

## 📈 Database Schema

### Core Tables
- **User** - User accounts with roles
- **Project** - Projects posted by clients
- **Bid** - Freelancer proposals on projects
- **Invoice** - Payment invoices
- **Payment** - Payment transactions
- **Review** - Project reviews and ratings
- **Message** - Project communications
- **Milestone** - Project milestones
- **Notification** - User notifications

### Supporting Tables
- **Account** - OAuth provider links
- **Session** - NextAuth sessions
- **FreelancerProfile** - Freelancer details
- **Withdrawal** - Payment withdrawals

See `prisma/schema.prisma` for full schema.

---

## 🌐 Supported Roles

| Role | Access | Features |
|------|--------|----------|
| **CLIENT** | `/client/*` | Post projects, manage projects, review bids, payment |
| **FREELANCER** | `/freelancer/*` | Browse projects, submit bids, view invoices, message |
| **ADMIN** | `/admin/*` | Manage all users/projects, view analytics, handle disputes |

---

## 📞 Support Resources

- 📖 Read [DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md) for guide navigation
- 🆘 Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for common issues
- 📚 Review [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for endpoint details
- 🧪 Follow [TESTING_GUIDE.md](TESTING_GUIDE.md) for testing procedures
- 📋 See [ag-project-development-plan.md](ag-project-development-plan.md) for requirements

---

## 📝 License

MIT License - Feel free to use for personal and commercial projects.

---

## 🙏 Acknowledgments

Built with:
- Next.js and React
- Prisma for database ORM
- NextAuth.js for authentication
- Midtrans for payment processing
- Resend for email service
- TailwindCSS for styling

---

## 📈 Project Status

**Version**: 1.0.0  
**Last Updated**: February 8, 2026  
**Node.js**: 18+  
**npm**: 9+

### Phase Status
- Core development: ✅ Complete
- API implementation: ✅ Complete
- Database integration: ✅ Complete
- Payment integration: ✅ Complete
- Email service: ✅ Complete
- Testing & QA: 🔄 In Progress
- Production deployment: ⏳ Ready

---

## 🎓 Getting Started

1. **First time?** → Read [SETUP_AND_DEPLOYMENT.md](SETUP_AND_DEPLOYMENT.md)
2. **Need API details?** → See [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
3. **Want to test?** → Follow [TESTING_GUIDE.md](TESTING_GUIDE.md)
4. **Deploy to production?** → Check [SETUP_AND_DEPLOYMENT.md](SETUP_AND_DEPLOYMENT.md) or [DOCKER_GUIDE.md](DOCKER_GUIDE.md)
5. **Having issues?** → Refer to [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

---

**Ready to build?** Start with `npm run dev` and visit http://localhost:3000! 🚀

For questions, refer to the comprehensive documentation files above.
