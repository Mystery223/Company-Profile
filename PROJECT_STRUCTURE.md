# AG PROJECT - Freelance Hub Platform
## Struktur Folder & MVC Pattern

---

## 📁 FOLDER STRUCTURE

```
ag-project-hub/
│
├── public/                          # Static assets
│   ├── images/
│   │   ├── logo/
│   │   ├── hero/
│   │   ├── portfolio/
│   │   ├── testimonials/
│   │   └── icons/
│   ├── fonts/
│   └── resume-samples/
│
├── src/
│   │
│   ├── app/                         # VIEWS (Next.js App Router)
│   │   ├── layout.tsx               # Root layout
│   │   ├── page.tsx                 # Landing page
│   │   ├── global.css               # Global styles
│   │   │
│   │   ├── (public)/                # Public routes group
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── about/
│   │   │   │   └── page.tsx
│   │   │   ├── services/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [serviceId]/
│   │   │   │       └── page.tsx
│   │   │   ├── portfolio/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [projectId]/
│   │   │   │       └── page.tsx
│   │   │   └── reviews/
│   │   │       └── page.tsx
│   │   │
│   │   ├── (auth)/                  # Auth routes group
│   │   │   ├── layout.tsx
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── register/
│   │   │   │   └── page.tsx
│   │   │   ├── forgot-password/
│   │   │   │   └── page.tsx
│   │   │   └── verify-email/
│   │   │       └── page.tsx
│   │   │
│   │   ├── (client)/                # Client protected routes
│   │   │   ├── layout.tsx           # Client layout with sidebar
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   ├── projects/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── [projectId]/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   ├── messages/
│   │   │   │   │   ├── milestones/
│   │   │   │   │   ├── deliverables/
│   │   │   │   │   └── history/
│   │   │   │   └── new/
│   │   │   │       └── page.tsx
│   │   │   ├── invoices/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [invoiceId]/
│   │   │   ├── settings/
│   │   │   │   └── page.tsx
│   │   │   └── support/
│   │   │       └── page.tsx
│   │   │
│   │   ├── (freelancer)/            # Freelancer protected routes
│   │   │   ├── layout.tsx           # Freelancer layout with sidebar
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   ├── apply/
│   │   │   │   ├── page.tsx
│   │   │   │   └── success/
│   │   │   │       └── page.tsx
│   │   │   ├── profile/
│   │   │   │   └── page.tsx
│   │   │   ├── projects/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [projectId]/
│   │   │   │       ├── page.tsx
│   │   │   │       ├── work/
│   │   │   │       ├── messages/
│   │   │   │       └── deliverables/
│   │   │   ├── board/
│   │   │   │   └── page.tsx
│   │   │   ├── earnings/
│   │   │   │   └── page.tsx
│   │   │   ├── withdrawal/
│   │   │   │   └── page.tsx
│   │   │   └── settings/
│   │   │       └── page.tsx
│   │   │
│   │   ├── (admin)/                 # Admin protected routes
│   │   │   ├── layout.tsx           # Admin layout with sidebar
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   ├── projects/
│   │   │   │   └── page.tsx
│   │   │   ├── freelancers/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── applications/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── [freelancerId]/
│   │   │   │       └── page.tsx
│   │   │   ├── clients/
│   │   │   │   └── page.tsx
│   │   │   ├── reviews/
│   │   │   │   └── page.tsx
│   │   │   ├── payments/
│   │   │   │   ├── invoices/
│   │   │   │   ├── withdrawals/
│   │   │   │   └── reports/
│   │   │   ├── analytics/
│   │   │   │   └── page.tsx
│   │   │   └── settings/
│   │   │       └── page.tsx
│   │   │
│   │   └── api/                     # CONTROLLERS (API Routes)
│   │       ├── auth/
│   │       │   ├── [nextauth]/
│   │       │   │   └── route.ts
│   │       │   ├── register/
│   │       │   │   └── route.ts
│   │       │   ├── verify-email/
│   │       │   │   └── route.ts
│   │       │   └── reset-password/
│   │       │       └── route.ts
│   │       │
│   │       ├── client/
│   │       │   ├── projects/
│   │       │   │   ├── route.ts         (POST: create, GET: list)
│   │       │   │   └── [projectId]/
│   │       │   │       ├── route.ts     (GET, PATCH, DELETE)
│   │       │   │       ├── review/
│   │       │   │       └── milestones/
│   │       │   └── invoices/
│   │       │       ├── route.ts
│   │       │       └── [invoiceId]/
│   │       │
│   │       ├── freelancer/
│   │       │   ├── apply/
│   │       │   │   └── route.ts
│   │       │   ├── bids/
│   │       │   │   ├── route.ts
│   │       │   │   └── [bidId]/
│   │       │   ├── projects/
│   │       │   │   └── [projectId]/
│   │       │   ├── earnings/
│   │       │   │   └── route.ts
│   │       │   └── withdrawal/
│   │       │       └── route.ts
│   │       │
│   │       ├── admin/
│   │       │   ├── projects/
│   │       │   │   ├── route.ts
│   │       │   │   └── [projectId]/
│   │       │   ├── freelancers/
│   │       │   │   ├── applications/
│   │       │   │   └── [freelancerId]/
│   │       │   ├── reviews/
│   │       │   │   └── route.ts
│   │       │   ├── payments/
│   │       │   │   └── withdrawals/
│   │       │   └── analytics/
│   │       │       └── route.ts
│   │       │
│   │       ├── payment/
│   │       │   ├── checkout/
│   │       │   │   └── route.ts
│   │       │   ├── webhook/
│   │       │   │   └── midtrans.ts
│   │       │   └── receipt/
│   │       │       └── route.ts
│   │       │
│   │       ├── upload/
│   │       │   └── route.ts
│   │       │
│   │       └── health/
│   │           └── route.ts
│   │
│   ├── components/                  # REUSABLE UI COMPONENTS (View Layer)
│   │   │
│   │   ├── ui/                      # Base UI components (shadcn/ui inspired)
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── modal.tsx
│   │   │   ├── dropdown.tsx
│   │   │   ├── tabs.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── toast.tsx
│   │   │   ├── loading.tsx
│   │   │   ├── pagination.tsx
│   │   │   ├── table.tsx
│   │   │   └── form/
│   │   │       ├── form-field.tsx
│   │   │       ├── form-error.tsx
│   │   │       └── form-label.tsx
│   │   │
│   │   ├── layout/
│   │   │   ├── header.tsx
│   │   │   ├── footer.tsx
│   │   │   ├── sidebar.tsx
│   │   │   ├── client-sidebar.tsx
│   │   │   ├── freelancer-sidebar.tsx
│   │   │   ├── admin-sidebar.tsx
│   │   │   ├── navbar.tsx
│   │   │   └── breadcrumb.tsx
│   │   │
│   │   ├── sections/                # Large page sections
│   │   │   ├── hero-section.tsx
│   │   │   ├── services-section.tsx
│   │   │   ├── portfolio-section.tsx
│   │   │   ├── testimonial-section.tsx
│   │   │   ├── stats-section.tsx
│   │   │   ├── cta-section.tsx
│   │   │   └── team-section.tsx
│   │   │
│   │   ├── forms/                   # Form components (multi-step, complex)
│   │   │   ├── auth/
│   │   │   │   ├── login-form.tsx
│   │   │   │   ├── register-form.tsx
│   │   │   │   ├── forgot-password-form.tsx
│   │   │   │   └── email-verification-form.tsx
│   │   │   │
│   │   │   ├── client/
│   │   │   │   └── project-form/
│   │   │   │       ├── step-1-type.tsx
│   │   │   │       ├── step-2-details.tsx
│   │   │   │       ├── step-3-requirements.tsx
│   │   │   │       ├── step-4-timeline.tsx
│   │   │   │       ├── step-5-review.tsx
│   │   │   │       └── project-form-container.tsx
│   │   │   │
│   │   │   ├── freelancer/
│   │   │   │   ├── application-form.tsx
│   │   │   │   ├── bid-form.tsx
│   │   │   │   ├── deliverable-form.tsx
│   │   │   │   └── profile-form.tsx
│   │   │   │
│   │   │   └── payment/
│   │   │       ├── invoice-form.tsx
│   │   │       ├── withdrawal-form.tsx
│   │   │       └── payment-method-form.tsx
│   │   │
│   │   ├── cards/                   # Card components
│   │   │   ├── project-card.tsx
│   │   │   ├── service-card.tsx
│   │   │   ├── portfolio-card.tsx
│   │   │   ├── review-card.tsx
│   │   │   ├── freelancer-card.tsx
│   │   │   ├── bid-card.tsx
│   │   │   └── milestone-card.tsx
│   │   │
│   │   ├── modals/
│   │   │   ├── project-detail-modal.tsx
│   │   │   ├── bid-selection-modal.tsx
│   │   │   ├── revision-request-modal.tsx
│   │   │   ├── confirmation-modal.tsx
│   │   │   └── freelancer-profile-modal.tsx
│   │   │
│   │   ├── charts/                  # Chart components (admin dashboard)
│   │   │   ├── revenue-chart.tsx
│   │   │   ├── project-status-chart.tsx
│   │   │   ├── service-popularity-chart.tsx
│   │   │   └── client-acquisition-chart.tsx
│   │   │
│   │   ├── notifications/
│   │   │   ├── notification-bell.tsx
│   │   │   ├── notification-dropdown.tsx
│   │   │   └── notification-item.tsx
│   │   │
│   │   └── chat/
│   │       ├── chat-window.tsx
│   │       ├── chat-message.tsx
│   │       ├── chat-input.tsx
│   │       └── chat-list.tsx
│   │
│   ├── lib/                         # MODELS & UTILITIES
│   │   │
│   │   ├── prisma.ts                # Prisma client (Model layer)
│   │   │
│   │   ├── db/                      # Database operations (Model layer)
│   │   │   ├── user.db.ts
│   │   │   ├── project.db.ts
│   │   │   ├── freelancer.db.ts
│   │   │   ├── bid.db.ts
│   │   │   ├── review.db.ts
│   │   │   ├── payment.db.ts
│   │   │   ├── invoice.db.ts
│   │   │   ├── milestone.db.ts
│   │   │   ├── message.db.ts
│   │   │   └── withdrawal.db.ts
│   │   │
│   │   ├── auth/
│   │   │   ├── auth.ts              # NextAuth configuration
│   │   │   ├── session.ts           # Session management
│   │   │   └── permissions.ts       # Role-based access control
│   │   │
│   │   ├── utils/
│   │   │   ├── validation.ts        # Zod schemas
│   │   │   ├── formatters.ts        # String formatters
│   │   │   ├── date-utils.ts
│   │   │   ├── file-upload.ts
│   │   │   ├── currency.ts
│   │   │   └── constants.ts
│   │   │
│   │   ├── payment/
│   │   │   ├── midtrans.ts
│   │   │   ├── invoice-generator.ts
│   │   │   └── payment-webhook.ts
│   │   │
│   │   ├── email/
│   │   │   ├── email-service.ts
│   │   │   ├── templates/
│   │   │   │   ├── verification-email.ts
│   │   │   │   ├── project-submitted.ts
│   │   │   │   ├── project-assigned.ts
│   │   │   │   ├── milestone-completed.ts
│   │   │   │   ├── review-request.ts
│   │   │   │   ├── payment-confirmation.ts
│   │   │   │   └── withdrawal-processed.ts
│   │   │   └── send-email.ts
│   │   │
│   │   ├── notifications/
│   │   │   ├── notification-service.ts
│   │   │   ├── pusher.ts
│   │   │   └── send-notification.ts
│   │   │
│   │   └── trpc/                    # tRPC routers (Controller)
│   │       ├── client.ts
│   │       ├── routers/
│   │       │   ├── auth.router.ts
│   │       │   ├── project.router.ts
│   │       │   ├── freelancer.router.ts
│   │       │   ├── bid.router.ts
│   │       │   ├── review.router.ts
│   │       │   ├── payment.router.ts
│   │       │   └── admin.router.ts
│   │       └── context.ts
│   │
│   ├── hooks/                       # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── useUser.ts
│   │   ├── useNotifications.ts
│   │   ├── useProjects.ts
│   │   ├── useBids.ts
│   │   ├── useForm.ts
│   │   └── useModal.ts
│   │
│   ├── types/                       # TypeScript types & interfaces
│   │   ├── index.ts                 # Barrel export
│   │   ├── user.ts
│   │   ├── project.ts
│   │   ├── freelancer.ts
│   │   ├── bid.ts
│   │   ├── review.ts
│   │   ├── payment.ts
│   │   ├── common.ts
│   │   └── api.ts
│   │
│   ├── styles/
│   │   ├── globals.css              # Global Tailwind styles
│   │   ├── animations.css           # Animation utilities
│   │   └── variables.css            # CSS variables (brand colors)
│   │
│   ├── prisma/                      # Database (Models)
│   │   └── schema.prisma            # Prisma schema file
│   │
│   └── middleware.ts                # Next.js middleware (auth checks)
│
├── prisma/
│   ├── schema.prisma                # Prisma ORM schema
│   ├── migrations/
│   └── seed.ts                      # Database seeding
│
├── public/
│   ├── favicon.ico
│   └── robots.txt
│
├── .env.example
├── .env.local
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
├── package.json
└── README.md
```

