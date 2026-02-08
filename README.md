# AG PROJECT - Freelance Hub Platform

A professional-grade freelance hub platform built with modern web technologies.

## 🚀 Tech Stack

- **Frontend:** Next.js 14 (App Router), React 18, TailwindCSS
- **Backend:** Next.js API Routes, tRPC
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** NextAuth.js
- **Styling:** TailwindCSS with custom theme
- **Animations:** Framer Motion
- **Icons:** React Icons
- **Form Validation:** React Hook Form + Zod

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- PostgreSQL 12+

## 🛠️ Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment Variables
```bash
# Copy .env.example to .env.local
cp .env.example .env.local

# Edit .env.local with your database credentials
# DATABASE_URL="postgresql://user:password@localhost:5432/ag_project"
```

### 3. Setup Database
```bash
# Push Prisma schema to database
npx prisma db push

# (Optional) Open Prisma Studio to view database
npx prisma studio
```

### 4. Build & Run
```bash
# Development
npm run dev

# Production build
npm run build
npm start
```

Visit `http://localhost:3000` to see the application.

## ✅ Production Checklist
- [ ] Set Vercel environment variables (`vercel.json`)
- [ ] Run `npx prisma migrate deploy`
- [ ] Verify `/api/health`
- [ ] Test auth + project CRUD
- [ ] Test realtime chat (Pusher)
- [ ] Test payment webhook

## 📦 Docs
- `SETUP.md`
- `DEPLOY.md`
- `API.md`

## 📁 Project Structure

```
app/
├── (public)/           # Public pages
├── (auth)/            # Auth pages (login, register)
├── (client)/          # Client dashboard
├── (freelancer)/      # Freelancer dashboard
├── (admin)/           # Admin panel
├── api/               # API routes
└── layout.tsx         # Root layout

components/
├── ui/               # Base UI components
├── layout/           # Layout components
├── sections/         # Page sections
├── forms/            # Form components
└── cards/            # Card components

lib/
├── db/              # Database operations (MODEL)
├── auth/            # Authentication
├── utils/           # Utilities
├── email/           # Email service
├── payment/         # Payment integration
├── notifications/   # Notification service
└── trpc/            # tRPC routers

prisma/
└── schema.prisma    # Database schema
```

## 🗓️ Development Phases

### Phase 1 (Week 1): Foundation & Company Profile
- Landing page with company profile
- Authentication system (Email + OAuth)
- Database setup

### Phase 2 (Week 2): Client Portal
- Client dashboard
- Project submission system
- Project tracking
- Real-time notifications

### Phase 3 (Week 3): Freelancer Platform
- Freelancer applications
- Bidding system
- Review & rating system
- Earnings management

### Phase 4 (Week 4): Admin & Payment
- Admin dashboard
- Payment gateway integration
- Invoice & withdrawal management
- Deployment

## 🔑 Key Features

### Public Features
- Professional landing page
- Company profile (about, services, portfolio)
- Service showcase with pricing
- Live testimonials carousel
- Performance statistics

### Client Features
- Project submission (multi-step form)
- Project tracking with milestones
- Real-time notifications
- Payment management
- Review & rating system

### Freelancer Features
- Application & profile management
- Available projects board
- Bidding system
- Project workspace
- Earnings & withdrawal

### Admin Features
- Comprehensive dashboard with analytics
- User & freelancer management
- Project assignment & tracking
- Payment & invoice management
- Review moderation

## 🗝️ Database Schema

The project uses Prisma ORM with PostgreSQL. Key models:

- **User** - User accounts (Client, Freelancer, Admin)
- **Project** - Main project entity
- **Milestone** - Project phases
- **Bid** - Freelancer bidding
- **Review** - Client reviews & ratings
- **Invoice** - Payment invoices
- **Payment** - Payment records
- **Withdrawal** - Freelancer payouts

See `prisma/schema.prisma` for full schema.

## 🔐 Authentication

- **Email/Password:** Credentials provider with bcrypt hashing
- **Google OAuth:** For easy registration
- **NextAuth.js:** Session management

## 📊 Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Database commands
npx prisma db push         # Push schema changes
npx prisma migrate dev     # Create migrations
npx prisma studio         # Open database UI
npx prisma generate       # Generate Prisma client
```

## 🚥 Git Workflow

```bash
# Create feature branch
git checkout -b feat/feature-name

# Commit changes
git commit -m "feat: description"

# Push to remote
git push origin feat/feature-name

# Create pull request and merge after review
```

## 📝 Naming Conventions

- **Files:** kebab-case (e.g., `user-form.tsx`)
- **Components:** PascalCase (e.g., `UserForm`)
- **Functions:** camelCase (e.g., `getUserProjects`)
- **Variables:** camelCase (e.g., `isLoading`)
- **Constants:** UPPER_SNAKE_CASE (e.g., `MAX_FILE_SIZE`)
- **Database Models:** PascalCase (e.g., `User`)

## 🎨 Design System

- **Primary Color:** `#a855f7` (Purple)
- **Secondary Color:** `#5580ff` (Blue)
- **Accent Color:** `#f59e0b` (Amber)
- **Font:** Geist Sans (default), Geist Mono (code)

See `tailwind.config.ts` for full theme configuration.

## 🔗 Useful Links

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth.js Documentation](https://next-auth.js.org)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [React Hook Form](https://react-hook-form.com)
- [Zod Validation](https://zod.dev)

## 📝 Documentation

- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Folder structure & MVC pattern
- [DEVELOPMENT_PHASES.md](./DEVELOPMENT_PHASES.md) - 4-week development breakdown
- [MVC_IMPLEMENTATION_GUIDE.md](./MVC_IMPLEMENTATION_GUIDE.md) - Detailed feature implementation
- [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) - Quick reference guide

## 🤝 Contributing

1. Follow the coding conventions above
2. Write clean, commented code
3. Test features locally before committing
4. Use clear commit messages
5. Create pull requests for code review

## 📄 License

MIT License - feel free to use this project as a template

## 👤 Author

AG PROJECT

## 🚀 Status

Currently in **Phase 1 Development** (Project Setup Complete)

Next: Building landing page and authentication system
