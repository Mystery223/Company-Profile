# AG Project Hub - Troubleshooting & FAQ

Common issues, solutions, and frequently asked questions for AG Project Hub development and deployment.

## 🆘 Installation & Setup Issues

### Q: "Command not found: npm"
**Error**: `command not found: npm`

**Cause**: Node.js/npm not installed

**Solution**:
1. Install Node.js from https://nodejs.org (v18 or higher)
2. Verify installation: `node -v && npm -v`
3. Restart terminal

---

### Q: "PostgreSQL connection refused"
**Error**: `Error: connect ECONNREFUSED 127.0.0.1:5432`

**Cause**: PostgreSQL server not running

**Solution**:

**Mac:**
```bash
brew services start postgresql
# Verify
psql --version
```

**Linux:**
```bash
sudo service postgresql start
# Verify
sudo service postgresql status
```

**Windows:**
```bash
# Check Services.msc or start via Windows Services
net start PostgreSQL
```

**Alternative - Use Docker:**
```bash
docker run -d -p 5432:5432 \
  -e POSTGRES_PASSWORD=rahasia123 \
  -e POSTGRES_DB=ag_project \
  postgres:15-alpine
```

---

### Q: "Database ag_project does not exist"
**Error**: `FATAL: database "ag_project" does not exist`

**Cause**: Database not created

**Solution**:
```bash
# Create database
createdb ag_project

# Or via psql
psql -U postgres -c "CREATE DATABASE ag_project;"

# Verify
psql -l
```

---

### Q: "Permission denied when running quickstart.sh"
**Error**: `bash: ./quickstart.sh: Permission denied`

**Solution**:
```bash
# Make script executable
chmod +x quickstart.sh

# Run it
./quickstart.sh
```

---

### Q: "prisma: command not found"
**Error**: `command not found: prisma`

**Cause**: Prisma not installed

**Solution**:
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Try again
npx prisma --version
```

---

## 🔐 Authentication Issues

### Q: "NextAuth sign-in page shows 'Invalid callback URL'"
**Error**: `invalid_request: Invalid callback URL`

**Cause**: `NEXTAUTH_URL` doesn't match your domain

**Solution**:
```env
# .env.local
NEXTAUTH_URL="http://localhost:3000"  # for local dev
# or
NEXTAUTH_URL="https://yourdomain.com"  # for production
```

Restart dev server after changing.

---

### Q: "Session not persisting after sign-in"
**Problem**: User logs in but session doesn't work

**Causes & Solutions**:

1. **Missing NEXTAUTH_SECRET**
   ```bash
   # Generate one
   openssl rand -base64 32
   ```
   ```env
   # .env.local
   NEXTAUTH_SECRET="your-generated-secret"
   ```

2. **Cookie issue**
   - Check browser DevTools → Application → Cookies
   - Look for `next-auth.session-token` (dev) or `__Secure-next-auth.session-token` (prod)
   - In Firefox, allow cookies for localhost

3. **Middleware not configured**
   - Verify `middleware.ts` exists in project root
   - Check route protections in [SETUP_AND_DEPLOYMENT.md](SETUP_AND_DEPLOYMENT.md)

---

### Q: "Google OAuth returns 'Invalid grant'"
**Error**: `invalid_grant` when using Google OAuth

**Cause**: Invalid OAuth credentials or wrong callback URL

**Solution**:

1. Go to https://console.cloud.google.com
2. Create/select OAuth credentials
3. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (dev)
   - `https://yourdomain.com/api/auth/callback/google` (prod)
4. Copy Client ID and Secret to `.env.local`
5. Restart dev server

```env
GOOGLE_CLIENT_ID="your-client-id.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="your-client-secret"
```

---

### Q: "bcrypt error: Error compiling native extensions"
**Error**: `node-gyp rebuild failed` with bcryptjs

**Solution**:
```bash
# This is usually a warning, not an error
# bcryptjs includes pre-built binaries
# If you still have issues:

npm install --build-from-source bcryptjs

# Or remove and reinstall
npm remove bcryptjs
npm install bcryptjs
```

---

## 💾 Database Issues

### Q: "Cannot run migrations - database locked"
**Error**: `database is locked`

**Cause**: Running multiple operations simultaneously

**Solution**:
```bash
# Wait a moment, then try again
sleep 5
npx prisma migrate deploy

# Or reset (development only!)
npx prisma migrate reset
```

---

### Q: "Prisma schema.prisma validation error"
**Error**: Error in schema.prisma

