# Testing Guide - AG Project Hub

## Overview

This guide provides comprehensive testing procedures for all features implemented in AG Project Hub.

## Test Environment Setup

### Prerequisites
- PostgreSQL running at `localhost:5432`
- Dev server running at `http://localhost:3000`
- Postman or similar API testing tool
- Test database seeded with data

### Start Testing

```bash
# Terminal 1: Start dev server
npm run dev

# Terminal 2: Open Prisma Studio for DB inspection
npx prisma studio
```

---

## 1. Authentication Testing

### 1.1 User Registration

**Endpoint**: `POST /api/auth/register`

#### Test Case 1.1.1: Valid Registration
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePassword123!",
  "role": "CLIENT"
}
```

**Expected Result**: 
- Status: 201
- Returns user object with `id`, `name`, `email`, `role`
- Password NOT included in response
- User created in database

#### Test Case 1.1.2: Invalid Email
```json
{
  "name": "Jane Doe",
  "email": "invalid-email",
  "password": "SecurePassword123!",
  "role": "FREELANCER"
}
```

**Expected Result**: 
- Status: 400 or 422
- Error message: "Invalid email format"

#### Test Case 1.1.3: Duplicate Email
```json
{
  "name": "Duplicate User",
  "email": "john@example.com",
  "password": "Password123!",
  "role": "CLIENT"
}
```

**Expected Result**: 
- Status: 409
- Error message: "Email already exists"

#### Test Case 1.1.4: Missing Required Fields
```json
{
  "name": "Test User",
  "email": "test@example.com"
}
```

**Expected Result**: 
- Status: 400
- Error message: "Missing required fields"

---

### 1.2 Sign In

**Endpoint**: `GET /auth/signin`

#### Test Case 1.2.1: Credentials Sign In
1. Navigate to `http://localhost:3000/auth/signin`
2. Enter email: `john@example.com`
3. Enter password: `SecurePassword123!`
4. Click "Sign In"

**Expected Result**:
- Redirects to `/client` (for CLIENT role)
- Session token created in cookies
- User profile visible

#### Test Case 1.2.2: Invalid Credentials
1. Enter email: `john@example.com`
2. Enter password: `WrongPassword`
3. Click "Sign In"

**Expected Result**:
- Error message: "Invalid credentials"
- Stays on sign-in page
- No session created

#### Test Case 1.2.3: Google OAuth (if configured)
1. Click "Sign in with Google"
2. Complete Google authentication

**Expected Result**:
- User created/updated in database
- Redirects to appropriate dashboard
- Session created with user role

---

## 2. User Profile Testing

### 2.1 Get Profile

**Endpoint**: `GET /api/users/profile`

**Setup**: Authenticated as `john@example.com`

```bash
curl -X GET http://localhost:3000/api/users/profile \
  -H "Cookie: next-auth.session-token=<your-token>"
```

**Expected Result**:
- Status: 200
- Returns user object with `id`, `name`, `email`, `image`, `role`

### 2.2 Update Profile

**Endpoint**: `PUT /api/users/profile`

```json
{
  "name": "John Updated",
  "image": "https://example.com/avatar.jpg"
}
```

**Expected Result**:
- Status: 200
- Database updated with new values
- Returns updated user object

### 2.3 Unauthenticated Access

**Setup**: No authentication token

**Expected Result**:
- Status: 401
- Error message: "Unauthorized"

---

## 3. Project Management Testing

### 3.1 Create Project

**Endpoint**: `POST /api/projects`

**Setup**: Authenticated as client

```json
{
  "title": "Website Redesign",
  "description": "Modern responsive website redesign",
  "budget": 5000000,
  "deadline": "2026-03-31",
  "category": "web_development",
  "skills": ["React", "Next.js", "TailwindCSS"]
}
```

**Expected Result**:
- Status: 201
- Project created with `status: 'OPEN'`
- Project owner is authenticated user
- Timestamps created

### 3.2 Get Projects

**Endpoint**: `GET /api/projects`

**Setup**: Authenticated user

**Expected Result**:
- Status: 200
- Returns paginated list of user's projects
- Clients see their posted projects
- Freelancers see open projects

### 3.3 Get Project Details

**Endpoint**: `GET /api/projects/[id]`

