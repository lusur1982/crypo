import { notFound } from "next/navigation"
import { Metadata } from "next"
import Image from "next/image"
import prisma from "@/lib/prisma"
import { formatPrice } from "@/lib/utils"
import { AddToCartButton } from "./add-to-cart-button"
import { ProductCard } from "@/components/product/product-card"

interface ProductPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
  })

  if (!product) {
    return {
      title: "Product Not Found",
    }
  }

  return {
    title: product.metaTitle || `${product.name} | Crypo`,
    description: product.metaDescription || product.description.substring(0, 160),
  }
}

async function getProduct(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  })

  if (!product) return null

  return {
    ...product,
    images: JSON.parse(product.images),
  }
}

async function getRelatedProducts(categoryId: string, currentProductId: string) {
  const products = await prisma.product.findMany({
    where: {
      categoryId,
      id: { not: currentProductId },
      active: true,
    },
    take: 4,
    include: { category: true },
  })

  return products.map(product => ({
    ...product,
    images: JSON.parse(product.images),
  }))
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProduct(params.slug)

  if (!product) {
    notFound()
  }

  const relatedProducts = await getRelatedProducts(product.categoryId, product.id)

  return (
    <div className="container py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Left Column: Images */}
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-lg border bg-muted">
            <Image
              src={product.images[0] || "/placeholder.jpg"}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
            {product.isNew && (
              <span className="absolute top-4 left-4 bg-blue-600 text-white text-sm font-semibold px-3 py-1 rounded">
                NEW
              </span>
            )}
            {product.compareAtPrice && (
              <span className="absolute top-4 right-4 bg-red-600 text-white text-sm font-semibold px-3 py-1 rounded">
                SALE
              </span>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {product.images.slice(1).map((image: string, index: number) => (
                <div
                  key={index}
                  className="relative aspect-square overflow-hidden rounded-lg border bg-muted cursor-pointer hover:opacity-75 transition"
                >
                  <Image
                    src={image}
                    alt={`${product.name} ${index + 2}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">
              {product.name}
            </h1>
            <p className="text-sm text-muted-foreground">
              Category: {product.category.name}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-4xl font-bold">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-2xl text-muted-foreground line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          {product.stock > 0 ? (
            <div className="flex items-center gap-2 text-green-600">
              <span className="font-semibold">In Stock</span>
              <span className="text-sm text-muted-foreground">
                ({product.stock} units available)
              </span>
            </div>
          ) : (
            <div className="text-red-600 font-semibold">Out of Stock</div>
          )}

          <div className="prose prose-sm max-w-none">
            <p className="text-muted-foreground">{product.description}</p>
          </div>

          {/* Specifications */}
          <div className="border rounded-lg p-6 space-y-4">
            <h3 className="text-lg font-semibold">Technical Specifications</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              {product.hashrate && (
                <div>
                  <span className="text-muted-foreground">Hashrate:</span>
                  <span className="ml-2 font-semibold">{product.hashrate}</span>
                </div>
              )}
              {product.power && (
                <div>
                  <span className="text-muted-foreground">Power:</span>
                  <span className="ml-2 font-semibold">{product.power}</span>
                </div>
              )}
              {product.algorithm && (
                <div>
                  <span className="text-muted-foreground">Algorithm:</span>
                  <span className="ml-2 font-semibold">{product.algorithm}</span>
                </div>
              )}
              {product.cooling && (
                <div>
                  <span className="text-muted-foreground">Cooling:</span>
                  <span className="ml-2 font-semibold">{product.cooling}</span>
                </div>
              )}
              {product.type && (
                <div>
                  <span className="text-muted-foreground">Type:</span>
                  <span className="ml-2 font-semibold">{product.type}</span>
                </div>
              )}
              {product.manufacturer && (
                <div>
                  <span className="text-muted-foreground">Manufacturer:</span>
                  <span className="ml-2 font-semibold">{product.manufacturer}</span>
                </div>
              )}
              {product.profitability && (
                <div>
                  <span className="text-muted-foreground">Daily Profit:</span>
                  <span className="ml-2 font-semibold text-green-600">
                    ${product.profitability.toFixed(2)}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Add to Cart */}
          {product.stock > 0 && (
            <AddToCartButton productId={product.id} productName={product.name} />
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Related Products</h2>
            <p className="text-muted-foreground mt-2">
              You might also be interested in these miners
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} {...relatedProduct} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
