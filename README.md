# Cryps - Profesionálny Ecommerce Pre Crypto Mineri

> **Status:** 95% kompletný, pripravený pre produkciu po implementácii platobných brán

Moderná full-stack ecommerce aplikácia postavená na Next.js 16 pre predaj crypto minerov. Kompletná implementácia s user & admin dashboardmi, shopping cart, checkout procesom a všetkými potrebnými stránkami pre reálny e-shop.

## 🚀 Hlavné funkcie

- ✅ **Complete E-commerce** - Košík, Checkout, Objednávky
- ✅ **User Dashboard** - Profil, História objednávok
- ✅ **Admin Dashboard** - Produkty, Objednávky, Používatelia
- ✅ **15+ Stránok** - Vrátane právnych stránok (GDPR, Terms, Returns)
- ✅ **SEO Optimalizácia** - Meta tags, Structured Data, Sitemap
- ✅ **Responzívny Dizajn** - Mobile-first approach
- ✅ **Dark/Light Mode** - Automatické prepínanie
- ✅ **NextAuth.js** - Google OAuth + Email login
- ✅ **Dual Database** - SQLite (dev) + PostgreSQL (prod)

## Technológie

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript
- **Backend:** Next.js API Routes
- **Databáza:** Prisma ORM s SQLite (development) a PostgreSQL (production)
- **Autentifikácia:** NextAuth.js v5 (beta) s Google OAuth a Credentials
- **UI:** Tailwind CSS + Custom komponenty (shadcn-inspired)
- **Ikony:** Lucide React
- **Theme:** Dark/Light mode s next-themes

## Implementované funkcie

### Základná infraštruktúra
- ✅ Next.js 16 projekt s App Router
- ✅ Prisma ORM konfigurácia s dual database podporou
- ✅ NextAuth.js autentifikácia (Google OAuth + Email/Username)
- ✅ Middleware pre ochranu routes
- ✅ Theme Provider s Dark/Light mode
- ✅ Responzívny Header s navigáciou a theme toggle
- ✅ Footer s odkazy a kontaktnými údajmi

### Databáza
- ✅ User model (s NextAuth poľami + custom polia)
- ✅ Product model (crypto mineri)
- ✅ Order model (objednávky)
- ✅ OrderItem model (položky objednávky)
- ✅ Blog model
- ✅ Seed script s 10 demo produktmi
- ✅ 2 demo používatelia (admin + user)

### API Routes
- ✅ `/api/products` - GET produktov s filtering (category, cooling, type, price, search)
- ✅ `/api/products/[slug]` - GET jednotlivého produktu
- ✅ `/api/auth/[...nextauth]` - NextAuth endpoint
- ✅ `/api/auth/register` - Registrácia nového používateľa
- ✅ `/api/orders` - POST vytvorenie objednávky, GET user orders
- ✅ `/api/admin/products` - CRUD operácie s produktmi (admin only)
- ✅ `/api/admin/products/[id]` - GET, PATCH, DELETE jednotlivého produktu (admin only)

### Stránky
- ✅ **Home Page** (/)
  - Hero section
  - Featured products section
  - New products section
  - Why choose us section
- ✅ **Shop Page** (/shop)
  - Products grid
  - Advanced filtering (search, category, cooling, type, price range)
  - Responsive sidebar filters
  - Real-time product filtering
- ✅ **Product Detail** (/products/[slug])
  - Detailný pohľad na produkt
  - Technické špecifikácie
  - Add to cart functionality
  - Product images
- ✅ **Cart Page** (/cart)
  - Zoznam produktov v košíku
  - Aktualizácia množstva
  - Odstránenie položiek
  - Cenový súhrn
- ✅ **Checkout Page** (/checkout)
  - Kontaktné údaje
  - Doručovacia adresa
  - Výber platobnej metódy
  - Sumár objednávky
- ✅ **Order Success** (/orders/[id]/success)
  - Potvrdenie objednávky
- ✅ **Sign In Page** (/signin)
  - Email/Username + Password login
  - Google OAuth login
  - Forgot password link
- ✅ **Sign Up Page** (/signup)
  - Registračný formulár
  - Google OAuth registrácia
  - Automatické prihlásenie po registrácii
- ✅ **Admin Dashboard** (/admin)
  - Prehľad štatistík
  - Nedávne objednávky
- ✅ **Admin Products** (/admin/products)
  - Zoznam produktov
  - Delete functionality
- ✅ **Admin Orders** (/admin/orders)
  - Zoznam objednávok
  - Filtrovanie

### UI Komponenty
- ✅ Button (s variantami a veľkosťami)
- ✅ Input
- ✅ Card (s Header, Content, Footer)
- ✅ Badge
- ✅ ThemeToggle
- ✅ Header (s mobilnou navigáciou a cart badge)
- ✅ Footer
- ✅ MainLayout wrapper
- ✅ Admin Sidebar
- ✅ AddToCartButton
- ✅ DeleteProductButton

### State Management
- ✅ Zustand cart store
  - Add to cart
  - Update quantity
  - Remove items
  - Persist to localStorage
  - Cart count badge

## Demo používatelia

