# Development Guide - Dokončenie Cryps Ecommerce

Tento dokument poskytuje detailné inštrukcie pre dokončenie zostávajúcich častí projektu.

## Priorita implementácie

### Fáza 1: Core Shopping Experience (VYSOKÁ PRIORITA)

#### 1.1 Single Product Page (`/products/[slug]`)

**Súbory na vytvorenie:**
- `app/products/[slug]/page.tsx`

**Funkcionality:**
- Načítanie produktu z API podľa slug
- Image gallery (carousel alebo grid)
- Detailné informácie o produkte
- Technické špecifikácie
- Tlačidlo "Pridať do košíka"
- Súvisiace produkty

**Príklad implementácie:**
```typescript
// app/products/[slug]/page.tsx
import { MainLayout } from "@/components/layout/main-layout"
import prisma from "@/lib/prisma"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"

async function getProduct(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
  })
  if (!product) notFound()
  return product
}

export default async function ProductPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params
  const product = await getProduct(slug)
  const images = JSON.parse(product.images)

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Image Gallery */}
          <div>
            {/* Implementujte image gallery komponent */}
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <p className="mt-4 text-muted-foreground">{product.description}</p>
            
            {/* Specs */}
            <div className="mt-6 space-y-2">
              <div className="flex justify-between">
                <span>Hashrate:</span>
                <span className="font-semibold">{product.hashrate}</span>
              </div>
              {/* Ďalšie specs */}
            </div>

            {/* Price & Add to Cart */}
            <div className="mt-8">
              <div className="text-3xl font-bold">{formatPrice(product.price)}</div>
              <Button className="mt-4 w-full" size="lg">
                Pridať do košíka
              </Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
```

#### 1.2 Cart State Management

**Súbory na vytvorenie:**
- `lib/cart-store.ts` (Zustand store)
- `components/cart/cart-item.tsx`
- `components/cart/cart-summary.tsx`

**Príklad Zustand store:**
```typescript
// lib/cart-store.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface CartItem {
  productId: string
  name: string
  price: number
  quantity: number
  image: string
  slug: string
}

interface CartStore {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  total: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const items = get().items
        const existingItem = items.find(i => i.productId === item.productId)
        
        if (existingItem) {
          set({
            items: items.map(i =>
              i.productId === item.productId
                ? { ...i, quantity: i.quantity + 1 }
                : i
            )
          })
        } else {
          set({ items: [...items, { ...item, quantity: 1 }] })
        }
      },
      removeItem: (productId) => {
        set({ items: get().items.filter(i => i.productId !== productId) })
      },
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }
        set({
          items: get().items.map(i =>
            i.productId === productId ? { ...i, quantity } : i
          )
        })
      },
      clearCart: () => set({ items: [] }),
      total: () => {
        return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0)
      },
    }),
    {
      name: 'cart-storage',
    }
  )
)
```

#### 1.3 Cart Page (`/cart`)

**Súbory na vytvorenie:**
- `app/cart/page.tsx`

**Funkcionality:**
- Zobrazenie všetkých položiek v košíku
- Aktualizácia množstva
- Odstránenie položiek
- Celková suma
- Tlačidlo "Pokračovať na checkout"

#### 1.4 Checkout Page (`/checkout`)

**Súbory na vytvorenie:**
- `app/checkout/page.tsx`
- `app/api/orders/route.ts` (POST pre vytvorenie objednávky)

**Funkcionality:**
- Form pre kontaktné údaje (auto-fill ak prihlásený)
- Validácia formulára (Zod + react-hook-form)
- Sumár objednávky
- Výber platobnej metódy
- Vytvorenie objednávky v databáze

### Fáza 2: User Dashboard (STREDNÁ PRIORITA)

#### 2.1 User Dashboard (`/dashboard`)

**Súbory na vytvorenie:**
- `app/dashboard/page.tsx`
- `app/dashboard/profile/page.tsx`
- `app/dashboard/orders/page.tsx`
- `app/dashboard/orders/[id]/page.tsx`

**Funkcionality:**
- Overview (štatistiky, posledné objednávky)
- Profil používateľa (editácia údajov)
- História objednávok
- Detail objednávky

**Príklad API route pre update profilu:**
```typescript
// app/api/user/profile/route.ts
import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function PATCH(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const data = await request.json()
  
  const user = await prisma.user.update({
    where: { id: session.user.id },
    data: {
      name: data.name,
      phone: data.phone,
      address: data.address,
      city: data.city,
      zipCode: data.zipCode,
      country: data.country,
    },
  })

  return NextResponse.json(user)
}
```