**Expected Result**:
- Status: 200
- Returns project with full details including bids count

### 3.4 Update Project

**Endpoint**: `PUT /api/projects/[id]`

**Setup**: Authenticated as project owner

```json
{
  "title": "Website Redesign - Updated",
  "budget": 6000000
}
```

**Expected Result**:
- Status: 200
- Only project owner can update
- Database reflects changes

### 3.5 Delete Project

**Endpoint**: `DELETE /api/projects/[id]`

**Expected Result**:
- Status: 200
- Status: 403 if not owner
- Project soft-deleted from database

---

## 4. Bidding System Testing

### 4.1 Create Bid

**Endpoint**: `POST /api/bids`

**Setup**: Authenticated as freelancer

```json
{
  "projectId": "project-uuid",
  "proposalAmount": 4500000,
  "deliveryDays": 14,
  "coverLetter": "I have 5 years of experience in web development"
}
```

**Expected Result**:
- Status: 201
- Bid created with `status: 'PENDING'`
- Bid associated with freelancer user
- Timestamp recorded

### 4.2 Get Bids

**Endpoint**: `GET /api/bids`

**Setup**: Authenticated user

**Expected Result**:
- Status: 200
- Clients see bids on their projects
- Freelancers see their submitted bids

### 4.3 Update Bid Status

**Endpoint**: `PATCH /api/bids/[id]`

**Setup**: Authenticated as project client

```json
{
  "status": "ACCEPTED"
}
```

**Expected Result**:
- Status: 200
- Bid status changed to `ACCEPTED`
- Rejected bids remain with `REJECTED` status

---

## 5. Invoice Management Testing

### 5.1 Create Invoice

**Endpoint**: `POST /api/invoices`

**Setup**: Authenticated as client, after accepting bid

```json
{
  "projectId": "project-uuid",
  "bidId": "bid-uuid",
  "amount": 4500000,
  "description": "Phase 1: Design & Frontend"
}
```

**Expected Result**:
- Status: 201
- Invoice created with `status: 'DRAFT'`
- Due date set to 30 days from now
- Invoice ID returned

### 5.2 Get Invoices

**Endpoint**: `GET /api/invoices`

**Setup**: Authenticated user

**Expected Result**:
- Status: 200
- Clients see invoices they sent
- Freelancers see invoices they received

### 5.3 Update Invoice Status

**Endpoint**: `PATCH /api/invoices/[id]`

**Setup**: Authenticated

```json
{
  "status": "SENT"
}
```

**Expected Result**:
- Status: 200
- Invoice status updated

---

## 6. Payment Processing Testing

### 6.1 Create Checkout Session

**Endpoint**: `POST /api/payment/checkout`

**Setup**: Authenticated as client

```json
{
  "invoiceId": "invoice-uuid",
  "amount": 4500000
}
```

**Expected Result**:
- Status: 200
- Response includes Midtrans `snapToken`
- Payment record created with `status: 'PENDING'`
- Transaction ID generated

#### Payment Amount Breakdown
```
Amount: 4,500,000
Platform Fee (10%): 450,000
Transaction Fee (2.9%): 130,500
Fixed Fee: 45,000
Total: 5,125,500
```

### 6.2 Midtrans Payment Simulation

1. Get `snapToken` from checkout response
2. Open Midtrans Snap popup (in production)
3. Use Midtrans sandbox test credentials:
   - Card: 4111111111111111
   - CVV: 123
   - Expiry: 12/25

### 6.3 Webhook Handling

**Endpoint**: `POST /api/payment/webhook`

**Setup**: Midtrans sends notification

**Expected Webhook Body**:
```json
{
  "transaction_time": "2026-02-08 10:30:00",
  "transaction_status": "settlement",
  "transaction_id": "20026-02-01-000001",
  "status_message": "The transaction has been captured successfully",
  "status_code": "200",
  "signature_key": "...",
  "server_key": "...",
  "settlement_time": "2026-02-08 11:30:00",
  "payment_type": "credit_card",
  "order_id": "invoice-uuid",
  "merchant_id": "...",
  "masked_card": "481111-1111",
  "gross_amount": "5125500.00",
  "currency": "IDR",
  "channel_response_time": "2026-02-08 10:30:05",
  "card_type": "visa",
  "bank": "bca",
  "approval_code": "1612765"
}
```

