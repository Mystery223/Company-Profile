# AG Project Hub - API Documentation

## Overview

Complete API reference for AG Project Hub freelance platform. All endpoints follow RESTful principles and return JSON responses.

## Base URL

```
Development: http://localhost:3000/api
Production: https://yourdomain.com/api
```

## Authentication

Most endpoints require authentication using JWT tokens via NextAuth.js sessions.

### Session Token

- **Method**: Cookie-based (HTTPOnly)
- **Cookie Names**: 
  - `next-auth.session-token` (dev)
  - `__Secure-next-auth.session-token` (production)
- **Token Type**: JWT
- **Duration**: 7 days (configurable)

### Authentication Headers

```bash
# Sessions are automatically included in cookies
# No manual header required for browser requests

# For API clients without cookie support:
curl -X GET http://localhost:3000/api/users/profile \
  -H "Cookie: next-auth.session-token=YOUR_TOKEN"
```

## Response Format

### Success Response (2xx)

```json
{
  "status": "success",
  "data": {
    "id": "uuid",
    "name": "User Name",
    "email": "user@example.com",
    "role": "CLIENT"
  },
  "message": "Operation successful"
}
```

### Error Response (4xx, 5xx)

```json
{
  "status": "error",
  "error": {
    "code": "INVALID_EMAIL",
    "message": "Invalid email format"
  }
}
```

## HTTP Status Codes

- `200 OK` - Successful GET/POST/PUT/PATCH
- `201 Created` - Resource created successfully
- `204 No Content` - Successful DELETE
- `400 Bad Request` - Invalid input/parameters
- `401 Unauthorized` - Missing/invalid authentication
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `409 Conflict` - Duplicate resource (e.g., email)
- `422 Unprocessable Entity` - Validation error
- `429 Too Many Requests` - Rate limit exceeded
- `500 Internal Server Error` - Server error

---

## Authentication Endpoints

### Register User

**Endpoint**: `POST /auth/register`

**Description**: Create a new user account

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePassword123!",
  "role": "CLIENT"
}
```

**Parameters**:
- `name` (string, required): Full name
- `email` (string, required): Email address
- `password` (string, required): Password (min 8 chars)
- `role` (enum, required): `CLIENT`, `FREELANCER`, or `ADMIN`

**Response** (201):
```json
{
  "id": "uuid",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "CLIENT",
  "createdAt": "2026-02-08T10:30:00Z"
}
```

**Errors**:
- `400` - Missing required fields
- `409` - Email already exists
- `422` - Invalid email format, password too weak

**Example**:
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123!",
    "role": "CLIENT"
  }'
```

---

### Sign In

**Endpoint**: `GET /auth/signin` (UI) or `/api/auth/signin` (API)

**Description**: User authentication via NextAuth

**Providers**:
1. **Credentials**
   - Email/password login
   - Uses bcrypt verification

2. **Google OAuth** (if configured)
   - Single sign-on with Google account

**Use NextAuth Client**:
```typescript
import { signIn } from 'next-auth/react';

// Credentials sign in
const result = await signIn('credentials', {
  email: 'john@example.com',
  password: 'password',
  redirect: false,
});

// Google sign in
const googleResult = await signIn('google');
```

---

## User Endpoints

### Get User Profile

**Endpoint**: `GET /users/profile`

**Authentication**: Required

**Description**: Get current authenticated user's profile

**Response** (200):
```json
{
  "id": "user-uuid",
  "name": "John Doe",
  "email": "john@example.com",
  "image": "https://example.com/avatar.jpg",
  "role": "CLIENT",
  "createdAt": "2026-02-08T10:30:00Z",
  "updatedAt": "2026-02-08T10:30:00Z"
}
```

**Errors**:
- `401` - Not authenticated

**Example**:
```bash
curl -X GET http://localhost:3000/api/users/profile \
  -H "Cookie: next-auth.session-token=YOUR_TOKEN"
```

---

### Update User Profile

**Endpoint**: `PUT /users/profile`

**Authentication**: Required

**Description**: Update authenticated user's profile

**Request Body**:
```json
{
  "name": "John Updated",
  "image": "https://example.com/new-avatar.jpg"
}
```

**Parameters**:
- `name` (string, optional): Full name
- `image` (string, optional): Profile image URL

**Response** (200):
```json
{
  "id": "user-uuid",
  "name": "John Updated",
  "image": "https://example.com/new-avatar.jpg",
  "updatedAt": "2026-02-08T11:00:00Z"
}
```

**Example**:
```bash
curl -X PUT http://localhost:3000/api/users/profile \
  -H "Content-Type: application/json" \
  -H "Cookie: next-auth.session-token=YOUR_TOKEN" \
  -d '{
    "name": "John Updated"
  }'
```

