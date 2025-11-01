import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/product/product-card"
import prisma from "@/lib/prisma"
import { CheckCircle, TrendingUp, Shield, HeadphonesIcon } from "lucide-react"

async function getFeaturedProducts() {
  const products = await prisma.product.findMany({
    where: {
      featured: true,
      active: true,
    },
    take: 4,
    include: {
      category: true,
    },
  })

  return products.map(product => ({
    ...product,
    images: JSON.parse(product.images),
  }))
}

async function getTopSellingProducts() {
  const products = await prisma.product.findMany({
    where: {
      topSelling: true,
      active: true,
    },
    take: 4,
    include: {
      category: true,
    },
  })

  return products.map(product => ({
    ...product,
    images: JSON.parse(product.images),
  }))
}

async function getNewProducts() {
  const products = await prisma.product.findMany({
    where: {
      isNew: true,
      active: true,
    },
    take: 4,
    include: {
      category: true,
    },
  })

  return products.map(product => ({
    ...product,
    images: JSON.parse(product.images),
  }))
}

export default async function HomePage() {
  const [featuredProducts, topSellingProducts, newProducts] = await Promise.all([
    getFeaturedProducts(),
    getTopSellingProducts(),
    getNewProducts(),
  ])

  return (
    <div className="flex flex-col gap-20 py-8">
      {/* Hero Section */}
      <section className="container">
        <div className="flex flex-col items-center text-center space-y-6 py-20">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-4xl">
            Premium Cryptocurrency Mining Hardware
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Industry-leading ASIC and GPU miners with exceptional hashrates and efficiency. 
            Start mining Bitcoin, Ethereum, and more cryptocurrencies today.
          </p>
          <div className="flex gap-4">
            <Link href="/shop">
              <Button size="lg" className="text-lg px-8">
                Shop Miners
              </Button>
            </Link>
            <Link href="/miners-profitability">
              <Button size="lg" variant="outline" className="text-lg px-8">
                Calculate Profitability
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Top Selling Products */}
      {topSellingProducts.length > 0 && (
        <section className="container">
          <div className="flex flex-col space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">Top Selling Miners</h2>
                <p className="text-muted-foreground mt-2">
                  Most popular crypto miners trusted by miners worldwide
                </p>
              </div>
              <Link href="/shop">
                <Button variant="outline">View All</Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {topSellingProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* New Products */}
      {newProducts.length > 0 && (
        <section className="container">
          <div className="flex flex-col space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">New Arrivals</h2>
                <p className="text-muted-foreground mt-2">
                  Latest mining hardware with cutting-edge technology
                </p>
              </div>
              <Link href="/shop?filter=new">
                <Button variant="outline">View All New</Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {newProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us Section */}
      <section className="container">
        <div className="flex flex-col space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight">Why Choose Crypo</h2>
            <p className="text-muted-foreground mt-2">
              Your trusted partner in cryptocurrency mining
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex flex-col items-center text-center space-y-3 p-6 rounded-lg border bg-card">
              <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900">
                <CheckCircle className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold">Authentic Hardware</h3>
              <p className="text-sm text-muted-foreground">
                100% genuine miners from authorized manufacturers with full warranty
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3 p-6 rounded-lg border bg-card">
              <div className="p-3 rounded-full bg-green-100 dark:bg-green-900">
                <TrendingUp className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold">Best Profitability</h3>
              <p className="text-sm text-muted-foreground">
                High-performance miners with industry-leading efficiency ratios
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3 p-6 rounded-lg border bg-card">
              <div className="p-3 rounded-full bg-purple-100 dark:bg-purple-900">
                <Shield className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold">Secure Payments</h3>
              <p className="text-sm text-muted-foreground">
                Safe and secure transactions via PayPal and Revolut
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3 p-6 rounded-lg border bg-card">
              <div className="p-3 rounded-full bg-orange-100 dark:bg-orange-900">
                <HeadphonesIcon className="h-8 w-8 text-orange-600 dark:text-orange-400" />
              </div>
              <h3 className="text-xl font-semibold">24/7 Support</h3>
              <p className="text-sm text-muted-foreground">
                Expert support team ready to assist with any questions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container">
        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Mining?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Browse our selection of premium mining hardware and start earning cryptocurrency today
          </p>
          <Link href="/shop">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Browse All Miners
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