---

## 🏗️ MVC PATTERN BREAKDOWN

### **MODEL (M) - Data Layer**
Database operations, business logic, and data management

```
Location: src/lib/db/ + src/lib/utils/validation.ts
├── User Model (user.db.ts)
├── Project Model (project.db.ts)
├── Freelancer Model (freelancer.db.ts)
├── Bid Model (bid.db.ts)
├── Review Model (review.db.ts)
├── Payment Model (payment.db.ts)
├── Invoice Model (invoice.db.ts)
├── Milestone Model (milestone.db.ts)
├── Message Model (message.db.ts)
└── Withdrawal Model (withdrawal.db.ts)

Database: PostgreSQL + Prisma ORM (src/prisma/schema.prisma)
```

**Responsibilities:**
- Database queries (CREATE, READ, UPDATE, DELETE)
- Data validation dengan Zod
- Business logic
- Relationships antar entities

---

### **VIEW (V) - Presentation Layer**
User interface components dan pages

```
Location: src/app/ + src/components/
├── Pages (src/app/*/page.tsx)
│   └── Rendering specific routes
├── Layout Components (src/components/layout/)
│   └── Header, Footer, Sidebar
├── Section Components (src/components/sections/)
│   └── Hero, Services, Portfolio, Testimonials
├── Form Components (src/components/forms/)
│   └── Complex multi-step forms
├── Card Components (src/components/cards/)
│   └── Reusable card displays
├── UI Components (src/components/ui/)
│   └── Base components: Button, Input, Modal
└── Modal Components (src/components/modals/)
    └── Pop-up dialogs
```