**Expected Result**:
- Status: 200
- Payment status updated to `PAID` (status_code 200)
- Invoice status updated to `PAID`
- Response: `{"status": "success"}`

#### Webhook Status Code Mapping
- `200`: PAID (settlement)
- `201`: PENDING (capture)
- `202`: PENDING (pending)
- `407`: FAILED (denied)
- `408`: FAILED (expired)

### 6.4 Invalid Webhook Signature

**Setup**: Send webhook with invalid signature_key

**Expected Result**:
- Status: 401
- Error message: "Invalid webhook signature"
- Payment NOT updated

---

## 7. Email Service Testing

### 7.1 Send Verification Email

**Endpoint**: `POST /api/email/send`

**Setup**: Must have valid `RESEND_API_KEY`

```json
{
  "to": "user@example.com",
  "subject": "Verify your email",
  "html": "<h1>Verification</h1><p>Click the link to verify</p>"
}
```

**Expected Result**:
- Status: 200
- Returns Resend `message_id`
- Email delivered to inbox (check spam folder)

### 7.2 Project Bid Notification Email

Triggered when freelancer submits bid on project

**Expected Email Content**:
- Project title and details
- Freelancer name and proposal
- Proposed amount and timeline
- Link to review bid

### 7.3 Invoice Email

Triggered when invoice is sent to freelancer

**Expected Email Content**:
- Invoice ID and due date
- Amount breakdown (subtotal, taxes, fees)
- Payment link
- Project details

### 7.4 Payment Success Email

Triggered after successful payment

**Expected Email Content**:
- Payment confirmation
- Transaction ID
- Amount charged
- Invoice details
- Download invoice option

### 7.5 Email Delivery Troubleshooting

```bash
# Check if RESEND_API_KEY is set
echo $RESEND_API_KEY

# Verify API key format
# Should start with "re_"

# Check email logs in Resend dashboard
# https://resend.com/dashboard
```

---

## 8. Authorization & Access Control Testing

### 8.1 Role-Based Access

#### Client Routes
- ✅ `/client` - Client dashboard
- ✅ `/api/projects/*` - Project CRUD
- ✅ `/api/invoices` - Invoice management
- ❌ `/freelancer/*` - Should redirect
- ❌ `/admin/*` - Should redirect (403)

#### Freelancer Routes
- ✅ `/freelancer` - Freelancer dashboard
- ✅ `/api/bids/*` - Bid management
- ❌ `/client/*` - Should redirect
- ❌ `/admin/*` - Should redirect (403)

#### Admin Routes
- ✅ `/admin/*` - Admin panel
- ✅ All API endpoints with elevated access
- ✅ User/dispute management
- ✅ Analytics and reporting

### 8.2 Test Case: Unauthorized Access

**Endpoint**: `DELETE /api/projects/[someone-else-project]`

**Setup**: Authenticated as freelancer, trying to delete client's project

**Expected Result**:
- Status: 403
- Error message: "Forbidden"
- Project not deleted

### 8.3 Test Case: Missing Authentication

**Endpoint**: `GET /api/users/profile`

**Setup**: No session token

**Expected Result**:
- Status: 401
- Redirects to `/auth/signin`

---

## 9. Database Consistency Testing

### 9.1 Transaction Atomicity

**Test**: Create payment and update invoice simultaneously

```bash
# Monitor database during webhook handling
npx prisma studio

# Trigger webhook
# Verify both payment and invoice updated or neither updated (no partial updates)
```

### 9.2 Foreign Key Constraints

**Test**: Try to create invoice without valid project

```json
{
  "projectId": "non-existent-uuid",
  "amount": 1000000
}
```

**Expected Result**:
- Status: 400 or 404
- Error message: "Project not found"
- Invoice not created

### 9.3 Data Integrity

**Test**: Check all relations are maintained

```bash
# In Prisma Studio, verify:
# - User → Projects (1-to-many)
# - Project → Bids (1-to-many)
# - Invoice → Payment (1-to-1)
# - Bid → Project & User references exist
```

---

## 10. Performance Testing

### 10.1 Load Testing

