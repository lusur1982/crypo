# Changelog

## [0.2.0] - 2025-10-31

### Core Shopping Experience

#### Pridané
- **Cart State Management**: Zustand store s persist do localStorage
  - Add to cart funkcionalita
  - Update quantity
  - Remove items
  - Real-time cart count v headeri
  
- **Single Product Page** (`/products/[slug]`)
  - Detailný pohľad na produkt
  - Technické špecifikácie (hashrate, power, cooling, algorithm)
  - Badge pre category, type, featured
  - Add to cart button s feedback
  - Stock indikátor
  - SEO optimalizované (product name v title)

- **Cart Page** (`/cart`)
  - Zoznam všetkých produktov v košíku
  - Quantity controls (plus/minus)
  - Remove item funkcionalita
  - Empty cart state
  - Cenový súhrn (subtotal, shipping, total)
  - CTA buttons (continue shopping, checkout)

- **Checkout Page** (`/checkout`)
  - Kontaktné údaje formulár (name, email, phone)
  - Doručovacia adresa (address, city, zip, country)
  - Výber platobnej metódy (PayPal, Revolut)
  - Order summary s položkami
  - Shipping cost kalkulácia (free over 500 EUR)
  - Form validácia

- **Orders API**
  - POST `/api/orders` - Vytvorenie objednávky
  - GET `/api/orders` - User orders list
  - Order creation s customer details
  - Order items creation

- **Order Success Page** (`/orders/[id]/success`)
  - Potvrdenie úspešnej objednávky
  - Order ID display
  - CTA buttons (continue shopping, view orders)

#### Zmenené
- **Header**: Pridaný cart badge s počtom položiek
- **Header**: Cart icon s visual count indicator
- **Product Cards**: Link na product detail page

### Admin Dashboard

#### Pridané
- **Admin Authentication**
  - Dedicated admin signin page (`/admin/signin`)
  - Admin shield icon a špeciálny styling
  - Protection middleware (admin role check)

- **Admin Layout**
  - Sidebar navigation
  - Admin routes protection
  - Logout functionality

- **Admin Dashboard** (`/admin`)
  - Stats cards (revenue, orders, products, users)
  - Recent orders table
  - Real-time statistics

- **Admin Products Management** (`/admin/products`)
  - Products list table
  - Product details (name, category, type, price, stock)
  - Delete product functionality
  - Featured indicator

- **Admin Orders Management** (`/admin/orders`)
  - Orders list table
  - Order details (customer, items, total, status)
  - Payment status indicator
  - Date formatting

- **Admin API Routes**
  - GET `/api/admin/products` - List all products
  - POST `/api/admin/products` - Create product
  - GET `/api/admin/products/[id]` - Get product
  - PATCH `/api/admin/products/[id]` - Update product
  - DELETE `/api/admin/products/[id]` - Delete product
  - All protected with admin role check

#### Komponenty
- **Badge** - UI komponent pre tagy a labels
- **AdminSidebar** - Navigation sidebar pre admin
- **AddToCartButton** - Product add to cart s feedback
- **DeleteProductButton** - Admin product delete s confirmation

### Technical Improvements
- Zustand state management pre košík
- Client-side persistence (localStorage)
- Better TypeScript typing
- Proper error handling
- Loading states
- Form validation
- Responsive design pre všetky nové stránky

---

## [0.1.0] - 2025-10-31

### Základná infraštruktúra
- Next.js 16 s App Router
- Prisma ORM (SQLite + PostgreSQL support)
- NextAuth.js authentication (Google OAuth + Credentials)
- Dark/Light theme
- Header a Footer
- Home page
- Shop page s filtering
- Sign in/Sign up pages
- Product a User modely
- Demo seed data (10 produktov, 2 users)