**Responsibilities:**
- Render user interface
- Display data passed from controllers
- Handle user interactions (clicks, form submission)
- Responsive design
- Accessibility

---

### **CONTROLLER (C) - Business Logic Layer**
Handle requests, process data, coordinate between Model & View

```
Location: src/app/api/ + src/lib/trpc/routers/
├── API Routes (src/app/api/)
│   ├── Auth Controller (api/auth/)
│   ├── Client Controller (api/client/)
│   ├── Freelancer Controller (api/freelancer/)
│   ├── Admin Controller (api/admin/)
│   ├── Payment Controller (api/payment/)
│   ├── Upload Controller (api/upload/)
│   └── Health Controller (api/health/)
└── tRPC Routers (src/lib/trpc/routers/)
    ├── Auth Router
    ├── Project Router
    ├── Freelancer Router
    ├── Bid Router
    ├── Review Router
    ├── Payment Router
    └── Admin Router
```

**Responsibilities:**
- Handle HTTP requests (GET, POST, PATCH, DELETE)
- Route requests to appropriate handlers
- Call Model layer untuk data operations
- Process business logic
- Return responses ke View layer
- Error handling & validation

---

### **Supporting Layers**

**SERVICES (src/lib/)**
- Email service
- Payment service
- Notification service
- File upload service
- Authentication service

