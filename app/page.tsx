import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Zap, Shield, Headphones, TrendingUp, Award, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MainLayout } from "@/components/layout/main-layout"
import prisma from "@/lib/prisma"
import { formatPrice } from "@/lib/utils"
import { generateOrganizationSchema, generateLocalBusinessSchema } from "@/lib/seo"

export const metadata = {
  title: "Cryps - Profesionálny predaj crypto minerov | ASIC a GPU mineri",
  description: "Najlepší výber ASIC a GPU minerov pre Bitcoin, Ethereum a ďalšie kryptomeny. 24 mesiacov záruka, doprava zadarmo nad 500€, technická podpora 24/7.",
  openGraph: {
    title: "Cryps - Profesionálny predaj crypto minerov",
    description: "Najlepší výber ASIC a GPU minerov s 24 mesiacmi záruky",
    type: "website",
  },
}

async function getFeaturedProducts() {
  return await prisma.product.findMany({
    where: { featured: true },
    take: 3,
    orderBy: { createdAt: "desc" },
  })
}

async function getNewProducts() {
  return await prisma.product.findMany({
    take: 4,
    orderBy: { createdAt: "desc" },
  })
}

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts()
  const newProducts = await getNewProducts()

  const organizationSchema = generateOrganizationSchema()
  const localBusinessSchema = generateLocalBusinessSchema()

  return (
    <MainLayout>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50 dark:from-slate-950 dark:via-blue-950/20 dark:to-slate-900">
        {/* Background decorative elements */}
        <div className="absolute inset-0 bg-grid-slate-200/50 dark:bg-grid-slate-800/50 [mask-image:linear-gradient(to_bottom,white,transparent)]" />
        <div className="absolute right-0 top-0 -translate-y-12 translate-x-12 transform">
          <div className="h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 transform">
          <div className="h-96 w-96 rounded-full bg-blue-500/5 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="text-center">
            <div className="mb-8 flex justify-center">
              <Badge className="px-4 py-2 text-sm" variant="secondary">
                <Sparkles className="mr-2 h-4 w-4" />
                Najnovšie minerské technológie 2025
              </Badge>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Profesionálne riešenia
              <br />
              <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                pre ťažbu kryptomien
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
              Najlepší výber ASIC a GPU minerov od popredných výrobcov. Vysoký výkon, nízka spotreba, dlhá životnosť.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <Link href="/shop">
                <Button size="lg" className="w-full sm:w-auto">
                  Prejsť do obchodu
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/profitability">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <TrendingUp className="mr-2 h-5 w-5" />
                  Ziskovosť minerov
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4">
              <div>
                <p className="text-3xl font-bold text-primary">500+</p>
                <p className="mt-1 text-sm text-muted-foreground">Spokojných zákazníkov</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">50+</p>
                <p className="mt-1 text-sm text-muted-foreground">Modelov minerov</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">24/7</p>
                <p className="mt-1 text-sm text-muted-foreground">Technická podpora</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">2 roky</p>
                <p className="mt-1 text-sm text-muted-foreground">Záruka</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-4" variant="secondary">
              <Award className="mr-2 h-3 w-3" />
              Top predaje
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Najlepšie predávané</h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Naše najpopulárnejšie a najvýkonnejšie riešenia
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => {
              const images = JSON.parse(product.images)
              const imageUrl = images[0] || product.imageUrl
              return (
                <Card 
                  key={product.id} 
                  className="group overflow-hidden transition-all hover:shadow-lg"
                >
                  <CardHeader className="p-0">
                    <div className="aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <img
                        src={imageUrl}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="mb-2 flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {product.category}
                      </Badge>
                      {product.inStock && (
                        <Badge className="bg-green-500 text-xs hover:bg-green-600">
                          Skladom
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="line-clamp-1">{product.name}</CardTitle>
                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                      {product.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
                      <div className="text-right">
                        <div className="text-sm font-medium text-primary">
                          {product.hashrate}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {product.power}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 pt-0">
                    <Link href={`/products/${product.slug}`} className="w-full">
                      <Button className="w-full group-hover:bg-primary/90">
                        Zobraziť detail
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              )
            })}
          </div>

          <div className="mt-12 text-center">
            <Link href="/shop">
              <Button variant="outline" size="lg">
                Zobraziť všetky produkty
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* New Products */}
      <section className="bg-slate-50 py-16 dark:bg-slate-900/50 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-4" variant="secondary">
              <Sparkles className="mr-2 h-3 w-3" />
              Novinky
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Nové produkty</h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Najnovšie modely s najvyššou efektívnosťou
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newProducts.map((product) => {
              const images = JSON.parse(product.images)
              const imageUrl = images[0] || product.imageUrl
              return (
                <Card 
                  key={product.id}
                  className="group overflow-hidden transition-all hover:shadow-lg"
                >
                  <CardHeader className="p-0">
                    <div className="aspect-square overflow-hidden bg-white dark:bg-slate-800">
                      <img
                        src={imageUrl}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="mb-2">
                      <Badge variant="outline" className="text-xs">
                        {product.category}
                      </Badge>
                    </div>
                    <h3 className="line-clamp-1 font-semibold">{product.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{product.hashrate}</p>
                    <p className="mt-2 text-xl font-bold">{formatPrice(product.price)}</p>
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <Link href={`/products/${product.slug}`} className="w-full">
                      <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                        Detail
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Prečo si vybrať Cryps?</h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Váš spoľahlivý partner v svete crypto ťažby
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="group rounded-lg border bg-card p-8 text-center transition-all hover:border-primary hover:shadow-lg">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/5 transition-all group-hover:scale-110">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-semibold">Vysoký výkon</h3>
              <p className="mt-3 text-muted-foreground">
                Najvýkonnejšie zariadenia od popredných výrobcov s garantovaným hashrate
              </p>
            </div>

            <div className="group rounded-lg border bg-card p-8 text-center transition-all hover:border-primary hover:shadow-lg">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/5 transition-all group-hover:scale-110">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-semibold">Záruka a kvalita</h3>
              <p className="mt-3 text-muted-foreground">
                Všetky produkty s oficiálnou zárukou a možnosťou rozšírenej ochrany
              </p>
            </div>

            <div className="group rounded-lg border bg-card p-8 text-center transition-all hover:border-primary hover:shadow-lg">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/5 transition-all group-hover:scale-110">
                <Headphones className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-semibold">Technická podpora</h3>
              <p className="mt-3 text-muted-foreground">
                Profesionálna technická podpora a poradenstvo pre optimálne nastavenie
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-16 rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-blue-500/10 p-8 text-center sm:p-12">
            <h3 className="text-2xl font-bold sm:text-3xl">
              Pripravení začať s crypto ťažbou?
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Naši odborníci vám pomôžu vybrať správne zariadenie a nastaviť ho pre maximálnu efektivitu.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/shop">
                <Button size="lg" className="w-full sm:w-auto">
                  Začať nakupovať
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Kontaktujte nás
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
