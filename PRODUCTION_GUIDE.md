# Cryps E-commerce - Production Deployment Guide

## ✅ Implementované funkcie

### Core E-commerce
- ✅ Kompletný shop s produktami
- ✅ Košík s perzistenciou (Zustand + localStorage)
- ✅ Checkout proces s formulárom
- ✅ Objednávkový systém
- ✅ User dashboard s profilom a históriou objednávok
- ✅ Admin dashboard (produkty, objednávky, používatelia)

### Stránky
- ✅ Home page (hero, featured, new products, why choose us)
- ✅ Shop page (filtering, sorting, pagination)
- ✅ Product detail pages
- ✅ Cart page
- ✅ Checkout page
- ✅ User dashboard (/dashboard)
- ✅ Admin pages (/admin/*)
- ✅ About page
- ✅ Contact page (s formulárom)
- ✅ FAQ page (s vyhľadávaním)
- ✅ Privacy Policy (GDPR compliant)
- ✅ Terms of Service
- ✅ Returns & Warranty page

### SEO & Performance
- ✅ Meta tags na všetkých stránkach
- ✅ OpenGraph a Twitter cards
- ✅ Structured Data (JSON-LD)
  - Organization schema
  - LocalBusiness schema
  - Product schema (ready for products)
  - FAQ schema (ready for FAQ)
- ✅ Sitemap.xml (dynamický - zahŕňa všetky produkty)
- ✅ Robots.txt
- ✅ SEO-friendly URLs (slug-based)

### Design & UX
- ✅ Responzívny dizajn (mobile-first)
- ✅ Dark/Light mode
- ✅ Prístupnosť (accessibility)
- ✅ Smooth animácie a hover efekty
- ✅ Moderný dizajn s gradientami

---

## ⚠️ Potrebné dokončiť pre produkciu

### 1. Platobné brány (KRITICKÉ)

#### PayPal integrácia
**Status:** Pripravené rozhranie, potrebná implementácia

**Kroky:**
1. Zaregistrovať PayPal Business account
2. Získať API credentials (Client ID, Secret)
3. Nainštalovať PayPal SDK:
   ```bash
   pnpm add @paypal/react-paypal-js
   ```
4. Implementovať PayPal checkout flow v `/app/checkout/page.tsx`
5. Vytvoriť webhook endpoint pre potvrdenie platby

**Dokumentácia:** https://developer.paypal.com/docs/checkout/

**Príklad implementácie:**
```typescript
// app/checkout/page.tsx
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js"

const initialOptions = {
  "client-id": process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID!,
  currency: "EUR",
  intent: "capture",
}

// PayPal Button v checkout
<PayPalButtons
  createOrder={(data, actions) => {
    return actions.order.create({
      purchase_units: [{
        amount: {
          value: finalTotal.toString(),
        },
      }],
    })
  }}
  onApprove={async (data, actions) => {
    const details = await actions.order!.capture()
    // Update order status in database
  }}
/>
```

#### Revolut integrácia
**Status:** Pripravené rozhranie, potrebná implementácia

**Kroky:**
1. Zaregistrovať Revolut Business account
2. Získať API credentials
3. Implementovať Revolut Checkout Widget
4. Vytvoriť webhook endpoint pre status updates

**Dokumentácia:** https://developer.revolut.com/docs/accept-payments

---

### 2. Email notifikácie

**Status:** Nepripravené

**Potrebné:**
- Nastaviť SMTP server (napr. SendGrid, AWS SES, Mailgun)
- Vytvoriť email templates pre:
  - Potvrdenie objednávky
  - Zmena statusu objednávky
  - Registrácia používateľa
  - Reset hesla
  - Kontaktný formulár

**Odporúčaná knižnica:** `nodemailer` alebo `react-email`

---

### 3. Environment Variables

**Potrebné premenné pre produkciu:**

```env
# Database
DATABASE_URL="postgresql://..."

# NextAuth
NEXTAUTH_URL="https://cryps.sk"
NEXTAUTH_SECRET="[generovať: openssl rand -base64 32]"

# Google OAuth
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."

# PayPal
NEXT_PUBLIC_PAYPAL_CLIENT_ID="..."
PAYPAL_CLIENT_SECRET="..."
PAYPAL_WEBHOOK_ID="..."

# Revolut
REVOLUT_API_KEY="..."
REVOLUT_WEBHOOK_SECRET="..."

# Email
SMTP_HOST="..."
SMTP_PORT="587"
SMTP_USER="..."
SMTP_PASSWORD="..."
EMAIL_FROM="info@cryps.sk"
```

---

### 4. Database Migration

**Pre produkciu použiť PostgreSQL:**

1. Vytvoriť PostgreSQL databázu
2. Aktualizovať `DATABASE_URL` v `.env`
3. Spustiť migrácie:
   ```bash
   pnpm prisma migrate deploy
   pnpm prisma db seed
   ```

---

### 5. Image Optimization

**Aktuálne:** Používajú sa `<img>` tagy

**Odporúčané:**
- Nahradiť `<img>` za `<Image>` z `next/image`
- Nastaviť remote patterns v `next.config.js`
- Použiť WebP formát pre obrázky
- Implementovať lazy loading

**Príklad konfigurácie:**
```javascript
// next.config.js
module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'your-cdn.com',
      },
    ],
    formats: ['image/webp', 'image/avif'],
  },
}
```

---

### 6. Error Monitoring

**Odporúčané nástroje:**
- Sentry (error tracking)
- LogRocket (session replay)
- Google Analytics 4

**Implementácia:**
```bash
pnpm add @sentry/nextjs
pnpm sentry-wizard
```

---

### 7. Performance Optimizations

**TODO:**
- [ ] Implementovať caching stratégiu (Redis)
- [ ] Optimalizovať databázové queries (indexy)
- [ ] Použiť CDN pre statické súbory
- [ ] Implementovať rate limiting pre API
- [ ] Nastaviť kompresiu (gzip/brotli)

---

### 8. Security Checklist

**TODO pred produkciou:**
- [ ] HTTPS certifikát (Let's Encrypt)
- [ ] CORS konfigurácia
- [ ] Rate limiting na API endpoints
- [ ] Input validation a sanitization
- [ ] SQL injection protection (Prisma už zabezpečuje)
- [ ] XSS protection (React už zabezpečuje)
- [ ] CSRF tokens pre formuláre
- [ ] Security headers (helmet.js)

---

### 9. Testing

**TODO:**
- [ ] Unit testy (Jest + React Testing Library)
- [ ] Integration testy
- [ ] E2E testy (Playwright/Cypress)
- [ ] Performance testy (Lighthouse)
- [ ] Load testing

---

### 10. Monitoring & Analytics

**Implementovať:**
- Google Analytics 4
- Google Search Console
- Facebook Pixel (ak používate FB reklamy)
- Hotjar (heat maps, user behavior)

---

## 📋 Pre-deployment Checklist

- [ ] Otestovať všetky platobné metódy v sandbox prostredí
- [ ] Overiť email notifikácie
- [ ] Otestovať checkout proces end-to-end
- [ ] Skontrolovať všetky formuláre
- [ ] Otestovať responzívny dizajn na reálnych zariadeniach
- [ ] Skontrolovať SEO meta tagy
- [ ] Otestovať dark/light mode
- [ ] Overiť GDPR compliance
- [ ] Backup stratégia pre databázu
- [ ] SSL certifikát
- [ ] Performance audit (Lighthouse)
- [ ] Accessibility audit (WAVE, axe)

---

## 🚀 Deployment

### Odporúčané hosting platformy:

1. **Vercel** (najjednoduchšie pre Next.js)
   - Automatický CI/CD
   - Edge functions
   - Built-in analytics

2. **AWS** (pre veľké projekty)
   - EC2 / ECS / Lambda
   - RDS pre PostgreSQL
   - S3 + CloudFront pre statické súbory

3. **DigitalOcean** (dobrý pomer cena/výkon)
   - App Platform
   - Managed PostgreSQL
   - Spaces pre súbory

### Deployment kroky (Vercel):

```bash
# 1. Install Vercel CLI
pnpm add -g vercel

# 2. Login
vercel login

# 3. Deploy
vercel

# 4. Set environment variables
vercel env add DATABASE_URL
vercel env add NEXTAUTH_SECRET
# ... atď.

# 5. Deploy production
vercel --prod
```

---

## 📞 Support

Pre otázky ohľadom deploymentu kontaktujte:
- Email: info@cryps.sk
- GitHub Issues: [repo-link]

---

## Licencia

© 2025 Cryps. Všetky práva vyhradené.