**Solution**:
1. Check syntax in `prisma/schema.prisma`
2. Ensure all relations are properly defined
3. Verify field types match database
4. Run: `npx prisma validate`
5. Generate: `npx prisma generate`

---

### Q: "Column referenced in migration doesn't exist"
**Error**: `column "..." does not exist`

**Cause**: Migration created but not applied, or database state out of sync

**Solution**:
```bash
# Check migration status
npx prisma migrate status

# If development environment, reset:
npx prisma migrate reset

# Otherwise, create new migration:
npx prisma migrate dev --name fix_schema
```

---

### Q: "Prisma Studio won't load"
**Error**: `Error: connect ECONNREFUSED`

**Solution**:
```bash
# Verify PostgreSQL is running first
psql -U postgres -c "SELECT 1"

# Update Prisma
npm install @prisma/client@latest

# Try again
npx prisma studio
```

---

## 🌐 API Issues

### Q: "API returns 401 Unauthorized"
**Error**: `{"status": "error", "message": "Unauthorized"}`

**Cause**: Not authenticated or session invalid

**Solution**:
1. Sign in first at `/auth/signin`
2. Check cookies exist: `next-auth.session-token`
3. Verify `NEXTAUTH_SECRET` is set
4. Check if session is expired (default 7 days)
5. For manual requests, include session cookie:
   ```bash
   curl -X GET http://localhost:3000/api/users/profile \
     -H "Cookie: next-auth.session-token=YOUR_TOKEN"
   ```

---

### Q: "API returns 403 Forbidden"
**Error**: `{"status": "error", "message": "Forbidden"}`

**Cause**: Insufficient permissions for the resource

**Solution**:
- Clients can only access their own projects
- Freelancers can only access own bids
- Check user role matches required role for endpoint
- Admin can access everything

---

### Q: "POST request returns 404"
**Error**: `404 Not Found` on API endpoint

**Cause**: Route doesn't exist or typo in path

