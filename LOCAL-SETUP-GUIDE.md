# 🛠️ Local Development Setup Guide

## ✅ Fixed Issues

I've resolved the Tailwind CSS error you encountered:
- **Issue**: `Cannot apply unknown utility class border-border`
- **Root Cause**: Missing Tailwind configuration file
- **Solution**: Created `tailwind.config.ts` with proper CSS variable configuration

## 🚀 Local Setup Instructions

### Prerequisites
- Node.js 18+ (preferably Node.js 20+)
- npm or yarn package manager

### Step 1: Install Dependencies
```bash
# Navigate to your project directory
cd crypo

# Install all dependencies (use legacy peer deps if needed)
npm install --legacy-peer-deps

# Alternative if still having issues:
npm install --force
```

### Step 2: Database Setup
```bash
# Generate Prisma client
npm run prisma:generate

# Push database schema
npm run prisma:migrate

# Optional: Seed with sample data
npm run db:seed
```

### Step 3: Start Development Server
```bash
npm run dev
```

The application will be available at: `http://localhost:3000`

## 🗄️ Database Configuration

The project is configured to use **SQLite** by default:
- Database file: `prisma/dev.db`
- Location: Same directory as `prisma/schema.prisma`

### Environment Variables (.env)
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="crypo-secret-key-change-in-production-32chars-minimum"

# OAuth Configuration (optional for now)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Payment Integration (optional for now)
PAYPAL_CLIENT_ID="your-paypal-client-id"
PAYPAL_CLIENT_SECRET="your-paypal-client-secret"
REVOLUT_API_KEY="your-revolut-api-key"

# Admin Credentials
ADMIN_EMAIL="admin@crypo.com"
ADMIN_PASSWORD="admin123456"
```

## 🏗️ Project Structure

```
crypo/
├── app/                 # Next.js 13+ App Router
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   ├── shop/           # Shop pages
│   ├── admin/          # Admin dashboard
│   ├── cart/           # Shopping cart
│   └── checkout/       # Checkout process
├── components/         # Reusable components
│   ├── ui/            # UI components
│   ├── cart/          # Cart components
│   └── admin/         # Admin components
├── lib/               # Utility functions
│   ├── prisma.ts      # Database client
│   ├── auth.ts        # Authentication
│   └── cart-context.tsx # Cart state management
└── prisma/            # Database schema & migrations
    ├── schema.prisma  # Database schema
    ├── seed.ts        # Sample data
    └── dev.db         # SQLite database file
```

## 🎯 Key Features

### ✅ Working Features
- **Product Catalog**: Browse mining equipment
- **Shopping Cart**: Add/remove products
- **Search & Filter**: Find products by category/price
- **Responsive Design**: Works on desktop and mobile
- **Admin Dashboard**: Product management interface
- **Database Integration**: SQLite with Prisma ORM

### 🔧 Features Ready for Development
- **User Authentication**: NextAuth.js configured
- **Payment Integration**: PayPal & Revolut setup
- **Order Management**: Backend ready
- **Admin Controls**: CRUD operations for products

## 🐛 Troubleshooting

### If you still get Tailwind errors:
1. Clear Next.js cache:
   ```bash
   rm -rf .next
   npm run dev
   ```

2. If TypeScript errors:
   ```bash
   npm install --save-dev @types/node
   ```

3. If Prisma errors:
   ```bash
   npx prisma generate
   npm run prisma:migrate
   ```

### If database issues:
1. Delete `prisma/dev.db`
2. Run migrations again:
   ```bash
   npm run prisma:migrate
   npm run db:seed
   ```

### If build errors:
```bash
npm run build
# Check for TypeScript errors and fix them
```

## 🔗 URLs to Test

Once running, visit these pages:
- **Home**: `http://localhost:3000`
- **Shop**: `http://localhost:3000/shop`
- **Admin**: `http://localhost:3000/admin`
- **Cart**: `http://localhost:3000/cart`
- **Product Detail**: `http://localhost:3000/shop/product/[id]`

## 📦 Production Build

To create a production build:
```bash
npm run build
npm run start
```

The app will be available at `http://localhost:3000` in production mode.

---

**Need help?** The project is now properly configured for local development with all dependencies and configurations in place!