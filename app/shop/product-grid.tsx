import { useSearchParams } from "next/navigation"
import prisma from "@/lib/prisma"
import { ProductCard } from "@/components/product/product-card"

async function getFilteredProducts(searchParams: URLSearchParams) {
  const search = searchParams.get("search") || ""
  const categories = searchParams.get("categories")?.split(",").filter(Boolean) || []
  const cooling = searchParams.get("cooling")?.split(",").filter(Boolean) || []
  const types = searchParams.get("types")?.split(",").filter(Boolean) || []
  const minPrice = parseFloat(searchParams.get("minPrice") || "0")
  const maxPrice = parseFloat(searchParams.get("maxPrice") || "999999")

  const where: any = {
    active: true,
    AND: [
      search ? {
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { description: { contains: search, mode: "insensitive" } },
          { manufacturer: { contains: search, mode: "insensitive" } },
        ],
      } : {},
      categories.length > 0 ? {
        category: {
          slug: { in: categories },
        },
      } : {},
      cooling.length > 0 ? {
        cooling: { in: cooling },
      } : {},
      types.length > 0 ? {
        type: { in: types },
      } : {},
      {
        price: {
          gte: minPrice,
          lte: maxPrice,
        },
      },
    ],
  }

  const products = await prisma.product.findMany({
    where,
    include: {
      category: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  })

  return products.map(product => ({
    ...product,
    images: JSON.parse(product.images),
  }))
}

export async function ProductGrid() {
  const searchParams = new URLSearchParams()
  
  if (typeof window !== "undefined") {
    const params = new URLSearchParams(window.location.search)
    params.forEach((value, key) => {
      searchParams.set(key, value)
    })
  }

  const products = await getFilteredProducts(searchParams)

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h3 className="text-2xl font-bold mb-2">No products found</h3>
        <p className="text-muted-foreground">
          Try adjusting your filters or search query
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Showing {products.length} {products.length === 1 ? "product" : "products"}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </div>
  )
}