**HOOKS (src/hooks/)**
- React custom hooks untuk data fetching
- State management hooks
- Authentication hooks

**TYPES (src/types/)**
- TypeScript interfaces
- Type definitions
- Zod validation schemas

**MIDDLEWARE (src/middleware.ts)**
- Authentication checks
- Role-based access control
- Request logging

---

## 📊 MVC FLOW DIAGRAM

```
USER INTERACTION
    ↓
VIEW LAYER (src/components/ + src/app/*/page.tsx)
    ↓
FORM SUBMISSION / USER ACTION
    ↓
CONTROLLER (src/app/api/ + src/lib/trpc/)
    └─ Validate input
    └─ Call service layer
    ↓
SERVICE LAYER (src/lib/)
    └─ Business logic
    ↓
MODEL LAYER (src/lib/db/ + Prisma)
    └─ Database operations
    ↓
DATABASE (PostgreSQL)
    ↓
[RESPONSE BACK]
    ↓
CONTROLLER
    └─ Format response
    ↓
VIEW LAYER
    └─ Update UI
    ↓
DISPLAY TO USER
```

---

## 🔐 AUTHENTICATION & AUTHORIZATION

```
Middleware (src/middleware.ts)
    ↓
NextAuth.js (src/lib/auth/auth.ts)
    ├─ Email/Password auth
    ├─ Google OAuth
    └─ Session management
    ↓
Role-based Access Control (src/lib/auth/permissions.ts)
    ├─ CLIENT
    ├─ FREELANCER
    └─ ADMIN
    ↓
Protected Routes (src/app/(client)/, (freelancer)/, (admin)/)
```