---

## Project Endpoints

### List Projects

**Endpoint**: `GET /projects`

**Authentication**: Required

**Description**: Get user's projects (filter by role)
- Clients see their posted projects
- Freelancers see open projects
- Admin sees all projects

**Query Parameters**:
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 10)
- `status` (enum): `OPEN`, `IN_PROGRESS`, `COMPLETED`, `CANCELLED`
- `category` (string): Project category

**Response** (200):
```json
[
  {
    "id": "project-uuid",
    "title": "Website Redesign",
    "description": "Modern responsive website",
    "budget": 5000000,
    "deadline": "2026-03-31",
    "category": "web_development",
    "skills": ["React", "Next.js"],
    "status": "OPEN",
    "clientId": "user-uuid",
    "bidsCount": 3,
    "createdAt": "2026-02-08T10:30:00Z"
  }
]
```

---

### Create Project

**Endpoint**: `POST /projects`

**Authentication**: Required (CLIENT role)

**Description**: Create a new project

**Request Body**:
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

**Parameters**:
- `title` (string, required): Project title
- `description` (string, required): Project description
- `budget` (number, required): Budget in IDR
- `deadline` (string, required): ISO date string
- `category` (string, required): Project category
- `skills` (array, required): Required skills

**Response** (201):
```json
{
  "id": "project-uuid",
  "title": "Website Redesign",
  "description": "Modern responsive website redesign",
  "budget": 5000000,
  "deadline": "2026-03-31",
  "category": "web_development",
  "skills": ["React", "Next.js", "TailwindCSS"],
  "status": "OPEN",
  "clientId": "user-uuid",
  "createdAt": "2026-02-08T10:30:00Z"
}
```

---

### Get Project Details

**Endpoint**: `GET /projects/[id]`

**Authentication**: Required

**Description**: Get detailed project information including bids

**Response** (200):
```json
{
  "id": "project-uuid",
  "title": "Website Redesign",
  "description": "Modern responsive website",
  "budget": 5000000,
  "deadline": "2026-03-31",
  "category": "web_development",
  "skills": ["React", "Next.js"],
  "status": "OPEN",
  "clientId": "user-uuid",
  "client": {
    "id": "user-uuid",
    "name": "Client Name",
    "image": "https://example.com/avatar.jpg"
  },
  "bids": [
    {
      "id": "bid-uuid",
      "proposalAmount": 4500000,
      "deliveryDays": 14,
      "status": "PENDING",
      "freelancer": {
        "id": "freelancer-uuid",
        "name": "Freelancer Name"
      }
    }
  ],
  "bidsCount": 3,
  "createdAt": "2026-02-08T10:30:00Z"
}
```

**Errors**:
- `404` - Project not found

---

### Update Project

**Endpoint**: `PUT /projects/[id]`

**Authentication**: Required (Project owner only)

**Description**: Update project details

**Request Body**:
```json
{
  "title": "Website Redesign - Updated",
  "budget": 6000000,
  "description": "Updated description"
}
```

**Response** (200):
```json
{
  "id": "project-uuid",
  "title": "Website Redesign - Updated",
  "budget": 6000000,
  "updatedAt": "2026-02-08T11:00:00Z"
}
```

**Errors**:
- `403` - Not project owner
- `404` - Project not found

---

### Delete Project

**Endpoint**: `DELETE /projects/[id]`

**Authentication**: Required (Project owner only)

**Description**: Delete project (soft delete)

**Response** (200):
```json
{
  "message": "Project deleted successfully"
}
```

---

## Bid Endpoints

### Create Bid

**Endpoint**: `POST /bids`

**Authentication**: Required (FREELANCER role)

**Description**: Submit a bid for a project

**Request Body**:
```json
{
  "projectId": "project-uuid",
  "proposalAmount": 4500000,
  "deliveryDays": 14,
  "coverLetter": "I have 5 years of web development experience..."
}
```

**Parameters**:
- `projectId` (string, required): Project ID
- `proposalAmount` (number, required): Proposed amount in IDR
- `deliveryDays` (number, required): Delivery timeline in days
- `coverLetter` (string, required): Proposal message

**Response** (201):
```json
{
  "id": "bid-uuid",
  "projectId": "project-uuid",
  "freelancerId": "user-uuid",
  "proposalAmount": 4500000,
  "deliveryDays": 14,
  "coverLetter": "I have 5 years...",
  "status": "PENDING",
  "createdAt": "2026-02-08T10:30:00Z"
}
```

**Errors**:
- `400` - Missing required fields
- `404` - Project not found
- `409` - Already bid on this project

---

