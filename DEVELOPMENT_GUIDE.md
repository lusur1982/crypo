# Development Guide - Crypo Ecommerce Platform

This guide provides detailed implementation instructions for completing the remaining features of the Crypo ecommerce platform.

## Quick Start

1. Ensure database is seeded: `npx tsx prisma/seed.ts`
2. Start dev server: `npm run dev`
3. Access at: http://localhost:3000

## Implementation Priority

### Phase 1: Core Ecommerce (High Priority)
1. Single Product Page
2. Cart Functionality
3. Checkout Process

### Phase 2: User Features (Medium Priority)
4. Profile Dashboard
5. Content Pages (About, FAQ, Contact)

### Phase 3: Admin Features (High Priority)
6. Admin Dashboard
7. Admin Product Management
8. Admin Order Management

### Phase 4: Additional Features (Medium Priority)
9. Miners Profitability Calculator
10. Payment Integration

## Detailed Implementation Guide

### 1. Single Product Page (/shop/[slug]/page.tsx)

**File Location**: `app/shop/[slug]/page.tsx`

**Key Features**:
- Dynamic routing with product slug
- Server component for SEO
- Image gallery
- Add to cart button
- Product specifications
- Related products

**Implementation**:

```typescript
import { notFound } from "next/navigation"
import Image from "next/image"
import prisma from "@/lib/prisma"
import { AddToCartButton } from "@/components/product/add-to-cart-button"
import { formatPrice } from "@/lib/utils"

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
  })

  if (!product) return {}

  return {
    title: product.metaTitle || `${product.name} | Crypo`,
    description: product.metaDescription || product.description,
  }
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
    include: { category: true },
  })

  if (!product) notFound()

  const images = JSON.parse(product.images)

  return (
    <div className="container py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Images */}
        <div className="space-y-4">
          {/* Main image and gallery */}
        </div>
        
        {/* Right: Details */}
        <div className="space-y-6">
          <h1 className="text-4xl font-bold">{product.name}</h1>
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-xl text-muted-foreground line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
          
          {/* Specifications */}
          <div className="border rounded-lg p-6">
            <h3 className="font-semibold mb-4">Specifications</h3>
            {/* Add spec table */}
          </div>
          
          <AddToCartButton productId={product.id} />
        </div>
      </div>
    </div>
  )
}
```

**Required Components**:
- `components/product/add-to-cart-button.tsx` (Client component)
- Image gallery component

### 2. Cart Page (/cart/page.tsx)

**File Location**: `app/cart/page.tsx`

**Key Features**:
- Display cart items
- Update quantities
- Remove items
- Calculate totals
- Checkout button

**Implementation Steps**:

1. Create cart context provider
2. Create cart API routes
3. Build cart UI

**Cart Context** (`lib/cart-context.tsx`):

```typescript
"use client"

import { createContext, useContext, useState, useEffect } from "react"

interface CartItem {
  productId: string
  quantity: number
  product: any
}

interface CartContextType {
  items: CartItem[]
  addItem: (productId: string, quantity: number) => Promise<void>
  updateQuantity: (productId: string, quantity: number) => Promise<void>
  removeItem: (productId: string) => Promise<void>
  clearCart: () => Promise<void>
  total: number
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  // Implement cart functions
  
  return (
    <CartContext.Provider value={{
      items,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      total,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart must be used within CartProvider")
  return context
}
```

**Cart API** (`app/api/cart/route.ts`):

```typescript
import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import prisma from "@/lib/prisma"
import { authOptions } from "@/lib/auth"

export async function GET() {
  const session = await getServerSession(authOptions)
  
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const cart = await prisma.cart.findUnique({
    where: { userId: session.user.id },
    include: {
      items: {
        include: { product: true },
      },
    },
  })

  return NextResponse.json(cart || { items: [] })
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions)
  
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { productId, quantity } = await request.json()

  // Create or update cart
  let cart = await prisma.cart.findUnique({
    where: { userId: session.user.id },
  })

  if (!cart) {
    cart = await prisma.cart.create({
      data: { userId: session.user.id },
    })
  }

  // Add or update cart item
  const existingItem = await prisma.cartItem.findUnique({
    where: {
      cartId_productId: {
        cartId: cart.id,
        productId,
      },
    },
  })

  if (existingItem) {
    await prisma.cartItem.update({
      where: { id: existingItem.id },
      data: { quantity: existingItem.quantity + quantity },
    })
  } else {
    await prisma.cartItem.create({
      data: {
        cartId: cart.id,
        productId,
        quantity,
      },
    })
  }

  return NextResponse.json({ success: true })
}
```

### 3. Checkout Page (/checkout/page.tsx)

**File Location**: `app/checkout/page.tsx`

**Key Features**:
- Customer info form (auto-fill if logged in)
- Login/signup option for guests
- Shipping details
- Order summary
- Payment method selection
- Order creation

**Form Structure**:

