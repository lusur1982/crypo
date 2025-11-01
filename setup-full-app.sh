#!/bin/bash

# Crypo Next.js Full Application Setup Script
# This script sets up the complete Next.js ecommerce application

echo "🚀 Setting up Crypo - Complete Next.js Ecommerce Application"
echo "============================================================"

# Check Node.js version
echo "📋 Checking system requirements..."
NODE_VERSION=$(node --version 2>/dev/null | cut -d'v' -f2 | cut -d'.' -f1)
NPM_VERSION=$(npm --version 2>/dev/null | cut -d'.' -f1)

if [ -z "$NODE_VERSION" ]; then
    echo "❌ Node.js not found. Please install Node.js 20.9.0 or higher"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"

# Check if Node.js version is >= 20
if [ "$NODE_VERSION" -lt 20 ]; then
    echo "⚠️  Warning: Node.js version $NODE_VERSION detected"
    echo "   Next.js 16+ requires Node.js 20.9.0 or higher"
    echo "   Please upgrade Node.js for best compatibility"
    echo ""
fi

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install --legacy-peer-deps

if [ $? -ne 0 ]; then
    echo "❌ npm install failed. Trying alternative approach..."
    npm install --force
fi

# Generate Prisma client
echo ""
echo "🗄️  Setting up database..."
npx prisma generate

# Create and migrate database
echo "📊 Creating database schema..."
npx prisma db push

# Seed database with sample data
echo "🌱 Seeding database with sample data..."
npx prisma db seed

echo ""
echo "🎉 Setup Complete!"
echo "================="
echo ""
echo "🌐 Start the application:"
echo "   npm run dev"
echo ""
echo "📱 Visit: http://localhost:3000"
echo ""
echo "🔑 Test Accounts:"
echo "   Admin: admin@crypo.com / admin123456"
echo "   User:  test@example.com / test123456"
echo ""
echo "📋 Available Features:"
echo "   ✓ Product catalog with filtering"
echo "   ✓ Shopping cart and checkout"
echo "   ✓ User authentication"
echo "   ✓ Admin dashboard"
echo "   ✓ Order management"
echo "   ✓ Responsive design"
echo ""