### Get Bids

**Endpoint**: `GET /bids`

**Authentication**: Required

**Description**: Get bids (filter by role)
- Clients see bids on their projects
- Freelancers see their submitted bids

**Query Parameters**:
- `projectId` (string): Filter by project
- `status` (enum): `PENDING`, `ACCEPTED`, `REJECTED`

**Response** (200):
```json
[
  {
    "id": "bid-uuid",
    "projectId": "project-uuid",
    "freelancerId": "user-uuid",
    "proposalAmount": 4500000,
    "deliveryDays": 14,
    "coverLetter": "...",
    "status": "PENDING",
    "freelancer": {
      "id": "freelancer-uuid",
      "name": "Freelancer Name",
      "image": "https://example.com/avatar.jpg"
    },
    "createdAt": "2026-02-08T10:30:00Z"
  }
]
```

---

### Update Bid Status

**Endpoint**: `PATCH /bids/[id]`

**Authentication**: Required (Project owner for acceptance)

**Description**: Accept or reject a bid

**Request Body**:
```json
{
  "status": "ACCEPTED"
}
```

**Parameters**:
- `status` (enum, required): `ACCEPTED` or `REJECTED`

**Response** (200):
```json
{
  "id": "bid-uuid",
  "status": "ACCEPTED",
  "updatedAt": "2026-02-08T11:00:00Z"
}
```

**Errors**:
- `403` - Not project owner
- `404` - Bid not found

---

## Invoice Endpoints

### List Invoices

**Endpoint**: `GET /invoices`

**Authentication**: Required

**Description**: Get user's invoices (filter by role)
- Clients see invoices they sent
- Freelancers see invoices they received

**Query Parameters**:
- `status` (enum): `DRAFT`, `SENT`, `PAID`, `OVERDUE`, `CANCELLED`
- `page` (number): Page number (default: 1)

**Response** (200):
```json
[
  {
    "id": "invoice-uuid",
    "projectId": "project-uuid",
    "bidId": "bid-uuid",
    "amount": 4500000,
    "description": "Phase 1: Design & Frontend",
    "status": "DRAFT",
    "dueDate": "2026-03-10",
    "createdAt": "2026-02-08T10:30:00Z"
  }
]
```

---

### Create Invoice

**Endpoint**: `POST /invoices`

**Authentication**: Required (CLIENT role)

**Description**: Create an invoice for accepted bid

**Request Body**:
```json
{
  "projectId": "project-uuid",
  "bidId": "bid-uuid",
  "amount": 4500000,
  "description": "Phase 1: Design & Frontend"
}
```

**Parameters**:
- `projectId` (string, required): Project ID
- `bidId` (string, required): Accepted bid ID
- `amount` (number, required): Invoice amount
- `description` (string, required): Invoice description

**Response** (201):
```json
{
  "id": "invoice-uuid",
  "projectId": "project-uuid",
  "bidId": "bid-uuid",
  "amount": 4500000,
  "description": "Phase 1: Design & Frontend",
  "status": "DRAFT",
  "dueDate": "2026-03-10",
  "createdAt": "2026-02-08T10:30:00Z"
}
```

---

## Payment Endpoints

### Create Checkout Session

**Endpoint**: `POST /payment/checkout`

**Authentication**: Required (CLIENT role)

**Description**: Create Midtrans payment session

**Request Body**:
```json
{
  "invoiceId": "invoice-uuid",
  "amount": 4500000
}
```

**Parameters**:
- `invoiceId` (string, required): Invoice ID
- `amount` (number, required): Payment amount

**Response** (200):
```json
{
  "snapToken": "2024020812345678910111213141516",
  "redirectUrl": "https://app.midtrans.com/snap/...",
  "paymentId": "payment-uuid",
  "transactionId": "20260208-000001",
  "amount": 5125500,
  "breakdown": {
    "subtotal": 4500000,
    "platformFee": 450000,
    "transactionFee": 130500,
    "fixedFee": 45000,
    "total": 5125500
  }
}
```

#### Using Snap Token

```html
<!-- In browser, use Snap SDK -->
<script src="https://app.midtrans.com/snap/snap.js" 
  data-client-key="YOUR_MIDTRANS_CLIENT_KEY"></script>

<script>
  snap.pay('SNAP_TOKEN', {
    onSuccess: function(result) {
      // Payment successful
      console.log(result);
    },
    onPending: function(result) {
      // Payment pending
      console.log(result);
    },
    onError: function(result) {
      // Payment error
      console.error(result);
    }
  });
</script>
```

---

### Payment Webhook

**Endpoint**: `POST /payment/webhook`

**Authentication**: Midtrans signature verification

