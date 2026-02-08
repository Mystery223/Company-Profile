# AG PROJECT - MVC Implementation Guide
## Feature-by-Feature MVC Breakdown

---

## 📚 TABLE OF CONTENTS

1. [Authentication System](#1-authentication-system)
2. [Client Project Submission](#2-client-project-submission)
3. [Freelancer Bidding](#3-freelancer-bidding)
4. [Review & Rating System](#4-review--rating-system)
5. [Payment Processing](#5-payment-processing)
6. [Admin Dashboard](#6-admin-dashboard)
7. [Real-time Notifications](#7-real-time-notifications)

---

## 1. AUTHENTICATION SYSTEM

### Overview
System for user registration, login, email verification, and role-based access control.

### MVC Breakdown:

#### **MODEL (Data Layer)**
```
Location: src/lib/db/ + src/prisma/schema.prisma

Database Schema:
┌─────────────────────────────────┐
│ User                            │
├─────────────────────────────────┤
│ id          (PK)                │
│ email       (unique)            │
│ name                            │
│ password    (hashed)            │
│ emailVerified                   │
│ image       (avatar)            │
│ role        (CLIENT, FREELANCER)│
│ createdAt                       │
│ updatedAt                       │
└─────────────────────────────────┘

Operations (src/lib/db/user.db.ts):
├── createUser(data)
├── getUserByEmail(email)
├── getUserById(id)
├── updateUser(id, data)
├── deleteUser(id)
├── verifyEmail(email)
└── hashPassword(password)
```

#### **CONTROLLER (Logic Layer)**
```
Location: src/app/api/auth/ + src/lib/auth/

Files:
├── api/auth/[nextauth]/route.ts
│   ├── NextAuth configuration
│   ├── Providers: Email, Google OAuth
│   ├── Callbacks: JWT, session
│   └── Events: signIn, signOut
│
├── api/auth/register/route.ts
│   ├── POST handler
│   ├── Validate input (name, email, password, role)
│   ├── Hash password
│   ├── Create user in DB
│   ├── Send verification email
│   └── Return response
│
├── api/auth/verify-email/route.ts
│   ├── Token validation
│   ├── Mark email as verified
│   └── Return status
│
├── lib/auth/auth.ts
│   ├── NextAuth config
│   ├── Credentials provider
│   ├── Google provider
│   └── Database adapter
│
└── lib/auth/session.ts
    ├── Get current session
    ├── Check user role
    └── Get user permissions
```

#### **VIEW (Presentation Layer)**
```
Location: src/app/(auth)/ + src/components/forms/auth/

Pages:
├── app/(auth)/login/page.tsx
│   ├── Page layout
│   ├── Form container
│   └── Error/Success messages
│
├── app/(auth)/register/page.tsx
│   ├── Multi-field form
│   ├── Role selection
│   ├── Password strength indicator
│   └── Terms acceptance
│
├── app/(auth)/verify-email/page.tsx
│   ├── Input token
│   ├── Loading state
│   └── Verification status
│
└── app/(auth)/forgot-password/page.tsx
    ├── Email input
    ├── Reset link sending
    └── Success message

Components:
├── components/forms/auth/login-form.tsx
│   ├── Email field
│   ├── Password field
│   ├── Remember me checkbox
│   ├── Google OAuth button
│   └── Link to register
│
├── components/forms/auth/register-form.tsx
│   ├── Name field
│   ├── Email field
│   ├── Password field (with strength meter)
│   ├── Role selection (Client/Freelancer)
│   ├── Terms checkbox
│   └── Submit button
│
└── components/forms/auth/email-verification-form.tsx
    ├── Email input
    ├── Verification code input
    ├── Resend button
    └── Status display
```

#### **Supporting Files**
```
Services:
├── lib/email/email-service.ts
│   ├── sendVerificationEmail()
│   ├── sendPasswordReset()
│   └── sendLoginAlert()
│
└── lib/email/templates/
    ├── verification-email.ts
    └── password-reset-email.ts

Hooks:
├── hooks/useAuth.ts
│   ├── Get current user
│   ├── Login function
│   ├── Register function
│   └── Logout function
│
└── hooks/useUser.ts
    ├── Get user data
    ├── Update profile
    └── Refresh session

Types:
├── types/user.ts
│   ├── User interface
│   ├── Role enum
│   ├── Session interface
│   └── JWT token interface

Validation:
└── lib/utils/validation.ts
    ├── loginSchema (Zod)
    ├── registerSchema (Zod)
    ├── passwordSchema (Zod)
    └── emailSchema (Zod)

Middleware:
└── middleware.ts
    ├── Check authentication
    ├── Verify role
    ├── Protect routes
    └── Handle redirects
```

### Data Flow:
```
1. USER ACTION (Register)
   ↓
2. VIEW (register/page.tsx)
   └─ User fills form
   ↓
3. FORM VALIDATION (React Hook Form + Zod)
   └─ validateRegisterInput()
   ↓
4. CONTROLLER (api/auth/register/route.ts)
   ├─ Validate input
   ├─ Check if email exists (MODEL)
   ├─ Hash password (SERVICE)
   ├─ Create user (MODEL)
   └─ Send email (SERVICE)
   ↓
5. MODEL (lib/db/user.db.ts)
   └─ createUser() → Database
   ↓
6. SERVICE (email-service.ts)
   └─ sendVerificationEmail()
   ↓
7. RESPONSE
   └─ Return to VIEW
   ↓
8. VIEW
   └─ Show success message & redirect
```

---

## 2. CLIENT PROJECT SUBMISSION

### Overview
Multi-step form untuk client submit project dengan details, requirements, dan timeline.

### MVC Breakdown:

#### **MODEL (Data Layer)**
```
Database Schema:

┌────────────────────────────────────┐
│ Project                            │
├────────────────────────────────────┤
│ id              (PK)               │
│ clientId        (FK → User)        │
│ title           (String)           │
│ description     (Text)             │
│ serviceType     (enum)             │
│ package         (BASIC/STD/PREM)   │
│ budget          (Float)            │
│ status          (enum)             │
│ priority        (NORMAL/URGENT)    │
│ expectedStartDate                  │
│ deadline                           │
│ requirements    (JSON)             │
│ attachments     (String[])         │
│ freelancerId    (FK → User)        │
│ createdAt                          │
│ updatedAt                          │
└────────────────────────────────────┘

┌────────────────────────────────────┐
│ Milestone                          │
├────────────────────────────────────┤
│ id              (PK)               │
│ projectId       (FK → Project)     │
│ title           (String)           │
│ description     (Text)             │
│ status          (enum)             │
│ dueDate                            │
│ completedAt                        │
│ createdAt                          │
└────────────────────────────────────┘

Operations (src/lib/db/project.db.ts):
├── createProject(clientId, data)
├── getProjectById(projectId)
├── getClientProjects(clientId)
├── updateProject(projectId, data)
├── deleteProject(projectId)
├── getProjectsByStatus(status)
└── addMilestone(projectId, milestone)
```

#### **CONTROLLER (Logic Layer)**
```
Files:
├── api/client/projects/route.ts
│   ├── POST handler
│   ├── Authenticate client
│   ├── Validate project data
│   ├── Create project (MODEL)
│   ├── Send confirmation email (SERVICE)
│   └── Return project ID
│
├── api/client/projects/[projectId]/route.ts
│   ├── GET project details
│   ├── PATCH update project
│   ├── DELETE project (with confirmation)
│   └── Check authorization
│
├── api/upload/route.ts
│   ├── File upload handler
│   ├── Validate file type/size
│   ├── Upload to Cloudinary
│   └── Return file URLs
│
└── lib/trpc/routers/project.router.ts
    ├── getClientProjects
    ├── getProject
    ├── createProject
    ├── updateProject
    └── deleteProject
```

#### **VIEW (Presentation Layer)**
```
Pages:
├── app/(client)/projects/new/page.tsx
│   └─ Multi-step form container
│
└── app/(client)/projects/page.tsx
    └─ Projects list display

Form Steps:
├── components/forms/client/project-form/step-1-type.tsx
│   ├── Service type selector
│   ├── Package selection (BASIC/STD/PREM)
│   └── Budget range slider
│
├── components/forms/client/project-form/step-2-details.tsx
│   ├── Project title input
│   ├── Rich text editor (description)
│   ├── Color scheme picker
│   ├── Reference URLs input
│   └── Special requirements checklist
│
├── components/forms/client/project-form/step-3-requirements.tsx
│   ├── File upload area (brief, logo, wireframes)
│   ├── Drag & drop zone
│   ├── File preview
│   └── Remove button per file
│
├── components/forms/client/project-form/step-4-timeline.tsx
│   ├── Start date picker
│   ├── Deadline picker
│   ├── Create milestone section
│   │   ├── Milestone title
│   ├── Add milestone button
│   └── Priority selector
│
├── components/forms/client/project-form/step-5-review.tsx
│   ├── Review all data
│   ├── Edit buttons per section
│   ├── Terms checkbox
│   └── Submit button
│
└── components/forms/client/project-form/project-form-container.tsx
    ├── State management (active step)
    ├── Step validation
    ├── Auto-save functionality
    ├── Navigation (prev/next)
    └── Progress indicator

Project Cards:
└── components/cards/project-card.tsx
    ├── Project title
    ├── Status badge
    ├── Service type icon
    ├── Progress bar
    ├── Assigned freelancer
    └── Action buttons
```

#### **Supporting Files**
```
Services:
├── lib/payment/invoice-generator.ts
│   └─ Auto-generate invoice setelah project created
│
├── lib/email/templates/project-submitted.ts
│   └─ Confirmation email template
│
└── lib/email/email-service.ts
    └─ sendProjectSubmittedEmail()

Storage:
├── lib/utils/file-upload.ts
│   ├── Upload to Cloudinary
│   ├── Validate file
│   └── Return file URL

Types:
├── types/project.ts
│   ├── Project interface
│   ├── ServiceType enum
│   ├── PackageType enum
│   ├── ProjectStatus enum
│   ├── Priority enum
│   └── Milestone interface

Validation:
└── lib/utils/validation.ts
    ├── projectSchema (Zod)
    ├── projectTitleSchema
    ├── budgetSchema
    ├── milestoneSchema
    └── fileUploadSchema

Hooks:
├── hooks/useProjects.ts
│   ├── getClientProjects()
│   ├── createProject()
│   ├── updateProject()
│   └── deleteProject()
│
└── hooks/useForm.ts
    ├── Form state management
    ├── Step validation
    ├── Auto-save
    └── Error handling
```

### Data Flow:
```
1. USER STARTS FORM
   ↓
2. VIEW (project-form-container.tsx)
   ├─ Manage form state
   ├─ Track current step
   └─ Handle navigation
   ↓
3. USER FILLS EACH STEP
   ├─ VIEW displays current step
   ├─ User enters data
   └─ Auto-save to localStorage
   ↓
4. AUTO-SAVE (Service)
   ├─ Save draft each 30 seconds
   └─ Store in DB (optional)
   ↓
5. USER SUBMITS FINAL STEP
   ├─ CLIENT-SIDE VALIDATION (Zod)
   ├─ Validate all required fields
   └─ Show validation errors if any
   ↓
6. CONTROLLER (POST /api/client/projects)
   ├─ Authenticate client
   ├─ Validate all data (SERVER-SIDE)
   ├─ Call file upload service
   │   └─ Upload files to Cloudinary
   ├─ Create project (MODEL)
   │   └─ Database insert
   ├─ Create milestones (MODEL)
   ├─ Generate invoice
   ├─ Send confirmation email (SERVICE)
   └─ Return project ID
   ↓
7. MODEL (lib/db/project.db.ts)
   ├─ createProject() → Write to DB
   └─ addMilestone() → Write to DB
   ↓
8. SERVICE (Multiple)
   ├─ File upload service
   ├─ Invoice generator
   ├─ Email service
   └─ Notification service
   ↓
9. RESPONSE
   └─ Return success + project ID to VIEW
   ↓
10. VIEW
    ├─ Show success modal
    ├─ Redirect to project detail
    └─ Trigger notification
```

---

## 3. FREELANCER BIDDING

### Overview
System untuk freelancer browse projects dan submit bids.

### MVC Breakdown:

#### **MODEL (Data Layer)**
```
Database Schema:

┌────────────────────────────────────┐
│ Bid                                │
├────────────────────────────────────┤
│ id              (PK)               │
│ projectId       (FK → Project)     │
│ freelancerId    (FK → User)        │
│ proposedPrice   (Float)            │
│ estimatedDays   (Int)              │
│ coverLetter     (Text)             │
│ status          (enum)             │
│ createdAt                          │
│ updatedAt                          │
└────────────────────────────────────┘

Operations (src/lib/db/bid.db.ts):
├── createBid(projectId, freelancerId, data)
├── getBidById(bidId)
├── getProjectBids(projectId)
├── getFreelancerBids(freelancerId)
├── updateBid(bidId, data)
├── acceptBid(bidId) → Update Project
└── rejectBid(bidId)
```

#### **CONTROLLER (Logic Layer)**
```
Files:
├── api/freelancer/bids/route.ts
│   ├── POST handler (create bid)
│   ├── GET handler (list freelancer bids)
│   ├── Authenticate freelancer
│   ├── Validate bid data
│   ├── Check bidding eligibility
│   ├── Create bid (MODEL)
│   ├── Send bid notification (SERVICE)
│   └── Return response
│
├── api/freelancer/bids/[bidId]/route.ts
│   ├── GET bid details
│   ├── PATCH update bid
│   └── Check authorization
│
├── api/freelancer/projects/route.ts
│   ├── GET available projects
│   ├── Filter by:
│   │   ├─ Service type
│   │   ├─ Budget range
│   │   └─ Skills match
│   └── Sort options
│
└── lib/trpc/routers/freelancer.router.ts
    ├── getAvailableProjects
    ├── getProjectBids
    ├── createBid
    └── updateBid
```

#### **VIEW (Presentation Layer)**
```
Pages:
├── app/(freelancer)/board/page.tsx
│   ├── List/Kanban view toggle
│   ├── Filter & search controls
│   └── Projects display
│
└── app/(freelancer)/projects/[projectId]/page.tsx
    └─ Project detail with bid button

Components:
├── components/cards/project-card.tsx
│   ├── Project title
│   ├── Description preview
│   ├── Budget range
│   ├── Deadline
│   ├── Required skills
│   └── "Place Bid" button
│
├── components/modals/bid-selection-modal.tsx
│   ├── Project details
│   ├── Bid form container
│   ├── Close button
│   └── Submit button
│
└── components/forms/freelancer/bid-form.tsx
    ├── Proposed price input
    ├── Estimated delivery days
    ├── Cover letter textarea
    ├── Portfolio samples selector
    └── Submit button

Project Board Views:
├── Kanban View (by status)
│   ├── To Do
│   ├── In Progress
│   └── Bid Placed
│
└── List View
    ├── Sortable columns
    ├── Filter chips
    └── Pagination
```

#### **Supporting Files**
```
Services:
├── lib/notifications/notification-service.ts
│   ├─ Send bid notification to admin
│   └─ Notify client of new bid
│
└── lib/email/templates/new-bid.ts
    └─ Email template for new bid

Hooks:
├── hooks/useBids.ts
│   ├── getAvailableProjects()
│   ├── getProjectBids()
│   ├── createBid()
│   ├── updateBid()
│   └── cancelBid()
│
└── hooks/useFilter.ts
    ├── Apply filters
    ├── Save filter preferences
    └── Sort options

Types:
├── types/bid.ts
│   ├── Bid interface
│   ├── BidStatus enum
│   └── BidWithProject interface

Validation:
└── lib/utils/validation.ts
    ├── bidSchema (Zod)
    ├── proposedPriceSchema
    ├── estimatedDaysSchema
    └── coverLetterSchema
```

### Data Flow:
```
1. FREELANCER OPENS PROJECT BOARD
   ↓
2. VIEW (board/page.tsx)
   ├─ Load available projects
   ├─ Apply filters/sorting
   └─ Display project cards
   ↓
3. CONTROLLER (GET /api/freelancer/projects)
   ├─ Authenticate freelancer
   ├─ Get freelancer skills
   ├─ Filter projects by skills match
   ├─ Apply user filters
   └─ Return sorted projects
   ↓
4. MODEL (Prisma query)
   └─ getProjects() from DB
   ↓
5. FREELANCER CLICKS "PLACE BID"
   ↓
6. VIEW (bid-selection-modal.tsx)
   ├─ Show project details
   ├─ Show bid form
   └─ Display portfolio samples
   ↓
7. FREELANCER FILLS BID FORM
   ├─ Proposed price
   ├─ Estimated days
   ├─ Cover letter
   └─ Select portfolio samples
   ↓
8. CLIENT-SIDE VALIDATION
   └─ Validate all fields
   ↓
9. CONTROLLER (POST /api/freelancer/bids)
   ├─ Authenticate freelancer
   ├─ Validate bid data (SERVER-SIDE)
   ├─ Check if freelancer already bid
   ├─ Create bid (MODEL)
   ├─ Update project bid count
   ├─ Send notifications (SERVICE)
   └─ Return response
   ↓
10. MODEL (lib/db/bid.db.ts)
    └─ createBid() → Write to DB
    ↓
11. SERVICE (Multiple)
    ├─ Notification service
    └─ Email service
    ↓
12. RESPONSE
    └─ Return success to VIEW
    ↓
13. VIEW
    ├─ Show success message
    ├─ Close modal
    └─ Update project card with "Bid Placed" badge
```

---

## 4. REVIEW & RATING SYSTEM

### Overview
Complete review and rating system dimulai dari project completion hingga display di landing page.

### MVC Breakdown:

#### **MODEL (Data Layer)**
```
Database Schema:

┌────────────────────────────────────┐
│ Review                             │
├────────────────────────────────────┤
│ id                  (PK)           │
│ projectId           (FK, unique)   │
│ clientId            (FK → User)    │
│ freelancerId        (FK → User)    │
│ overallRating       (Float 1-5)    │
│ communicationRating (Float 1-5)    │
│ qualityRating       (Float 1-5)    │
│ timelinessRating    (Float 1-5)    │
│ testimonial         (Text)         │
│ wouldRecommend      (Boolean)      │
│ images              (String[])     │
│ isVerified          (Boolean)      │
│ isPublished         (Boolean)      │
│ isFeatured          (Boolean)      │
│ helpfulCount        (Int)          │
│ adminReply          (Text)         │
│ repliedAt           (DateTime)     │
│ createdAt                          │
│ updatedAt                          │
└────────────────────────────────────┘

Operations (src/lib/db/review.db.ts):
├── createReview(projectId, clientId, data)
├── getReviewById(reviewId)
├── getProjectReview(projectId)
├── getFreelancerReviews(freelancerId)
├── updateReview(reviewId, data)
├── getAllReviews(filters)
├── featureReview(reviewId)
├── rejectReview(reviewId)
└── getAverageRating(freelancerId)
```

#### **CONTROLLER (Logic Layer)**
```
Files:
├── api/client/projects/[projectId]/review/route.ts
│   ├── POST handler (submit review)
│   ├── Authenticate client
│   ├── Check project is completed
│   ├── Validate review data
│   ├── Create review (MODEL)
│   ├── Update freelancer rating (MODEL)
│   ├── Send thank you email (SERVICE)
│   └── Return response
│
├── api/reviews/route.ts
│   ├── GET all published reviews
│   ├── Pagination
│   ├── Filtering by:
│   │   ├─ Rating
│   │   ├─ Service type
│   │   └─ Date
│   └── Sorting options
│
├── api/admin/reviews/[reviewId]/route.ts
│   ├── PATCH approve/feature review
│   ├── POST reply to review
│   ├── DELETE reject review
│   └── Admin authentication
│
└── lib/trpc/routers/review.router.ts
    ├── getReviewsList
    ├── submitReview
    ├── getFreelancerReviews
    └── getReviewStats
```

#### **VIEW (Presentation Layer)**
```
Pages:
├── app/(client)/projects/[projectId]/review/page.tsx
│   ├── Project completion status check
│   ├── Review form display
│   └── Submit button
│
├── app/(public)/reviews/page.tsx
│   ├── Reviews list
│   ├── Filter & search
│   ├── Pagination
│   └── Sorting options
│
└── app/(admin)/reviews/page.tsx
    ├── Pending reviews table
    ├── Published reviews table
    ├── Approve/Reject actions
    └── Reply functionality

Components:
├── components/forms/client/review-form.tsx
│   ├── Overall rating (star input)
│   ├── Communication rating
│   ├── Quality rating
│   ├── Timeliness rating
│   ├── "Would recommend?" Y/N
│   ├── Testimonial textarea
│   ├── Image upload (max 3)
│   ├── Publish checkbox
│   └── Submit button
│
├── components/cards/review-card.tsx
│   ├── Star rating display
│   ├── Client name & avatar
│   ├── Project type
│   ├── Testimonial text
│   ├── Project images carousel
│   ├── Helpful button + count
│   ├── Admin reply (if exists)
│   └── Date posted
│
├── components/sections/testimonial-section.tsx (Landing page)
│   ├── Featured reviews carousel
│   ├── Auto-play rotation
│   ├── Manual navigation
│   └── Rating display
│
└── components/buttons/helpful-button.tsx
    ├── Vote button
    ├── Count display
    └── User has voted indicator
```

#### **Supporting Files**
```
Services:
├── lib/utils/rating-calculation.ts
│   ├── calculateAverageRating(freelancerId)
│   ├── calculateRatingDistribution()
│   └── getFreelancerBadges()
│
├── lib/email/templates/review-request.ts
│   └─ Email template
│
├── lib/email/templates/review-thank-you.ts
│   └─ Thank you email
│
└── lib/email/email-service.ts
    ├── sendReviewRequest()
    ├── sendReviewThankYou()
    └── sendAdminNotification()

Automation:
├── lib/cron/send-review-requests.ts
│   ├─ Trigger 1 day after project completed
│   ├─ Check if review already submitted
│   └─ Send review request email
│
└── lib/cron/send-review-reminders.ts
    └─ Send reminder after 7 days if not reviewed

Hooks:
├── hooks/useReviews.ts
│   ├── submitReview()
│   ├── getFreelancerReviews()
│   ├── markAsHelpful()
│   └── getReviewsList()
│
└── hooks/useRating.ts
    ├── getFreelancerRating()
    ├── getRatingDistribution()
    └── getFreelancerBadges()

Types:
├── types/review.ts
│   ├── Review interface
│   ├── ReviewStatus enum
│   ├── RatingBreakdown interface
│   └── FreelancerBadge enum

Validation:
└── lib/utils/validation.ts
    ├── reviewSchema (Zod)
    ├── ratingSchema
    ├── testimonialSchema
    └── imageUploadSchema

Gamification:
└── lib/utils/badges.ts
    ├── "Top Rated" badge logic (4.8+ rating, 20+ projects)
    ├── "Rising Star" badge logic (4.5+ rating, 5-19 projects)
    └── "Verified" badge logic (completed 1st project)
```

### Data Flow:
```
1. PROJECT MARKED AS COMPLETED
   ↓
2. SYSTEM WAIT 24 HOURS
   ↓
3. CRON JOB TRIGGERS (send-review-requests.ts)
   ├─ Check all completed projects
   ├─ Check if review already exists
   ├─ Generate review token
   └─ Send email with review link (SERVICE)
   ↓
4. CLIENT RECEIVES EMAIL
   ↓
5. CLIENT CLICKS REVIEW LINK
   ↓
6. VIEW (review/page.tsx)
   ├─ Authenticate client
   ├─ Load project details
   ├─ Display review form
   └─ Pre-fill data if possible
   ↓
7. CLIENT FILLS REVIEW FORM
   ├─ Rate on 4 dimensions (1-5 stars)
   ├─ Answer recommendation question
   ├─ Write testimonial
   ├─ Upload screenshots
   └─ Choose to publish
   ↓
8. CLIENT-SIDE VALIDATION
   ├─ Check minimum testimonial length (50 chars)
   ├─ Ensure all ratings filled
   └─ Validate images
   ↓
9. CLIENT SUBMITS
   ↓
10. CONTROLLER (POST /api/client/projects/[projectId]/review)
    ├─ Authenticate client
    ├─ Verify project ownership
    ├─ SERVER-SIDE VALIDATION
    ├─ Upload images if any (SERVICE)
    ├─ Create review (MODEL)
    ├─ Update freelancer rating (MODEL)
    │   └─ Recalculate average rating
    ├─ Check for badge eligibility (SERVICE)
    ├─ Send thank you email (SERVICE)
    ├─ Send admin notification (if featured choice)
    └─ Return response
    ↓
11. MODEL (lib/db/review.db.ts)
    ├─ createReview() → Write to DB
    └─ updateFreelancerRating()
    ↓
12. SERVICE (Multiple)
    ├─ File upload service
    ├─ Rating calculation service
    ├─ Badge assignment service
    ├─ Email service
    └─ Notification service
    ↓
13. RESPONSE
    └─ Return success to VIEW
    ↓
14. VIEW
    ├─ Show thank you message
    ├─ Offer discount code
    └─ Redirect to freelancer profile
    ↓
15. ADMIN REVIEWS PENDING REVIEWS
    ↓
16. VIEW (admin/reviews/page.tsx)
    ├─ Show pending reviews table
    ├─ Admin moderates content
    └─ Approve, reject, or feature
    ↓
17. CONTROLLER (PATCH /api/admin/reviews/[reviewId])
    ├─ Authenticate admin
    ├─ Update review status
    ├─ Send approval email to client
    └─ Trigger notification
    ↓
18. REVIEW APPEARS ON LANDING PAGE
    ↓
19. VIEW (public/reviews/page.tsx + hero-section.tsx)
    ├─ Fetch published reviews (MODEL)
    ├─ Sort by featured first
    ├─ Display in carousel
    ├─ Show all reviews with filters
    └─ Allow "helpful" voting
    ↓
20. USER MARKS REVIEW AS HELPFUL
    ↓
21. CONTROLLER (PATCH /api/reviews/[reviewId]/helpful)
    ├─ Increment helpful count
    └─ Track user vote
    ↓
22. VIEW
    └─ Update helpful count display
```

---

## 5. PAYMENT PROCESSING

### Overview
Complete payment flow dari invoice generation hingga receipt sending.

### MVC Breakdown:

#### **MODEL (Data Layer)**
```
Database Schema:

┌────────────────────────────────────┐
│ Invoice                            │
├────────────────────────────────────┤
│ id              (PK)               │
│ invoiceNo       (unique)           │
│ projectId       (FK, unique)       │
│ clientId        (FK → User)        │
│ amount          (Float)            │
│ tax             (Float, default 0) │
│ discount        (Float, default 0) │
│ totalAmount     (Float)            │
│ status          (enum)             │
│ dueDate         (DateTime)         │
│ paidAt          (DateTime)         │
│ paymentMethod   (String)           │
│ transactionId   (String)           │
│ items           (JSON)             │
│ notes           (Text)             │
│ createdAt                          │
│ updatedAt                          │
└────────────────────────────────────┘

┌────────────────────────────────────┐
│ Payment                            │
├────────────────────────────────────┤
│ id              (PK)               │
│ invoiceId       (FK → Invoice)     │
│ amount          (Float)            │
│ paymentMethod   (String)           │
│ transactionId   (unique)           │
│ status          (enum)             │
│ metadata        (JSON)             │
│ paidAt          (DateTime)         │
│ createdAt                          │
└────────────────────────────────────┘

Operations (src/lib/db/invoice.db.ts, payment.db.ts):
├── createInvoice(projectId, data)
├── getInvoiceById(invoiceId)
├── updateInvoiceStatus(invoiceId, status)
├── createPayment(invoiceId, data)
└── getPaymentByTransactionId(transactionId)
```

#### **CONTROLLER (Logic Layer)**
```
Files:
├── lib/payment/invoice-generator.ts
│   ├── generateInvoiceNumber()
│   ├── calculateTotalAmount()
│   ├── createInvoicePDF()
│   └── sendInvoiceEmail()
│
├── api/client/invoices/route.ts
│   ├── GET list client invoices
│   ├── Paginate & filter
│   └── Return invoice summaries
│
├── api/client/invoices/[invoiceId]/route.ts
│   ├── GET invoice details
│   ├── Generate PDF
│   └── Download option
│
├── api/payment/checkout/route.ts
│   ├── POST handler
│   ├── Authenticate client
│   ├── Verify invoice exists
│   ├── Call payment gateway (Midtrans)
│   ├── Create payment session
│   ├── Return payment URL/token
│   └── Redirect to payment gateway
│
├── api/payment/webhook/midtrans.ts
│   ├── Webhook receiver from Midtrans
│   ├── Verify webhook signature
│   ├── Parse transaction status
│   ├── Update invoice status (MODEL)
│   ├── Update project status
│   ├── Send receipt email (SERVICE)
│   ├── Update freelancer balance
│   └── Return 200 OK
│
├── api/payment/receipt/route.ts
│   ├── GET generate receipt
│   ├── Create PDF receipt
│   └── Send email
│
└── lib/payment/midtrans.ts
    ├── initiateMidtransClient()
    ├── createSnapshot()
    ├── verifyPayment()
    └── handleCallback()
```

#### **VIEW (Presentation Layer)**
```
Pages:
├── app/(client)/invoices/page.tsx
│   ├── Invoices table
│   ├── Status filters
│   ├── Sort options
│   ├── Download/Pay actions
│   └── Pagination
│
└── app/(client)/invoices/[invoiceId]/page.tsx
    ├── Invoice details
    ├── Project info
    ├── Item breakdown
    ├── "Pay Now" button
    ├── Download invoice button
    └── Payment history

Components:
├── components/cards/invoice-card.tsx
│   ├── Invoice number
│   ├── Amount
│   ├── Status badge
│   ├── Due date
│   ├── Action buttons
│   └── Download icon
│
├── components/forms/payment/invoice-form.tsx
│   ├── Display mode (read-only)
│   └── Download button
│
└── Redirect to Payment Gateway
    └─ Midtrans Snap interface
```

#### **Supporting Files**
```
Services:
├── lib/payment/midtrans.ts
│   ├─ Midtrans SDK setup
│   ├─ Create payment token
│   ├─ Verify payment
│   └─ Handle webhook
│
├── lib/email/templates/invoice.ts
│   └─ Invoice email template
│
├── lib/email/templates/payment-confirmation.ts
│   └─ Payment confirmation email
│
└── lib/email/email-service.ts
    ├── sendInvoice()
    ├── sendPaymentConfirmation()
    └── sendPaymentReminder()

PDF Generation:
└── lib/payment/invoice-generator.ts
    ├── generateInvoicePDF()
    ├── generateReceiptPDF()
    └── attachToEmail()

Hooks:
├── hooks/usePayment.ts
│   ├── getInvoices()
│   ├── getInvoiceDetails()
│   ├── initiateCheckout()
│   └── paymentStatus notification
│
└── hooks/useInvoice.ts
    ├── Download PDF
    └── Email invoice

Types:
├── types/payment.ts
│   ├── Invoice interface
│   ├── Payment interface
│   ├── InvoiceStatus enum
│   ├── PaymentStatus enum
│   └── PaymentMethod enum

Validation:
└── lib/utils/validation.ts
    ├── invoiceSchema
    ├── paymentSchema
    └── withdrawalSchema
```

### Data Flow:
```
1. PROJECT ASSIGNED TO FREELANCER
   ↓
2. SYSTEM CREATES INVOICE
   ├─ Generate invoice number: INV-YYYYMMDD-XXXX
   ├─ Calculate amount from project budget
   ├─ Add tax (if applicable)
   ├─ Apply discounts
   ├─ Calculate total
   └─ Save to DB (MODEL)
   ↓
3. SEND INVOICE EMAIL (SERVICE)
   ├─ Create invoice PDF
   ├─ Email to client (lib/email/)
   └─ Include payment link
   ↓
4. CLIENT RECEIVES EMAIL & CLICKS PAYMENT LINK
   ↓
5. CLIENT VIEWS INVOICE
   ↓
6. VIEW (invoices/[invoiceId]/page.tsx)
   ├─ Display invoice details
   ├─ Show payment breakdown
   └─ "Pay Now" button
   ↓
7. CLIENT CLICKS "PAY NOW"
   ↓
8. CONTROLLER (POST /api/payment/checkout)
   ├─ Authenticate client
   ├─ Verify invoice not yet paid
   ├─ SERVER-SIDE VALIDATION
   ├─ Call Midtrans API (SERVICE)
   │   └─ Create payment snapshot
   ├─ Return snap token
   └─ Redirect to Midtrans
   ↓
9. CLIENT ENTERS PAYMENT METHOD
   ├─ Card details OR
   ├─ Virtual account OR
   ├─ E-wallet (GoPay, OVO, Dana) OR
   └─ QRIS
   ↓
10. PAYMENT GATEWAY PROCESSES PAYMENT
    └─ Midtrans handles payment
    ↓
11. PAYMENT GATEWAY RETURNS TO CALLBACK URL
    ├─ Success / Failed
    └─ Transaction ID
    ↓
12. CLIENT REDIRECTED TO RECEIPT PAGE
    └─ Show payment status
    ↓
13. WEBHOOK RECEIVED (async)
    ↓
14. CONTROLLER (POST /api/payment/webhook/midtrans)
    ├─ Verify webhook signature
    ├─ Parse transaction status
    ├─ Extract transaction ID
    └─ Process based on status:
        ├─ SUCCESS:
        │   ├─ Update invoice status to PAID (MODEL)
        │   ├─ Update project status to ASSIGNED
        │   ├─ Calculate freelancer payment
        │   ├─ Update freelancer balance
        │   ├─ Create payment record (MODEL)
        │   ├─ Send confirmation email (SERVICE)
        │   ├─ Send admin notification
        │   └─ Send freelancer notification
        │
        ├─ PENDING:
        │   └─ Update invoice status to PENDING
        │
        └─ FAILED:
            ├─ Update invoice status to CANCELLED
            └─ Send retry email to client
    ↓
15. RESPONSE
    └─ Return 200 OK to Midtrans
    ↓
16. CLIENT RECEIVES CONFIRMATION EMAIL
    ├─ Receipt attached
    ├─ Project details
    └─ Next steps
    ↓
17. FREELANCER RECEIVES NOTIFICATION
    ├─ Project is now assigned
    ├─ Client paid
    └─ Can start working
    ↓
18. ADMIN RECEIVES NOTIFICATION
    └─ New payment recorded
```

---

## 6. ADMIN DASHBOARD

### Overview
Comprehensive admin panel untuk manage semua aspek platform.

### MVC Breakdown:

#### **MODEL (Data Layer)**
```
Admin operations involve multiple models:
├── User queries (clients, freelancers, users)
├── Project queries (all projects, status filtering)
├── Bid queries (approve/reject bids)
├── Review queries (moderate reviews)
├── Payment queries (invoices, withdrawals, receipts)
├── Analytics queries (revenue, metrics, charts)
└── Freelancer application queries

All routed melalui src/lib/db/ files
```

#### **CONTROLLER (Logic Layer)**
```
Files:
├── api/admin/dashboard/route.ts
│   ├── GET dashboard metrics
│   ├── Calculate KPIs
│   └── Aggregate data
│
├── api/admin/projects/route.ts
│   ├── GET all projects with filters
│   └── Return paginated list
│
├── api/admin/projects/[projectId]/route.ts
│   ├── GET project details
│   ├── PATCH assign freelancer
│   ├── PATCH change project status
│   └── POST add manual milestone
│
├── api/admin/freelancers/route.ts
│   ├── GET freelancer list with metrics
│   └── Filter by status/rating
│
├── api/admin/freelancers/applications/[appId]/route.ts
│   ├── PATCH approve application
│   ├── PATCH reject with reason
│   └── POST send feedback
│
├── api/admin/reviews/[reviewId]/route.ts
│   ├── PATCH approve review
│   ├── PATCH feature review
│   ├── DELETE reject review
│   └── POST add admin reply
│
├── api/admin/payments/route.ts
│   ├── GET all invoices
│   ├── GET payment history
│   └── Filter/sort options
│
├── api/admin/payments/withdrawals/[id]/route.ts
│   ├── PATCH approve withdrawal
│   ├── PATCH reject withdrawal
│   └── POST process withdrawal
│
└── api/admin/analytics/route.ts
    ├── GET revenue metrics
    ├── GET project statistics
    ├── GET client metrics
    ├── GET freelancer metrics
    └── GET service type analytics

lib/trpc/routers/admin.router.ts
├── Dashboard data queries
├── Management mutations
└── Analytics queries
```

#### **VIEW (Presentation Layer)**
```
Pages:
├── app/(admin)/layout.tsx
│   └─ Admin sidebar + header
│
├── app/(admin)/dashboard/page.tsx
│   ├─ Key metrics cards
│   ├─ Revenue chart
│   ├─ Project status distribution
│   ├─ Service popularity
│   ├─ Recent activity feed
│   └─ Top performers leaderboard
│
├── app/(admin)/projects/page.tsx
│   ├─ Projects table
│   ├─ Status badges
│   ├─ Filter & search
│   ├─ Bulk actions
│   ├─ Assign freelancer modal
│   └─ View project details
│
├── app/(admin)/freelancers/page.tsx
│   ├─ Freelancers table
│   ├─ Performance metrics
│   ├─ Filter by rating/status
│   └─ View profile button
│
├── app/(admin)/freelancers/applications/page.tsx
│   ├─ Pending applications table
│   ├─ Review application
│   ├─ Approve/Reject buttons
│   └─ Send feedback modal
│
├── app/(admin)/clients/page.tsx
│   ├─ Clients table
│   ├─ Lifetime value
│   ├─ Projects count
│   └─ Contact history
│
├── app/(admin)/reviews/page.tsx
│   ├─ Pending reviews table
│   ├─ Published reviews table
│   ├─ Moderation actions
│   ├─ Feature/Unfeature
│   └─ Reply modal
│
├── app/(admin)/payments/invoices/page.tsx
│   ├─ All invoices table
│   ├─ Status filters
│   ├─ Download invoice
│   └─ View payment details
│
├── app/(admin)/payments/withdrawals/page.tsx
│   ├─ Pending withdrawals
│   ├─ Approve/Reject buttons
│   ├─ Processing status
│   └─ Payment proof upload
│
└── app/(admin)/analytics/page.tsx
    ├─ Date range selector
    ├─ Revenue charts
    ├─ Project metrics
    ├─ Service analytics
    ├─ Export to PDF/Excel
    └─ Export buttons

Components:
├── components/layout/admin-sidebar.tsx
│   ├─ Navigation menu
│   ├─ User profile
│   └─ Logout button
│
├── components/tables/projects-table.tsx
│   ├─ Sortable columns
│   ├─ Filter chips
│   ├─ Bulk checkboxes
│   └─ Action buttons
│
├── components/tables/freelancers-table.tsx
│   ├─ Performance metrics
│   ├─ Availability status
│   └─ Quick actions
│
├── components/tables/invoices-table.tsx
│   ├─ Status badge
│   ├─ Amount
│   ├─ Due date
│   └─ Download button
│
├── components/charts/revenue-chart.tsx
│   ├─ Line/Bar chart
│   ├─ Monthly breakdown
│   └─ Interactive legend
│
├── components/charts/project-status-chart.tsx
│   ├─ Pie chart
│   ├─ Status breakdown
│   └─ Percentages
│
├── components/modals/assign-freelancer-modal.tsx
│   ├─ Freelancer search
│   ├─ Skills comparison
│   ├─ Rating display
│   ├─ Select button
│   └─ Send notification
│
└── components/modals/feedback-modal.tsx
    ├─ Message textarea
    ├─ Character count
    └─ Send button
```

#### **Supporting Files**
```
Services:
├── lib/db/analytics.db.ts
│   ├─ Revenue queries
│   ├─ Project metrics
│   └─ User metrics
│
├── lib/email/templates/freelancer-approved.ts
│   └─ Approval email
│
├── lib/email/templates/freelancer-rejected.ts
│   └─ Rejection email
│
└── lib/notifications/admin-alerts.ts
    ├─ New project notification
    ├─ New freelancer application
    └─ Payment received alert

Hooks:
├── hooks/useAdmin.ts
│   ├── getDashboardMetrics()
│   ├── getProjects()
│   ├── getFreelancers()
│   ├── assignFreelancer()
│   └── moderateReview()
│
└── hooks/useAnalytics.ts
    ├── getRevenueData()
    ├── getProjectMetrics()
    └── exportData()

Types:
├── types/admin.ts
│   ├─ AdminDashboardMetrics
│   ├─ ProjectManagement
│   ├─ FreelancerApplication
│   └─ ReviewModeration

Middleware:
└── lib/auth/admin-middleware.ts
    └─ Check user is admin role
```

---

## 7. REAL-TIME NOTIFICATIONS

### Overview
Sistem notifikasi real-time untuk semua user roles.

### MVC Breakdown:

#### **CONTROLLER (Logic Layer)**
```
Files:
├── lib/notifications/pusher.ts
│   ├── Initialize Pusher client
│   ├── Trigger events
│   └── Subscribe to channels
│
├── api/notifications/route.ts
│   ├── GET user notifications
│   ├── Pagination
│   └── Filter by type
│
└── api/notifications/[notificationId]/route.ts
    ├── PATCH mark as read
    ├── DELETE notification
    └── Mark all as read

Events:
├── project_submitted (client subscribes)
├── project_assigned (freelancer subscribes)
├── bid_placed (admin & client subscribe)
├── milestone_completed (client & freelancer)
├── project_completed (all parties)
├── payment_received (admin & freelancer)
└── review_submitted (admin)
```

#### **VIEW (Presentation Layer)**
```
Components:
├── components/notifications/notification-bell.tsx
│   ├─ Bell icon
│   ├─ Unread count badge
│   ├─ Click to open dropdown
│   └─ Mark all as read button
│
├── components/notifications/notification-dropdown.tsx
│   ├─ List of recent notifications
│   ├─ Scroll for more
│   ├─ View all link
│   └─ Notification options menu
│
├── components/notifications/notification-item.tsx
│   ├─ Icon by notification type
│   ├─ Message text
│   ├─ Timestamps
│   ├─ Mark as read toggle
│   └─ Delete button
│
└── app/notifications/page.tsx
    ├─ Full notifications history
    ├─ Filter by type
    ├─ Search
    ├─ Pagination
    └─ Mark as read / delete
```

#### **Supporting Files**
```
Services:
├── lib/notifications/notification-service.ts
│   ├─ Build notification object
│   ├─ Route to appropriate channel
│   ├─ Handle persistence
│   └─ Trigger email if needed
│
└── lib/notifications/channels.ts
    ├─ Define channel names
    └─ Map to user roles

Model:
├── lib/db/notification.db.ts
    ├── createNotification()
    ├── markAsRead()
    └── getNotifications()

Types:
├── types/notification.ts
    ├─ Notification interface
    ├─ NotificationType enum
    ├─ NotificationPayload
    └─ Channel definitions

Hooks:
├── hooks/useNotifications.ts
    ├── getNotifications()
    ├── subscribe to channel
    ├── markAsRead()
    └── deleteNotification()

Real-time Client:
└── lib/pusher-client.ts
    ├─ Pusher client initialization
    ├─ Channel subscription
    │   └─ user-{userId}
    │   └─ admin-alerts
    └─ Bind event handlers
```

### Data Flow:
```
1. IMPORTANT EVENT OCCURS
   └─ Project submitted, Bid placed, Payment received, etc.
   ↓
2. SYSTEM TRIGGERS NOTIFICATION
   ↓
3. CONTROLLER (API handling event)
   ├─ Create notification object
   ├─ Save to DB (MODEL)
   ├─ Trigger Pusher event (SERVICE)
   └─ Send email if subscriber opted in
   ↓
4. PUSHER SERVICE
   ├─ Broadcast to channel
   └─ Deliver to subscribed clients
   ↓
5. CLIENT RECEIVES REAL-TIME EVENT
   ├─ Hook (useNotifications) captures event
   └─ Update component state
   ↓
6. VIEW
   ├─ Show notification bell badge count
   ├─ Add item to dropdown
   ├─ Update notification page
   └─ Optional: show toast notification
   ↓
7. USER CLICKS NOTIFICATION
   ├─ Mark as read (MODEL)
   ├─ Navigate to related page
   └─ Close notification
```

---

## 📊 MVC SUMMARY TABLE

| Feature | Model | View | Controller |
|---------|-------|------|-----------|
| Authentication | User DB ops | Login/Register pages | Auth API routes + NextAuth |
| Projects (Client) | Project, Milestone DB | Project pages, forms | Project API routes |
| Bidding | Bid DB | Board, bid modal | Bid API routes |
| Reviews | Review, Freelancer DB | Review form, display | Review API routes |
| Payment | Invoice, Payment DB | Invoice pages | Payment API + webhook |
| Admin | All models | Admin pages, charts | Admin API routes |
| Notifications | Notification DB | Bell, dropdown, page | Notification API + Pusher |

---

## 🔄 COMPLETE DATA FLOW: Client Project Submission to Completion

```
┌─────────────────────────────────────────────────────────────┐
│ 1. CLIENT SUBMITS PROJECT                                  │
│    ├─ Fill multi-step form (VIEW)                         │
│    ├─ Client-side validation (React Hook Form + Zod)      │
│    └─ Submit to API                                        │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ 2. CONTROLLER PROCESSES                                     │
│    ├─ POST /api/client/projects                           │
│    ├─ Authenticate client                                  │
│    ├─ Server-side validation                               │
│    ├─ Upload files (SERVICE)                               │
│    └─ Create project (MODEL)                               │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ 3. MODEL OPERATIONS                                          │
│    ├─ Insert Project record                                │
│    ├─ Insert Milestone records                             │
│    ├─ Create Invoice                                        │
│    └─ Update freelancer availability                        │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ 4. SERVICES TRIGGERED                                       │
│    ├─ Send confirmation email (SERVICE)                    │
│    ├─ Trigger notification (SERVICE)                       │
│    └─ Broadcast to admin (Pusher)                          │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ 5. FREELANCERS SEE PROJECT                                  │
│    ├─ VIEW fetches available projects (CONTROLLER)         │
│    ├─ Display in board (VIEW)                              │
│    └─ Show relevant projects by skills                      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ 6. FREELANCER PLACES BID                                    │
│    ├─ Fill bid form (VIEW)                                 │
│    ├─ Submit to CONTROLLER                                 │
│    ├─ Create Bid (MODEL)                                   │
│    └─ Notify admin & client (SERVICE)                      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ 7. ADMIN REVIEWS BIDS                                       │
│    ├─ VIEW displays bids (CONTROLLER: GET /api/admin/)     │
│    ├─ Admin selects best bid                               │
│    ├─ CONTROLLER accepts bid                               │
│    ├─ MODEL updates Project with freelancerId              │
│    ├─ Notify freelancer (SERVICE)                          │
│    └─ Generate Invoice                                      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ 8. CLIENT MAKES PAYMENT                                     │
│    ├─ VIEW displays invoice                                │
│    ├─ Click "Pay Now"                                      │
│    ├─ CONTROLLER initiates payment (Midtrans)              │
│    ├─ USER completes payment                               │
│    └─ Midtrans webhook (CONTROLLER)                        │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ 9. PAYMENT CONFIRMED                                        │
│    ├─ MODEL update Invoice status to PAID                  │
│    ├─ MODEL update Project status to IN_PROGRESS           │
│    ├─ MODEL update Freelancer balance                      │
│    ├─ SERVICE send confirmation emails                     │
│    └─ SERVICE trigger notifications                        │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ 10. FREELANCER WORKS ON PROJECT                             │
│    ├─ VIEW displays project workspace                      │
│    ├─ Upload deliverables (CONTROLLER)                    │
│    ├─ Add milestone updates                                │
│    ├─ Chat with client (Real-time via Pusher)            │
│    └─ CLIENT approves milestones                           │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ 11. PROJECT COMPLETED                                       │
│    ├─ CLIENT marks project complete (VIEW)                │
│    ├─ CONTROLLER updates status (MODEL)                   │
│    ├─ Trigger AUTO-RESPONSE: Send review request          │
│    └─ CRON sends review email after 24 hours              │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ 12. CLIENT SUBMITS REVIEW                                   │
│    ├─ VIEW displays review form                            │
│    ├─ Fill ratings, testimonial, images                    │
│    ├─ CONTROLLER creates Review (MODEL)                   │
│    ├─ SERVICE calculate freelancer rating                 │
│    ├─ Check badge eligibility                              │
│    └─ SERVICE send thank you email                         │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ 13. ADMIN MODERATES REVIEW                                  │
│    ├─ VIEW displays pending reviews                        │
│    ├─ ADMIN approves/rejects (CONTROLLER)                 │
│    ├─ MODEL updates Review status                         │
│    └─ FEATURE if excellent review                          │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ 14. REVIEW APPEARS ON LANDING PAGE                          │
│    ├─ VIEW fetches published reviews (CONTROLLER)          │
│    ├─ Display in testimonial section                       │
│    ├─ Featured reviews show first                          │
│    └─ Users can mark as helpful                            │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ 15. FREELANCER REQUESTS WITHDRAWAL                          │
│    ├─ VIEW displays earnings & withdrawal form             │
│    ├─ CONTROLLER processes withdrawal request              │
│    ├─ MODEL creates Withdrawal record                      │
│    ├─ Wait for admin approval                              │
│    └─ ADMIN approves (CONTROLLER)                          │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ 16. COMPLETE CYCLE                                          │
│    ├─ Payment sent to freelancer                           │
│    ├─ PROJECT cycle complete                               │
│    ├─ DATA persisted in DATABASE                           │
│    └─ FEEDBACK available for future improvements           │
└─────────────────────────────────────────────────────────────┘
```