```typescript
"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import { useCart } from "@/lib/cart-context"
import { useRouter } from "next/navigation"

export default function CheckoutPage() {
  const { data: session } = useSession()
  const { items, total } = useCart()
  const router = useRouter()
  
  const [formData, setFormData] = useState({
    customerName: session?.user?.name || "",
    customerEmail: session?.user?.email || "",
    customerPhone: "",
    shippingAddress: "",
    shippingCity: "",
    shippingState: "",
    shippingZip: "",
    shippingCountry: "USA",
    paymentMethod: "paypal",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Create order
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData,
        items,
        total,
      }),
    })

    const order = await response.json()

    // Redirect to payment
    if (formData.paymentMethod === "paypal") {
      router.push(`/payment/paypal?orderId=${order.id}`)
    } else {
      router.push(`/payment/revolut?orderId=${order.id}`)
    }
  }

  return (
    <div className="container py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Form */}
        <div>
          <form onSubmit={handleSubmit}>
            {/* Customer details */}
            {/* Shipping details */}
            {/* Payment method */}
          </form>
        </div>
        
        {/* Right: Order summary */}
        <div>
          {/* Cart items */}
          {/* Totals */}
        </div>
      </div>
    </div>
  )
}
```

### 4. Profile Dashboard (/profile/page.tsx)

**File Location**: `app/profile/page.tsx`

**Key Features**:
- Display user information
- Edit user details (updates both databases)
- Order history table
- Order details

**Implementation**:

```typescript
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import prisma from "@/lib/prisma"
import { ProfileForm } from "./profile-form"
import { OrdersTable } from "./orders-table"

export default async function ProfilePage() {
  const session = await getServerSession(authOptions)
  
  if (!session?.user) {
    redirect("/auth/signin")
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  })

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    include: {
      items: {
        include: { product: true },
      },
    },
    orderBy: { createdAt: "desc" },
  })

  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold mb-8">My Profile</h1>
      
      <div className="grid gap-8">
        <ProfileForm user={user} />
        <OrdersTable orders={orders} />
      </div>
    </div>
  )
}
```

### 5. Admin Dashboard (/admin/page.tsx)

**File Location**: `app/admin/page.tsx`

**Key Features**:
- Stats overview
- Recent orders
- Quick actions
- Charts (optional)

**Admin Layout** (`app/admin/layout.tsx`):

```typescript
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { AdminNav } from "@/components/admin/admin-nav"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)
  
  if (!session?.user || session.user.role !== "admin") {
    redirect("/admin/signin")
  }

  return (
    <div className="flex min-h-screen">
      <AdminNav />
      <main className="flex-1 p-8">{children}</main>
    </div>
  )
}
```

**Admin Navigation** (`components/admin/admin-nav.tsx`):

```typescript
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/content", label: "Content" },
  { href: "/admin/settings", label: "Settings" },
]

export function AdminNav() {
  const pathname = usePathname()

  return (
    <nav className="w-64 border-r bg-muted/40 p-6">
      <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
      <ul className="space-y-2">
        {navItems.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={cn(
                "block px-4 py-2 rounded-lg transition-colors",
                pathname === item.href
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
```

## Database Sync Strategy

For admin operations that modify data, ensure both databases are updated:

```typescript
// Example: Update product in both databases
async function updateProduct(id: string, data: any) {
  // Update SQLite
  await prisma.product.update({
    where: { id },
    data,
  })

  // If PostgreSQL is configured
  if (process.env.POSTGRES_URL) {
    const pgPrisma = new PrismaClient({
      datasources: { db: { url: process.env.POSTGRES_URL } },
    })
    
    await pgPrisma.product.update({
      where: { id },
      data,
    })
    
    await pgPrisma.$disconnect()
  }
}
```

## API Route Patterns

All API routes should follow this structure:

```typescript
import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import prisma from "@/lib/prisma"
import { authOptions } from "@/lib/auth"

export async function GET(request: Request) {
  try {
    // Authentication check
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Admin check if needed
    if (session.user.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    // Business logic
    const data = await prisma.model.findMany()

    return NextResponse.json(data)
  } catch (error) {
    console.error("API Error:", error)
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    )
  }
}
```

## Testing Checklist

For each feature implementation:

- [ ] Functionality works as expected
- [ ] Responsive design (mobile, tablet, desktop)
- [ ] Loading states implemented
- [ ] Error handling in place
- [ ] Authentication/authorization working
- [ ] Both databases updated (if applicable)
- [ ] SEO metadata configured
- [ ] Accessibility considerations

## Debugging Tips

1. **Database Issues**: Check Prisma Studio
   ```bash
   npx prisma studio
   ```

2. **Authentication Issues**: Check NextAuth debug mode
   ```typescript
   // In lib/auth.ts
   export const authOptions = {
     // ...
     debug: process.env.NODE_ENV === "development",
   }
   ```

3. **API Route Issues**: Use console.log or check Network tab

4. **Build Issues**: Clear Next.js cache
   ```bash
   rm -rf .next
   npm run build
   ```

## Next Steps

1. Complete cart functionality
2. Implement checkout flow
3. Build admin product management
4. Add payment integration
5. Create content pages
6. Test thoroughly
7. Deploy to production

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth Documentation](https://next-auth.js.org)
- [Shadcn/ui Components](https://ui.shadcn.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