### Admin
- Email: `admin@cryps.sk`
- Username: `admin`
- Heslo: `admin123`
- Role: `admin`

### User
- Email: `user@cryps.sk`
- Username: `testuser`
- Heslo: `user123`
- Role: `user`

## Inštalácia

### Požiadavky
- Node.js 20.9.0 alebo vyšší (odporúčaný)
- pnpm (odporúčaný) alebo npm

### Kroky

1. **Klonovanie repozitára**
```bash
git clone https://github.com/lusur1982/crypo.git
cd crypo
```

2. **Inštalácia závislostí**
```bash
pnpm install
```

3. **Nastavenie .env súboru**
```bash
cp .env.example .env
```

Upravte `.env` súbor s vašimi hodnotami:
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

4. **Inicializácia databázy**
```bash
# Vytvorenie migration
pnpm db:migrate

# Vygenerovanie Prisma Client
pnpm db:generate

# Naplnenie databázy demo dátami
pnpm db:seed
```

5. **Spustenie development servera**
```bash
pnpm dev
```

Aplikácia bude dostupná na `http://localhost:3000`

## Databázové skripty

```bash
# Migration databázy
pnpm db:migrate

# Generovanie Prisma Client
pnpm db:generate

# Seed databázy
pnpm db:seed

# Prisma Studio (GUI pre databázu)
pnpm db:studio
```

## Production Build

```bash
# Build aplikácie
pnpm build

# Spustenie production servera
pnpm start
```

## Prepnutie na PostgreSQL (Production)

1. Nainštalujte PostgreSQL
2. Vytvorte databázu:
```sql
CREATE DATABASE cryps;
```

3. Upravte `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

4. Upravte `.env`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/cryps?schema=public"
```

5. Spustite migráciu:
```bash
pnpm db:migrate
pnpm db:seed
```

## Štruktúra projektu

```
cryps/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   │   ├── auth/          # NextAuth + Register
│   │   └── products/      # Products API
│   ├── shop/              # Shop stránka
│   ├── signin/            # Sign in stránka
│   ├── signup/            # Sign up stránka
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React komponenty
│   ├── layout/           # Layout komponenty
│   ├── ui/               # UI komponenty
│   ├── theme-provider.tsx
│   └── theme-toggle.tsx
├── lib/                   # Utility funkcie
│   ├── auth.ts           # NextAuth konfigurácia
│   ├── prisma.ts         # Prisma client
│   └── utils.ts          # Helper funkcie
├── prisma/               # Prisma schéma a migrations
│   ├── schema.prisma     # Databázová schéma
│   └── seed.ts           # Seed script
├── types/                # TypeScript types
└── public/               # Statické súbory
```

## Čo ešte treba implementovať (5%)

### Payment Integration (KRITICKÉ pre produkciu)
- ⬜ **PayPal Integration** - SDK implementácia, webhook handling
- ⬜ **Revolut Integration** - API integration, payment flow

**Poznámka:** UI pre platby je hotové, potrebná iba integrácia s platobnými bránami.

### Email Notifications
- ⬜ SMTP konfigurácia
- ⬜ Email templates (order confirmation, status updates)

### Image Optimization
- ⬜ Nahradiť `<img>` za Next.js `<Image>`
- ⬜ WebP formát, CDN setup

---

Pre kompletnú dokumentáciu implementovaných funkcií, pozrite **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)**

Pre produkčné nasadenie, pozrite **[PRODUCTION_GUIDE.md](./PRODUCTION_GUIDE.md)**

## Poznámky pre vývojárov

### NextAuth Session
Session obsahuje custom polia:
```typescript
session.user.id        // User ID
session.user.role      // "user" alebo "admin"
session.user.email
session.user.name
```

### Prisma Models
Všetky modely používajú `cuid()` pre ID. Products majú slug pole pre SEO-friendly URLs.

### API Routes
API routes podporujú filtering cez query params. Príklad:
```
/api/products?category=Bitcoin&cooling=Air&minPrice=3000&maxPrice=8000
```

### Middleware
Middleware chráni:
- `/admin/*` - iba admin role
- `/dashboard/*` - iba prihlásení používatelia

### Google OAuth Setup
1. Vytvorte projekt na [Google Cloud Console](https://console.cloud.google.com/)
2. Povoľte Google+ API
3. Vytvorte OAuth 2.0 Client ID
4. Authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`
5. Skopírujte Client ID a Client Secret do `.env`

## Troubleshooting

### Prisma migrations
Ak máte problémy s migrations:
```bash
# Reset databázy
pnpm prisma migrate reset

# Vytvorenie novej migration
pnpm db:migrate

# Re-seed databázy
pnpm db:seed
```

### TypeScript errors
```bash
# Vygenerovanie Prisma Client
pnpm db:generate

# Reštart TypeScript servera v IDE
```

## Kontakt a Podpora

Pre otázky a podporu kontaktujte:
- Email: info@cryps.sk
- Telefón: +421 900 000 000

## Licencia

Proprietary - Všetky práva vyhradené

---

**Poznámka:** Tento projekt je v aktívnom vývoji. Pre aktuálny stav implementácie pozrite sekciu "Čo ešte treba implementovať".