---

## 🔄 DATA FLOW EXAMPLES

### Example 1: Client Submit Project
```
1. User fills form in VIEW (src/app/(client)/projects/new/page.tsx)
2. Form submission triggers CONTROLLER (POST /api/client/projects)
3. CONTROLLER validates input using MODEL (src/lib/db/project.db.ts)
4. MODEL queries DATABASE via Prisma
5. CONTROLLER calls EMAIL SERVICE untuk send confirmation
6. CONTROLLER returns response ke VIEW
7. VIEW displays success notification & redirects
```

### Example 2: Get Project Details
```
1. User navigates to PROJECT DETAIL PAGE (src/app/(client)/projects/[projectId]/page.tsx)
2. PAGE calls CONTROLLER via tRPC (src/lib/trpc/routers/project.router.ts)
3. CONTROLLER calls MODEL LAYER (src/lib/db/project.db.ts)
4. MODEL queries DATABASE
5. CONTROLLER returns data ke VIEW
6. VIEW renders PROJECT DETAILS
```

### Example 3: Admin Approve Freelancer
```
1. Admin clicks APPROVE button in VIEW (src/app/(admin)/freelancers/applications/page.tsx)
2. CONTROLLER (PATCH /api/admin/freelancers/[id]) processes approval
3. CONTROLLER updates MODEL (freelancer status)
4. CONTROLLER calls EMAIL SERVICE untuk send approval notification
5. CONTROLLER calls NOTIFICATION SERVICE
6. VIEW updates UI dengan success message
```

---

## 📦 DEPENDENCIES & STRUCTURE

```
Frontend (Client-side):
├── React 18 / Next.js 14
├── TailwindCSS (styling)
├── Framer Motion (animations)
├── React Hook Form (forms)
├── Zod (validation)
└── React Icons (icons)

Backend (Server-side):
├── Next.js API Routes
├── tRPC (type-safe API)
├── Prisma ORM
├── PostgreSQL
├── NextAuth.js (auth)
└── Nodemailer / Resend (email)

Real-time:
├── Pusher / Socket.io
└── Webhooks

Payment:
├── Midtrans / Xendit
└── Payment webhook handlers

File Upload:
├── Cloudinary / UploadThing
└── Form Data handling
```

---

## 🗂️ COMPONENT HIERARCHY

```
ROOT LAYOUT (src/app/layout.tsx)
├── (public) LAYOUT
│   ├── Header
│   ├── Page Content
│   └── Footer
├── (auth) LAYOUT
│   ├── Auth Form
│   └── Auth Container
├── (client) LAYOUT
│   ├── Sidebar
│   ├── Header
│   ├── Page Content
│   └── Footer
├── (freelancer) LAYOUT
│   ├── Sidebar
│   ├── Header
│   ├── Page Content
│   └── Footer
└── (admin) LAYOUT
    ├── Sidebar
    ├── Header
    ├── Page Content
    └── Footer
```

---

## 📝 KEY FILES BY RESPONSIBILITY

### Models (Database Operations)
- `src/lib/db/user.db.ts` - User operations
- `src/lib/db/project.db.ts` - Project CRUD
- `src/lib/db/freelancer.db.ts` - Freelancer profile
- `src/lib/db/bid.db.ts` - Bidding system
- `src/lib/db/review.db.ts` - Reviews & ratings
- `src/lib/db/payment.db.ts` - Payment tracking

### Controllers (Request Handlers)
- `src/app/api/auth/[nextauth]/route.ts` - Auth
- `src/app/api/client/projects/route.ts` - Client projects
- `src/app/api/freelancer/apply/route.ts` - Freelancer apply
- `src/app/api/admin/projects/route.ts` - Admin projects
- `src/app/api/payment/checkout/route.ts` - Payment

### Views (User Interface)
- `src/app/(public)/page.tsx` - Landing page
- `src/app/(client)/dashboard/page.tsx` - Client dashboard
- `src/app/(freelancer)/dashboard/page.tsx` - Freelancer dashboard
- `src/app/(admin)/dashboard/page.tsx` - Admin dashboard

### Services (Business Logic)
- `src/lib/auth/auth.ts` - Authentication
- `src/lib/email/email-service.ts` - Email sending
- `src/lib/payment/midtrans.ts` - Payment processing
- `src/lib/notifications/notification-service.ts` - Notifications