```bash
# Using Artillery (install via npm install -g artillery)
artillery quick --count 100 http://localhost:3000 > results.json
```

### 10.2 Database Query Performance

```bash
# Monitor slow queries
# Enable query logging in Prisma:
# prisma.enableQueryLogging()

# Check N+1 queries in API responses
npx prisma studio
```

---

## 11. Error Handling Testing

### 11.1 Database Errors

**Test**: Disconnect database and try API call

**Expected Result**:
- Status: 500
- Error message: "Database connection error"
- Graceful error page

### 11.2 Payment Gateway Errors

**Test**: Use invalid Midtrans server key

**Expected Result**:
- Status: 400-500
- Error message about payment gateway
- User session preserved

### 11.3 Email Service Errors

**Test**: Use invalid RESEND_API_KEY

**Expected Result**:
- Status: 500
- Error logged to console
- UI shows error message
- Request doesn't hang

---

## 12. Integration Testing

### User Journey: Complete Project Workflow

#### Step 1: Client Creates Project
```bash
POST /api/projects
{
  "title": "E-commerce Platform",
  "budget": 10000000,
  "deadline": "2026-03-31",
  "skills": ["React", "Node.js", "MongoDB"]
}
```

#### Step 2: Freelancer Views Project
```bash
GET /api/projects (as freelancer)
# Should see the newly created project
```

#### Step 3: Freelancer Submits Bid
```bash
POST /api/bids
{
  "projectId": "uuid-from-step-1",
  "proposalAmount": 8000000,
  "deliveryDays": 21,
  "coverLetter": "..."
}
```

#### Step 4: Client Receives Bid Notification
- Email sent to client
- Bid visible in project details

#### Step 5: Client Accepts Bid
```bash
PATCH /api/bids/[bid-id]
{
  "status": "ACCEPTED"
}
```

#### Step 6: Create Invoice
```bash
POST /api/invoices
{
  "projectId": "uuid-from-step-1",
  "bidId": "uuid-from-step-3",
  "amount": 8000000
}
```

#### Step 7: Client Initiates Payment
```bash
POST /api/payment/checkout
{
  "invoiceId": "uuid-from-step-6",
  "amount": 8000000
}
```

#### Step 8: Simulate Midtrans Webhook
```bash
POST /api/payment/webhook
{
  "transaction_status": "settlement",
  "status_code": "200",
  "order_id": "uuid-from-step-6",
  ...
}
```

#### Step 9: Verify Payment Complete
- Invoice status: `PAID`
- Payment record: `SUCCESS`
- Email sent to freelancer
- Project status: `IN_PROGRESS`

**Final Verification**:
```bash
GET /api/invoices
# Invoice should show status: PAID

GET /api/users/profile (as freelancer)
# Payment received should be visible in dashboard
```

---

## Checklist for Final Testing

- [ ] All registration validations working
- [ ] Authentication with credentials and OAuth
- [ ] User profile get/update endpoints
- [ ] Project CRUD operations
- [ ] Bid creation and acceptance flow
- [ ] Invoice creation and status updates
- [ ] Payment checkout creates transaction
- [ ] Midtrans webhook updates payment status
- [ ] Email notifications sent (if API key configured)
- [ ] Role-based access control enforced
- [ ] Unauthenticated users redirected to signin
- [ ] Database transactions maintain integrity
- [ ] Error messages clear and helpful
- [ ] No N+1 queries in responses
- [ ] Complete workflow from bid to payment working

---

## Support & Debugging

### Enable Debug Logging

```env
DEBUG="*"              # Enable all logs
DEBUG="prisma:*"       # Prisma logs
DEBUG="next-auth:*"    # NextAuth logs
```

### Common Issues

1. **CORS Errors**: Check `NEXTAUTH_URL` configuration
2. **Database Errors**: Verify PostgreSQL running and `DATABASE_URL` correct
3. **Payment Errors**: Verify Midtrans keys in `MIDTRANS_SERVER_KEY`
4. **Email Not Sending**: Verify `RESEND_API_KEY` configured
5. **Session Not Creating**: Check cookies are enabled, `NEXTAUTH_SECRET` is set

---

**Test Completed**: [  ] Date: ___________
**Tester**: _______________
**Notes**: _______________

