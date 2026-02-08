#!/bin/bash

# AG Project Hub - Quick Start Script
# This script automates the initial setup

set -e  # Exit on error

echo "🚀 AG Project Hub - Quick Start Setup"
echo "===================================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18 or higher."
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo ""

# Check npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    exit 1
fi

echo "✅ npm version: $(npm -v)"
echo ""

# Check PostgreSQL
if ! command -v psql &> /dev/null; then
    echo "⚠️  PostgreSQL CLI not found. Make sure PostgreSQL is running."
    echo "   You can still proceed if PostgreSQL is running in the background."
else
    echo "✅ PostgreSQL is installed"
fi
echo ""

# Step 1: Install dependencies
echo "📦 Installing dependencies..."
npm install
echo "✅ Dependencies installed"
echo ""

# Step 2: Check for .env.local
if [ ! -f .env.local ]; then
    echo "⚠️  .env.local file not found"
    echo "📝 Please create .env.local with required environment variables:"
    echo ""
    echo "Required variables:"
    echo "  DATABASE_URL=\"postgresql://user:password@localhost:5432/ag_project\""
    echo "  NEXTAUTH_URL=\"http://localhost:3000\""
    echo "  NEXTAUTH_SECRET=\"your-secret-key-min-32-chars\""
    echo "  RESEND_API_KEY=\"\""
    echo "  MIDTRANS_SERVER_KEY=\"\""
    echo "  NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=\"\""
    echo ""
    echo "Optional variables:"
    echo "  GOOGLE_CLIENT_ID=\"\""
    echo "  GOOGLE_CLIENT_SECRET=\"\""
    echo ""
    
    read -p "Continue without .env.local? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
else
    echo "✅ .env.local found"
fi
echo ""

# Step 3: Check database connection
echo "🗄️  Checking database connection..."
if [ -f .env.local ]; then
    source .env.local
    
    if [ -z "$DATABASE_URL" ]; then
        echo "⚠️  DATABASE_URL not set in .env.local"
    else
        echo "✅ DATABASE_URL configured"
    fi
else
    echo "⚠️  .env.local not found, skipping database check"
fi
echo ""

# Step 4: Run Prisma migrations
echo "🔄 Running Prisma migrations..."
npx prisma migrate deploy --skip-generate || {
    echo "⚠️  Migration failed. Running prisma generate..."
    npx prisma generate
    echo "   Note: You may need to run 'npx prisma migrate dev' manually"
    echo "   Or 'npx prisma db push' to sync schema"
}
echo ""

# Step 5: Ask about seeding
read -p "Do you want to seed the database with test data? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🌱 Seeding database..."
    npx prisma db seed
    echo "✅ Database seeded"
else
    echo "⏭️  Skipping database seeding"
fi
echo ""

# Step 6: Build the project
echo "🏗️  Building the project..."
npm run build
echo "✅ Build complete"
echo ""

# Step 7: Summary
echo "✨ Setup complete!"
echo ""
echo "Next steps:"
echo ""
echo "1. Update .env.local with your configuration:"
echo "   - Database connection string"
echo "   - NextAuth secret"
echo "   - API keys (Midtrans, Resend, etc.)"
echo ""
echo "2. Start the development server:"
echo "   npm run dev"
echo ""
echo "3. Open http://localhost:3000 in your browser"
echo ""
echo "4. Visit the testing guide for comprehensive test procedures:"
echo "   cat TESTING_GUIDE.md"
echo ""
echo "5. Check setup and deployment guide for more details:"
echo "   cat SETUP_AND_DEPLOYMENT.md"
echo ""
echo "For more help, check the README.md"