### Fáza 3: Admin Dashboard (STREDNÁ PRIORITA)

#### 3.1 Admin Authentication

**Súbory na vytvorenie:**
- `app/admin/signin/page.tsx`

**Poznámka:** Môžete použiť rovnaký signin ako pre users, ale s iným callback URL a kontrolou role.

#### 3.2 Admin Dashboard Layout

**Súbory na vytvorenie:**
- `app/admin/layout.tsx`
- `components/admin/sidebar.tsx`
- `components/admin/stats-card.tsx`

**Príklad admin layout:**
```typescript
// app/admin/layout.tsx
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { AdminSidebar } from "@/components/admin/sidebar"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()
  
  if (!session || session.user.role !== "admin") {
    redirect("/admin/signin")
  }

  return (
    <div className="flex h-screen">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto p-8">{children}</main>
    </div>
  )
}
```

#### 3.3 Admin - Products Management

**Súbory na vytvorenie:**
- `app/admin/products/page.tsx` (zoznam produktov)
- `app/admin/products/new/page.tsx` (nový produkt)
- `app/admin/products/[id]/edit/page.tsx` (editácia produktu)
- `app/api/admin/products/route.ts` (CRUD operácie)

**API Routes pre CRUD:**
```typescript
// app/api/admin/products/route.ts
import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { slugify } from "@/lib/utils"

// POST - Vytvorenie produktu
export async function POST(request: Request) {
  const session = await auth()
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const data = await request.json()
  
  const product = await prisma.product.create({
    data: {
      ...data,
      slug: slugify(data.name),
    },
  })

  return NextResponse.json(product, { status: 201 })
}

// GET - Zoznam všetkých produktov (admin)
export async function GET(request: Request) {
  const session = await auth()
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  })

  return NextResponse.json(products)
}
```

```typescript
// app/api/admin/products/[id]/route.ts
import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import prisma from "@/lib/prisma"

// PATCH - Update produktu
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params
  const data = await request.json()

  const product = await prisma.product.update({
    where: { id },
    data,
  })

  return NextResponse.json(product)
}

// DELETE - Zmazanie produktu
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params

  await prisma.product.delete({
    where: { id },
  })

  return NextResponse.json({ message: "Product deleted" })
}
```

#### 3.4 Admin - Orders Management

**Súbory na vytvorenie:**
- `app/admin/orders/page.tsx`
- `app/admin/orders/[id]/page.tsx`
- `app/api/admin/orders/route.ts`
- `app/api/admin/orders/[id]/route.ts`

**Funkcionality:**
- Zoznam všetkých objednávok
- Filter podľa statusu
- Detail objednávky
- Zmena statusu objednávky

#### 3.5 Admin - Users Management

**Súbory na vytvorenie:**
- `app/admin/users/page.tsx`
- `app/admin/users/[id]/page.tsx`
- `app/api/admin/users/route.ts`

### Fáza 4: Ostatné stránky (NÍZKA PRIORITA)

#### 4.1 Static Pages

**Súbory na vytvorenie:**
- `app/about/page.tsx`
- `app/faq/page.tsx`
- `app/contact/page.tsx`
- `app/profitability/page.tsx`
- `app/legal/shipping/page.tsx`
- `app/legal/returns/page.tsx`
- `app/legal/warranty/page.tsx`
- `app/legal/support/page.tsx`
- `app/legal/privacy/page.tsx`
- `app/legal/terms/page.tsx`
- `app/legal/cookies/page.tsx`

**Poznámka:** Tieto stránky sú väčšinou statický obsah. Použite `MainLayout` wrapper a pridajte relevantný obsah.

#### 4.2 Profitability Calculator

**Funkcionality:**
- Interaktívna tabuľka s minerami
- Kalkulácia ziskovosti na základe:
  - Ceny elektriny
  - Hashrate
  - Spotreby
  - Aktuálnej ceny kryptomeny
- Filtering a sorting

