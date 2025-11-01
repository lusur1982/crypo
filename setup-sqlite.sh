#!/bin/bash

# Crypo SQLite Quick Start Script
echo "🚀 Crypo Ecommerce - SQLite Database Setup"
echo "================================================"

# Navigate to project directory
cd "$(dirname "$0")"

# Create environment file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating environment file..."
    cp .env.example .env
    echo "✅ Environment file created (.env)"
else
    echo "✅ Environment file already exists (.env)"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install --legacy-peer-deps

# Set up Prisma
echo "🗄️ Setting up Prisma..."
npx prisma generate

# Push database schema
echo "📋 Creating SQLite database..."
npx prisma db push

# Seed database with sample data
echo "🌱 Seeding database with sample data..."
if [ -f "tsx" ]; then
    npx tsx prisma/seed.ts
elif [ -f "node_modules/.bin/tsx" ]; then
    npx tsx prisma/seed.ts
else
    node prisma/seed.ts
fi

# Success message
echo ""
echo "🎉 SUCCESS! Your Crypo application is ready!"
echo ""
echo "🔗 Access URLs:"
echo "   Main site: http://localhost:3000"
echo "   Admin panel: http://localhost:3000/admin"
echo "   User login: http://localhost:3000/auth/signin"
echo ""
echo "🔑 Test Credentials:"
echo "   Admin: admin@crypo.com / admin123456"
echo "   User:  test@example.com / test123456"
echo ""
echo "🚀 To start the application:"
echo "   npm run dev"
echo ""
echo "📁 Database file created: ./dev.db (SQLite)"
echo "📊 To view database: npx prisma studio"