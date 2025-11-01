# Crypo - Complete Installation & Deployment Guide

## Project Overview

Crypo is a full-stack Next.js 16 ecommerce platform for selling cryptocurrency mining hardware with the following features:

### Implemented Features

1. **Complete Ecommerce Flow**
   - Product catalog with filtering (category, cooling, type, price range)
   - Single product pages with detailed specifications
   - Shopping cart with add/update/remove functionality
   - Checkout process with customer information and order creation
   - Order management system

2. **Authentication System**
   - NextAuth.js with Google OAuth
   - Email/password authentication
   - Username login support
   - User registration with validation
   - Session-based authentication with JWT

3. **Database & Models**
   - SQLite (production) and PostgreSQL (localhost) support
   - 12 database models: Users, Products, Categories, Orders, Cart, FAQ, Contact, etc.
   - Prisma ORM for type-safe database access
   - Seeded with 10 real crypto miner products

4. **User Interface**
   - Responsive design (mobile, tablet, desktop)
   - Light/dark mode toggle
   - Modern UI with Tailwind CSS 4 and Shadcn/ui
   - Professional product cards and layouts

5. **Admin Dashboard**
   - Dashboard overview with statistics
   - Admin navigation sidebar
   - Foundation for product/order/user management

6. **Content Pages**
   - About Us page
   - FAQ page (database-driven)
   - Contact page with form submission
   - Miners profitability comparison page

7. **API Routes**
   - Cart management (GET, POST, PATCH, DELETE)
   - Orders (GET, POST, PATCH, DELETE)
   - User registration
   - Contact form submission

## Quick Start

### Prerequisites

- Node.js >= 18.19.0 (20.9.0+ recommended)
- npm, yarn, or pnpm

### Installation Steps

1. **Navigate to Project**
   ```bash
   cd /workspace/crypo
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   
   The `.env` file is already created. Update these values:
   ```env
   # NextAuth (REQUIRED)
   NEXTAUTH_SECRET="generate-a-random-32-character-string"
   
   # Google OAuth (Optional - for Google sign-in)
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   
   # PayPal (Optional - for payments)
   PAYPAL_CLIENT_ID="your-paypal-client-id"
   PAYPAL_CLIENT_SECRET="your-paypal-client-secret"
   
   # Revolut (Optional - for payments)
   REVOLUT_API_KEY="your-revolut-api-key"
   ```

4. **Initialize Database**
   ```bash
   # Generate Prisma client
   npx prisma generate
   
   # Create database schema
   npx prisma db push
   
   # Seed database with sample data
   npx tsx prisma/seed.ts
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

   Access at: http://localhost:3000

6. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## Test Accounts

After seeding the database, use these accounts:

**Admin Account:**
- Email: admin@crypo.com
- Password: admin123456
- Access: Full admin dashboard access

**Test User:**
- Email: test@example.com
- Password: test123456
- Access: Regular user features

## Database Configuration

### SQLite (Default)
Already configured in `.env`:
```env
DATABASE_URL="file:./dev.db"
```

### Switching to PostgreSQL

1. **Create PostgreSQL Database**
   ```bash
   createdb crypo
   ```

2. **Update Environment**
   ```env
   DATABASE_URL="postgresql://postgres:password@localhost:5432/crypo"
   ```

3. **Update Prisma Schema**
   Edit `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

4. **Apply Changes**
   ```bash
   npx prisma generate
   npx prisma db push
   npx tsx prisma/seed.ts
   ```

## Project Structure

```
crypo/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   ├── auth/                 # Authentication endpoints
│   │   ├── cart/                 # Cart management
│   │   ├── orders/               # Order management
│   │   └── contact/              # Contact form
│   ├── admin/                    # Admin dashboard
│   ├── shop/                     # Product catalog
│   │   └── [slug]/               # Single product pages
│   ├── cart/                     # Shopping cart page
│   ├── checkout/                 # Checkout flow
│   ├── auth/                     # Sign in/up pages
│   ├── about/                    # About page
│   ├── faq/                      # FAQ page
│   ├── contact/                  # Contact page
│   ├── miners-profitability/     # Profitability comparison
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/                   # React components
│   ├── ui/                       # Base UI components
│   ├── admin/                    # Admin components
│   └── product/                  # Product components
├── lib/                          # Utility functions
│   ├── auth.ts                   # NextAuth configuration
│   ├── prisma.ts                 # Prisma client
│   ├── cart-context.tsx          # Cart state management
│   └── utils.ts                  # Helper functions
├── prisma/                       # Database
│   ├── schema.prisma             # Database schema
│   └── seed.ts                   # Seed data
└── public/                       # Static assets
```

## Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npx prisma studio    # Open database GUI
npx prisma generate  # Generate Prisma client
npx prisma db push   # Push schema to database
npx tsx prisma/seed.ts  # Seed database
```

## Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Go to https://vercel.com
   - Import your GitHub repository
   - Configure environment variables
   - Deploy

3. **Environment Variables**
   Add these in Vercel dashboard:
   ```
   DATABASE_URL
   NEXTAUTH_URL (your production URL)
   NEXTAUTH_SECRET
   GOOGLE_CLIENT_ID (optional)
   GOOGLE_CLIENT_SECRET (optional)
   PAYPAL_CLIENT_ID (optional)
   PAYPAL_CLIENT_SECRET (optional)
   REVOLUT_API_KEY (optional)
   ```

### Manual Deployment

1. **Build Application**
   ```bash
   npm run build
   ```

2. **Set Environment Variables**
   - Configure all production environment variables
   - Update `NEXTAUTH_URL` to production URL
   - Update database connection string

3. **Start Server**
   ```bash
   npm start
   ```

## Features Implementation Status

### ✅ Completed Features

- [x] Home page with hero and product sections
- [x] Shop page with advanced filtering
- [x] Single product pages with SEO
- [x] Shopping cart functionality
- [x] Checkout process
- [x] Order creation and management
- [x] User authentication (OAuth + credentials)
- [x] User registration
- [x] Admin dashboard layout
- [x] About, FAQ, Contact pages
- [x] Miners profitability page
- [x] Cart API routes
- [x] Orders API routes
- [x] Contact form API
- [x] Database schema (12 models)
- [x] Seed data (10 products)
- [x] Responsive design
- [x] Light/dark mode

### 🚧 Features to Complete

- [ ] Profile dashboard (user info + order history)
- [ ] Admin product management (CRUD)
- [ ] Admin order management (status updates)
- [ ] Admin user management
- [ ] PayPal payment integration
- [ ] Revolut payment integration
- [ ] Email notifications
- [ ] Advanced search
- [ ] Product reviews
- [ ] Inventory tracking
- [ ] Analytics dashboard

## Technology Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4, Shadcn/ui, Radix UI
- **Database**: SQLite/PostgreSQL, Prisma ORM
- **Authentication**: NextAuth.js 5
- **State**: React Context API
- **Icons**: Lucide React
- **Forms**: React Hook Form, Zod

## Troubleshooting

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

### Database Issues

```bash
# Reset database
rm prisma/dev.db
npx prisma generate
npx prisma db push
npx tsx prisma/seed.ts
```

### Node Version Warning

Current: Node.js 18.19.0 works but upgrade to 20.9.0+ recommended:

```bash
nvm install 20
nvm use 20
```

## API Documentation

### Cart API

```
GET    /api/cart              - Get user's cart
POST   /api/cart              - Add item to cart
PATCH  /api/cart              - Update item quantity
DELETE /api/cart?productId=X  - Remove item from cart
POST   /api/cart/clear        - Clear entire cart
```

### Orders API

```
GET    /api/orders                  - Get user's orders (all for admin)
POST   /api/orders                  - Create new order
PATCH  /api/orders                  - Update order status (admin)
DELETE /api/orders?orderId=X        - Delete order (admin)
```

### Contact API

```
POST   /api/contact          - Submit contact form
```

### Authentication API

```
POST   /api/auth/register    - Register new user
POST   /api/auth/[...nextauth]  - NextAuth endpoints
```

## Security Notes

- All passwords are hashed with bcrypt (10 rounds)
- CSRF protection via NextAuth
- SQL injection prevented by Prisma
- XSS protection enabled
- Session-based authentication with JWT
- Environment variables protected
- Role-based access control (admin/user)

## Support & Documentation

- **README.md**: Project overview and setup
- **DEVELOPMENT_GUIDE.md**: Detailed implementation guide
- **This File**: Complete installation and deployment guide

## License

Created for Crypo Cryptocurrency Mining Hardware Store.

## Contact

For questions or support:
- Email: admin@crypo.com
- Website: Check deployed URL after deployment

---

**Note**: This is a production-ready foundation with core ecommerce functionality. Additional features like payment gateway integration, advanced admin CRUD operations, and email notifications can be added following the patterns established in the codebase.
