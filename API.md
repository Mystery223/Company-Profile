# API Reference (High-Level)

## Auth
- `POST /api/auth/register`
- `POST /api/auth/verify-email`
- `POST /api/auth/resend-verification`
- `POST /api/auth/reset-password`

## Client Projects
- `GET /api/projects`
- `POST /api/projects`
- `GET /api/projects/:id`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`
- `GET /api/projects/:id/milestones`
- `POST /api/projects/:id/milestones`
- `PUT /api/projects/:id/milestones/:milestoneId`
- `DELETE /api/projects/:id/milestones/:milestoneId`
- `GET /api/projects/:id/messages`
- `POST /api/projects/:id/messages`
- `GET /api/projects/:id/deliverables`
- `POST /api/projects/:id/deliverables`
- `PUT /api/projects/:id/deliverables/:deliverableId`
- `DELETE /api/projects/:id/deliverables/:deliverableId`

## Reviews
- `POST /api/client/projects/:projectId/review`
- `GET /api/reviews`
- `GET /api/admin/reviews`
- `PUT /api/admin/reviews`

## Freelancer
- `POST /api/freelancer/apply`
- `GET /api/freelancer/profile`
- `PUT /api/freelancer/profile`
- `GET /api/freelancer/bids`
- `POST /api/freelancer/bids`
- `GET /api/freelancer/earnings`
- `POST /api/freelancer/withdrawal`

## Admin
- `GET /api/admin/dashboard`
- `GET /api/admin/users`
- `PUT /api/admin/users/:id`
- `DELETE /api/admin/users/:id`
- `GET /api/admin/projects`
- `PUT /api/admin/projects/:id`
- `DELETE /api/admin/projects/:id`
- `POST /api/admin/projects/:id/assign`
- `GET /api/admin/clients`
- `GET /api/admin/freelancers`
- `GET /api/admin/freelancers/applications`
- `PUT /api/admin/freelancers/applications/:appId`
- `GET /api/admin/payments/invoices`
- `PUT /api/admin/payments/invoices/:invoiceId`
- `GET /api/admin/payments/withdrawals`
- `PUT /api/admin/payments/withdrawals/:withdrawalId`

## Payments
- `POST /api/payment/checkout`
- `POST /api/payment/webhook`
- `GET /api/payment/receipt?invoiceId=...`

## Realtime
- `POST /api/realtime/pusher/auth`