**Solution**:
1. Check route exists in `app/api/`
2. Use correct HTTP method (GET, POST, PUT, DELETE)
3. Verify path in [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
4. Check for typos in URL

---

### Q: "API returns 422 Unprocessable Entity"
**Error**: `422 Unprocessable Entity`

**Cause**: Invalid request data

**Solution**:
1. Check all required fields are provided
2. Verify data types match documentation
3. Validate email format
4. Check password meets requirements (min 8 chars)
5. See response message for specific validation error

---

### Q: "CORS error when calling API from frontend"
**Error**: `Access to XMLHttpRequest blocked by CORS policy`

**Cause**: API called from different origin

**Solution**:
- **For same domain**: Should work (dev server at localhost:3000)
- **For different domain**: Add CORS headers to API
  ```typescript
  // In API route
  response.headers.set('Access-Control-Allow-Origin', '*');
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT');
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type');
  ```

---

## 💳 Payment Issues

### Q: "Midtrans error: Invalid server key"
**Error**: `Error: Invalid authentication`

**Cause**: Wrong Midtrans server key in environment

**Solution**:
1. Get correct server key from Midtrans dashboard
2. Use sandbox key for development
3. Use production key for production
4. Update `.env.local`:
   ```env
   MIDTRANS_SERVER_KEY="SB-Mid-xxxxxxxxxxxxx"  # sandbox
   NEXT_PUBLIC_MIDTRANS_CLIENT_KEY="SB-Client-xxxxxxxxxxxxx"
   ```
5. Restart dev server

---

### Q: "Snap token generation fails"
**Error**: When clicking checkout

**Cause**: Several possible reasons

**Solution**:

1. **Check server logs**
   ```bash
   npm run dev  # Look at console output
   ```

2. **Verify environment variables**
   ```bash
   echo $MIDTRANS_SERVER_KEY
   ```

3. **Test Midtrans connectivity**
   ```bash
   curl -X GET https://app.sandbox.midtrans.com/snap/v1/transactions \
     -H "Accept: application/json" \
     -u "$MIDTRANS_SERVER_KEY:"
   ```

4. **Check invoice exists in database**
   ```bash
   # In Prisma Studio
   npx prisma studio
   # Query Invoice table for your invoice
   ```

5. **Verify payment amount is valid**
   - Must be positive integer
   - Greater than minimum amount

---

### Q: "Webhook not being received"
**Error**: Webhook from Midtrans not hitting endpoint

**Cause**: Webhook URL not configured

**Solution**:

1. **Get public webhook URL**
   - For local development, use a tunnel:
     ```bash
     npm install -g ngrok
     ngrok http 3000
     ```
   - Use generated URL: `https://xxxx-xx-xxx-xxx-xx.ngrok.io`

2. **Configure in Midtrans Dashboard**
   - Settings → Configuration → Notification URL
   - Add URL: `https://your-domain.com/api/payment/webhook`

3. **For production**
   - Use actual domain
   - Ensure HTTPS
   - Configure in Midtrans production settings

4. **Test webhook**
   ```bash
   curl -X POST http://localhost:3000/api/payment/webhook \
     -H "Content-Type: application/json" \
     -d '{"transaction_status":"settlement","order_id":"invoice-id","status_code":"200","signature_key":"..."}'
   ```

---

### Q: "Payment status not updating after webhook"
**Error**: Invoice stays DRAFT after Midtrans confirmation

**Cause**: Webhook signature verification failing

**Solution**:

1. **Check signature calculation**
   - Signature should be: SHA512(order_id + status_code + gross_amount + server_key)
   - Verify in Midtrans documentation

2. **Check logs**
   - Server logs should show signature verification error
   - Review webhook payload from Midtrans

3. **Test signature verification**
   ```typescript
   // In lib/payment/service.ts
   console.log('Received signature:', signature_key);
   console.log('Expected signature:', calculatedSignature);
   ```

4. **Verify server key is correct**
   - Must match Midtrans account
   - Must be from correct environment (sandbox vs production)

---

## 📧 Email Issues

### Q: "Email not sending - RESEND_API_KEY empty"
**Error**: `Error: RESEND_API_KEY not configured`

**Cause**: Missing environment variable

**Solution**:

1. **Get API key from Resend**
   - Go to https://resend.com/dashboard
   - Create new API key
   - Copy and save securely

2. **Add to environment**
   ```env
   # .env.local
   RESEND_API_KEY="re_your_api_key_here"
   ```

3. **Restart dev server**

4. **Test sending email**
   ```bash
   # Using API endpoint
   curl -X POST http://localhost:3000/api/email/send \
     -H "Content-Type: application/json" \
     -d '{"to":"test@example.com","subject":"Test","html":"<p>Test</p>"}'
   ```

---

### Q: "Email rejected: 'From' address not verified"
**Error**: `403 Forbidden: Email from ... not allowed`

**Cause**: Sender email not verified in Resend

**Solution**:

1. **Verify sender email**
   - Go to Resend dashboard
   - Add/verify sender email
   - Follow verification steps

2. **Use verified email in code**
   ```typescript
   // In app/api/email/send/route.ts
   const result = await sendEmail({
     to: recipientEmail,
     subject: subject,
     html: html,
     from: "noreply@yourdomain.com" // Must be verified
   });
   ```

3. **For custom domain**
   - Requires DNS setup in Resend
   - Add DKIM, SPF records
   - Takes 24-48 hours to verify

---

### Q: "Email lands in spam folder"
**Problem**: Email appears in spam instead of inbox

**Cause**: Missing authentication headers

**Solution**:

1. **Add authentication to emails**
   ```typescript
   // Include proper headers
   const emailHtml = `
     <!DOCTYPE html>
     <html>
       <head>
         <meta charset="UTF-8">
         <title>Your Title</title>
       </head>
       <body>
         <!-- Email content -->
       </body>
     </html>
   `;
   ```

2. **Set up SPF/DKIM**
   - Required for custom domain
   - Instructions in Resend dashboard

3. **Test email reputation**
   - Use Mail Tester: https://www.mail-tester.com
   - Check deliverability score

---

## 🚀 Deployment Issues

### Q: "Deploy fails with 'Cannot find module'"
**Error**: During build: `Cannot find module 'xyz'`

**Cause**: Dependencies not installed or missing

**Solution**:

1. **Rebuild locally first**
   ```bash
   npm ci  # Clean install
   npm run build
   ```

2. **Check for circular dependencies**
   ```bash
   npm ls  # Show dependency tree
   ```

3. **Verify all imports**
   - Check for typos
   - Verify file paths
   - Check tsconfig paths

4. **Push code and deploy**
   ```bash
   git add .
   git commit -m "fix dependencies"
   git push origin main
   ```

---

### Q: "Vercel deploy fails with database error"
**Error**: `Error: connect ECONNREFUSED (database)`

**Cause**: Database URL not set in production

**Solution**:

1. **Add environment variables to Vercel**
   - Go to Vercel project settings
   - Go to Environment Variables
   - Add all variables from `.env.local`
   - Key ones:
     - `DATABASE_URL`
     - `NEXTAUTH_SECRET`
     - `NEXTAUTH_URL` (set to your Vercel domain)
     - Payment keys
     - Email keys

2. **Redeploy**
   - Push a new commit or
   - Click "Redeploy" in Vercel dashboard

3. **Verify variables**
   ```bash
   # In Vercel Functions logs
   console.log('DATABASE_URL:', process.env.DATABASE_URL ? '*** set ***' : 'NOT SET');
   ```

---

### Q: "Docker build fails"
**Error**: Multi-stage build error or dependency issue

**Solution**:

1. **Check Node.js version**
   ```dockerfile
   FROM node:18-alpine  # Ensure version matches your local
   ```

2. **Clean Docker cache**
   ```bash
   docker build --no-cache -t ag-project-hub:latest .
   ```

3. **Check Dockerfile syntax**
   ```bash
   # Validate syntax
   docker build --dry-run .
   ```

4. **Increase Docker memory**
   - Docker Desktop → Settings → Resources
   - Increase memory to at least 4GB

---

### Q: "Docker container exits immediately"
**Error**: Container starts then stops

**Cause**: Application error on startup

**Solution**:

1. **Check logs**
   ```bash
   docker logs container-name
   ```

2. **Run with interactive shell**
   ```bash
   docker run -it -p 3000:3000 \
     -e DATABASE_URL="..." \
     ag-project-hub:latest \
     /bin/sh
   ```

3. **Check environment variables**
   ```bash
   # Make sure all required vars are set
   docker run -it -e DATABASE_URL="..." ag-project-hub:latest
   ```

4. **Verify database is accessible**
   ```bash
   docker run -it ag-project-hub:latest \
     npm run db:push
   ```

---

## 🔍 Performance Issues

### Q: "Development server slow after installing dependencies"
**Cause**: Many files to process

**Solution**:
```bash
# Clear cache
rm -rf .next node_modules/.cache

# Restart
npm run dev
```

---

### Q: "API endpoints slow or timing out"
**Cause**: Database queries slow

**Solution**:

1. **Check database performance**
   ```bash
   npx prisma studio
   # Check if tables have indexes
   ```

2. **Enable query logging**
   ```typescript
   // In lib/prisma.ts
   const prisma = new PrismaClient({
     log: ['query', 'error', 'warn'],
   });
   ```

3. **Optimize queries**
   - Select only needed fields: `.select({ id: true, name: true })`
   - Use pagination: `.skip(0).take(10)`
   - Add indexes: `@@index([field1, field2])`

---

### Q: "Next.js build very slow"
**Cause**: Too many pages or large bundles

**Solution**:

1. **Analyze bundle**
   ```bash
   npm install --save-dev @next/bundle-analyzer
   ```

2. **Check for unused dependencies**
   ```bash
   npm audit
   npm outdated
   ```

3. **Upgrade Next.js**
   ```bash
   npm update next
   ```

---

## 📚 Advanced Debugging

### Enable Verbose Logging

```env
# .env.local
DEBUG="next-auth:*,prisma:*"
LOG_LEVEL="debug"
```

---

### Debug in VS Code

Create `.vscode/launch.json`:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Next.js",
      "type": "node",
      "runtimeExecutable": "npm",
      "runtimeArgs": ["run", "dev"],
      "port": 9229,
      "console": "integratedTerminal"
    }
  ]
}
```

---

### Check Database Schema

```bash
# View all tables
npx prisma studio

