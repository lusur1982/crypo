import { Metadata } from "next"
import { notFound } from "next/navigation"
import { MainLayout } from "@/components/layout/main-layout"
import prisma from "@/lib/prisma"
import { formatPrice } from "@/lib/utils"
import { AddToCartButton } from "@/components/products/add-to-cart-button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Zap, Cpu, Fan, Award } from "lucide-react"

async function getProduct(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
  })
  
  if (!product) {
    notFound()
  }
  
  return product
}

export async function generateMetadata({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}): Promise<Metadata> {
  const { slug } = await params
  const product = await getProduct(slug)
  
  return {
    title: `${product.name} | Cryps`,
    description: product.description,
  }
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
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Image Gallery */}
          <div>
            <Card>
              <CardContent className="p-6">
                <div className="aspect-square overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                  <div className="flex h-full items-center justify-center text-muted-foreground">
                    <div className="text-center">
                      <Cpu className="mx-auto h-24 w-24 mb-4" />
                      <p className="text-sm">Obrázok produktu</p>
                    </div>
                  </div>
                </div>
                {images.length > 1 && (
                  <div className="mt-4 grid grid-cols-4 gap-2">
                    {images.slice(0, 4).map((image: string, i: number) => (
                      <div
                        key={i}
                        className="aspect-square overflow-hidden rounded-md bg-slate-100 dark:bg-slate-800"
                      >
                        <div className="flex h-full items-center justify-center text-muted-foreground text-xs">
                          {i + 1}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Badge variant="outline">{product.category}</Badge>
              <Badge variant="outline">{product.type}</Badge>
              {product.featured && (
                <Badge className="bg-yellow-500 text-white">
                  <Award className="mr-1 h-3 w-3" />
                  Featured
                </Badge>
              )}
            </div>

            <h1 className="text-3xl font-bold tracking-tight lg:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4">
              <p className="text-4xl font-bold">{formatPrice(product.price)}</p>
              {product.stock > 0 ? (
                <p className="mt-2 text-sm text-green-600 dark:text-green-400">
                  Skladom: {product.stock} ks
                </p>
              ) : (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                  Vypredané
                </p>
              )}
            </div>

            <div className="mt-6">
              <h2 className="text-lg font-semibold">Popis</h2>
              <p className="mt-2 text-muted-foreground">
                {product.description}
              </p>
            </div>

            {/* Technical Specs */}
            <Card className="mt-6">
              <CardContent className="p-6">
                <h3 className="mb-4 text-lg font-semibold">Technické parametre</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">Hashrate</span>
                    </div>
                    <span className="text-sm font-bold">{product.hashrate}</span>
                  </div>
                  
                  {product.power && (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Cpu className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium">Spotreba</span>
                      </div>
                      <span className="text-sm font-bold">{product.power}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Fan className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">Chladenie</span>
                    </div>
                    <span className="text-sm font-bold">{product.cooling}</span>
                  </div>
                  
                  {product.algorithm && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Algoritmus</span>
                      <span className="text-sm font-bold">{product.algorithm}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Add to Cart */}
            <div className="mt-8">
              <AddToCartButton product={product} />
            </div>

            {/* Additional Info */}
            <Card className="mt-6">
              <CardContent className="p-6">
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <Award className="mt-0.5 h-4 w-4 text-primary" />
                    <div>
                      <p className="font-medium">Oficiálna záruka</p>
                      <p className="text-muted-foreground">2 roky záruka výrobcu</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Zap className="mt-0.5 h-4 w-4 text-primary" />
                    <div>
                      <p className="font-medium">Expresné dodanie</p>
                      <p className="text-muted-foreground">Doprava do 2-3 pracovných dní</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