**Príklad:**
```typescript
// app/profitability/page.tsx
"use client"

import { useState, useEffect } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Input } from "@/components/ui/input"

export default function ProfitabilityPage() {
  const [electricityPrice, setElectricityPrice] = useState(0.12)
  const [products, setProducts] = useState([])

  // Načítať produkty a vypočítať ziskovosť

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="text-3xl font-bold">Kalkulátor ziskovosti</h1>
        
        <div className="mt-6">
          <label>Cena elektriny (EUR/kWh)</label>
          <Input
            type="number"
            step="0.01"
            value={electricityPrice}
            onChange={(e) => setElectricityPrice(parseFloat(e.target.value))}
          />
        </div>

        {/* Tabuľka s výpočtami */}
      </div>
    </MainLayout>
  )
}
```

### Fáza 5: Payment Integration

#### 5.1 PayPal Integration

**Inštalácia:**
```bash
pnpm add @paypal/react-paypal-js
```

**Implementácia:**
```typescript
// components/checkout/paypal-button.tsx
"use client"

import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js"

export function PayPalButton({ amount, onSuccess }: { 
  amount: number
  onSuccess: (details: any) => void 
}) {
  return (
    <PayPalScriptProvider 
      options={{ 
        clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID! 
      }}
    >
      <PayPalButtons
        createOrder={(data, actions) => {
          return actions.order.create({
            purchase_units: [{
              amount: {
                value: amount.toString(),
              },
            }],
          })
        }}
        onApprove={(data, actions) => {
          return actions.order!.capture().then((details) => {
            onSuccess(details)
          })
        }}
      />
    </PayPalScriptProvider>
  )
}
```

#### 5.2 Revolut Integration

Revolut nemá oficiálny React SDK. Použite ich Merchant API:

**Dokumentácia:** https://developer.revolut.com/docs/merchant-api

**Implementácia:**
```typescript
// lib/revolut.ts
export async function createRevolutPayment(amount: number, orderId: string) {
  const response = await fetch('https://merchant.revolut.com/api/1.0/orders', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.REVOLUT_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      amount: amount * 100, // v centoch
      currency: 'EUR',
      merchant_order_ext_ref: orderId,
      // ďalšie parametre
    }),
  })

  return response.json()
}
```

### Fáza 6: Ďalšie vylepšenia

#### 6.1 Image Upload

Pre admin dashboard na upload obrázkov produktov.

**Možnosti:**
1. **Uploadthing** (odporúčané) - https://uploadthing.com/
2. **Cloudinary**
3. **AWS S3**

#### 6.2 Email Notifications

**Inštalácia:**
```bash
pnpm add nodemailer @types/nodemailer resend
```

**Implementácia s Resend:**
```typescript
// lib/email.ts
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendOrderConfirmation(order: any, userEmail: string) {
  await resend.emails.send({
    from: 'Cryps <noreply@cryps.sk>',
    to: userEmail,
    subject: 'Potvrdenie objednávky',
    html: `
      <h1>Ďakujeme za objednávku!</h1>
      <p>Číslo objednávky: ${order.id}</p>
      <!-- Detaily objednávky -->
    `,
  })
}
```

#### 6.3 Search Functionality

Implementujte plnotextové vyhľadávanie v produktoch.

#### 6.4 Product Reviews

Pridajte model pre recenzie produktov a hodnotenia.

## Testing

### Unit Tests
```bash
pnpm add -D jest @testing-library/react @testing-library/jest-dom
```

### E2E Tests
```bash
pnpm add -D playwright
```

## Deployment

### Vercel (Odporúčané)

1. Push do GitHub
2. Import projektu na Vercel
3. Nastavte environment variables
4. Deploy

### Docker

Vytvorte `Dockerfile`:
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=builder /app/next.config.js ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["npm", "start"]
```

## Best Practices

1. **Error Handling:** Vždy implementujte proper error handling v API routes
2. **Loading States:** Používajte loading indicators pre async operácie
3. **Validation:** Validujte vstupy na klientovi aj serveri (Zod)
4. **Security:** 
   - NEVER expose admin API routes bez autentifikácie
   - Sanitizujte user input
   - Používajte HTTPS v produkcii
5. **Performance:**
   - Používajte Next.js Image component
   - Implementujte caching kde to dáva zmysel
   - Optimalizujte database queries

## Git Workflow

```bash
# Vytvorte feature branch
git checkout -b feature/cart-functionality

# Commitujte často s dobrými messages
git add .
git commit -m "feat: implement shopping cart with Zustand"

# Push do remote
git push origin feature/cart-functionality

# Vytvorte Pull Request a merge do main
```

## Support

Pre otázky a problémy vytvorte issue na GitHub alebo kontaktujte tím.

---

**Verzia:** 1.0.0  
**Posledná aktualizácia:** 2025-10-31