# Or via psql
psql -U postgres -d ag_project -c "\dt"
```

---

### Monitor Node Process

```bash
# Install PM2 globally
npm install -g pm2

# Start with monitoring
pm2 start npm --name "ag-project" -- run dev
pm2 monit
```

---

## 📞 Still Need Help?

1. **Check Documentation**
   - [SETUP_AND_DEPLOYMENT.md](SETUP_AND_DEPLOYMENT.md)
   - [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
   - [TESTING_GUIDE.md](TESTING_GUIDE.md)

2. **Search Error Message**
   - Google the exact error
   - Check Stack Overflow
   - Check GitHub issues

3. **Review Code Comments**
   - Source files have inline documentation
   - Check `lib/auth/`, `lib/payment/`, `lib/email/`

4. **Create Minimal Reproduction**
   - Isolate the issue
   - Create minimal test case
   - Document steps to reproduce

---

## Version History

| Issue | Version | Status |
|-------|---------|--------|
| Prisma 7+ datasource migration | 1.0.0 | Fixed |
| NextAuth adapter compatibility | 1.0.0 | Fixed |
| Route normalization errors | 1.0.0 | Fixed |
| Email service imports | 1.0.0 | Fixed |
| Payment webhook signature | 1.0.0 | Fixed |

---

**Last Updated**: February 8, 2026
**Version**: 1.0.0