**Description**: Handle Midtrans payment status callbacks

**Headers**:
```
Content-Type: application/json
```

**Webhook Body** (from Midtrans):
```json
{
  "transaction_time": "2026-02-08 10:30:00",
  "transaction_status": "settlement",
  "transaction_id": "20260208-000001",
  "status_message": "The transaction has been captured successfully",
  "status_code": "200",
  "signature_key": "sha512_hash",
  "payment_type": "credit_card",
  "order_id": "invoice-uuid",
  "gross_amount": "5125500.00"
}
```

**Status Codes**:
- `200` / `settlement` → Payment successful (PAID)
- `201` / `capture` → Payment captured (PAID)
- `202` / `pending` → Payment pending (PENDING)
- `407` / `denied` → Payment denied (FAILED)
- `408` / `expired` → Payment expired (FAILED)

**Response** (200):
```json
{
  "status": "success",
  "message": "Payment processed"
}
```

**Error Response** (401):
```json
{
  "status": "error",
  "message": "Invalid webhook signature"
}
```

---

## Email Endpoints

### Send Email

**Endpoint**: `POST /email/send`

**Authentication**: Required (or API key)

**Description**: Send email via Resend

**Request Body**:
```json
{
  "to": "recipient@example.com",
  "subject": "Email Subject",
  "html": "<h1>Hello</h1><p>This is the email content</p>"
}
```

**Parameters**:
- `to` (string, required): Recipient email
- `subject` (string, required): Email subject
- `html` (string, required): HTML email content

**Response** (200):
```json
{
  "messageId": "uuid-from-resend",
  "status": "sent",
  "timestamp": "2026-02-08T10:30:00Z"
}
```

**Errors**:
- `400` - Missing required fields
- `500` - Email send failed

---

## Error Handling

### Common Error Codes

```json
{
  "INVALID_EMAIL": "Invalid email format",
  "EMAIL_EXISTS": "Email already registered",
  "WEAK_PASSWORD": "Password must contain uppercase, lowercase, numbers, and symbols",
  "UNAUTHORIZED": "Missing or invalid authentication",
  "FORBIDDEN": "Insufficient permissions",
  "NOT_FOUND": "Resource not found",
  "DUPLICATE_BID": "Already bid on this project",
  "INVALID_STATUS": "Invalid status transition",
  "INVALID_SIGNATURE": "Invalid webhook signature",
  "DATABASE_ERROR": "Database operation failed",
  "PAYMENT_ERROR": "Payment processing failed"
}
```

### Retry Logic

For failed requests with status 429 or 5xx:

```typescript
async function fetchWithRetry(url, options, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch(url, options);
      if (response.ok || response.status === 429) {
        return response;
      }
      if (response.status >= 500) {
        throw new Error(`Server error: ${response.status}`);
      }
      return response;
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      const delay = Math.pow(2, i) * 1000; // exponential backoff
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}
```

---

## Rate Limiting

- **Limit**: 100 requests per 15 minutes per IP
- **Headers**:
  - `X-RateLimit-Limit`: 100
  - `X-RateLimit-Remaining`: Remaining requests
  - `X-RateLimit-Reset`: Reset timestamp

---

## Testing API Endpoints

### Using cURL

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"Pass123!","role":"CLIENT"}'

# Get profile
curl -X GET http://localhost:3000/api/users/profile \
  -H "Cookie: next-auth.session-token=YOUR_TOKEN"

# Create project
curl -X POST http://localhost:3000/api/projects \
  -H "Content-Type: application/json" \
  -H "Cookie: next-auth.session-token=YOUR_TOKEN" \
  -d '{"title":"Test","description":"Test","budget":1000000,"deadline":"2026-12-31","category":"web_development","skills":["React"]}'
```

### Using Postman

1. Import API collection from [Postman Link]
2. Set `{{baseUrl}}` to `http://localhost:3000/api`
3. Set `{{token}}` in request headers
4. Execute requests

### Using JavaScript/TypeScript

```typescript
// Authentication
const registerResponse = await fetch('/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'SecurePass123!',
    role: 'CLIENT'
  })
});

// Get profile
const profileResponse = await fetch('/api/users/profile', {
  method: 'GET',
  credentials: 'include' // Include cookies
});

const profile = await profileResponse.json();
```

---

## Changelog

### v1.0.0 (2026-02-08)
- Initial API release
- Authentication endpoints
- Project management
- Bidding system
- Invoice management
- Payment integration
- Email service

---

For more information, refer to:
- [Setup & Deployment Guide](SETUP_AND_DEPLOYMENT.md)
- [Testing Guide](TESTING_GUIDE.md)
- [Docker Guide](DOCKER_GUIDE.md)
