"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Search, SlidersHorizontal, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { MainLayout } from "@/components/layout/main-layout"
import { formatPrice } from "@/lib/utils"

interface Product {
  id: string
  name: string
  slug: string
  price: number
  description: string
  cooling: string
  type: string
  category: string
  images: string
  hashrate: string
  stock: number
}

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedCooling, setSelectedCooling] = useState<string[]>([])
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState({ min: "", max: "" })

  const categories = ["Bitcoin", "Ethereum", "Litecoin", "Zcash", "Kadena"]
  const coolingOptions = ["Air", "Water"]
  const typeOptions = ["ASIC", "GPU"]

  useEffect(() => {
    fetchProducts()
  }, [search, selectedCategories, selectedCooling, selectedTypes, priceRange])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (search) params.append("search", search)
      if (selectedCategories.length > 0) params.append("category", selectedCategories[0])
      if (selectedCooling.length > 0) params.append("cooling", selectedCooling[0])
      if (selectedTypes.length > 0) params.append("type", selectedTypes[0])
      if (priceRange.min) params.append("minPrice", priceRange.min)
      if (priceRange.max) params.append("maxPrice", priceRange.max)

      const response = await fetch(`/api/products?${params.toString()}`)
      const data = await response.json()
      setProducts(data)
    } catch (error) {
      console.error("Error fetching products:", error)
    } finally {
      setLoading(false)
    }
  }

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    )
  }

  const toggleCooling = (cooling: string) => {
    setSelectedCooling((prev) =>
      prev.includes(cooling)
        ? prev.filter((c) => c !== cooling)
        : [...prev, cooling]
    )
  }

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type)
        ? prev.filter((t) => t !== type)
        : [...prev, type]
    )
  }

  const clearFilters = () => {
    setSearch("")
    setSelectedCategories([])
    setSelectedCooling([])
    setSelectedTypes([])
    setPriceRange({ min: "", max: "" })
  }

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Obchod</h1>
          <p className="mt-2 text-muted-foreground">
            Preskúmajte našu ponuku crypto minerov
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-4">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold">Filtre</h2>
                  {(selectedCategories.length > 0 ||
                    selectedCooling.length > 0 ||
                    selectedTypes.length > 0 ||
                    priceRange.min ||
                    priceRange.max) && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={clearFilters}
                      className="h-8"
                    >
                      <X className="mr-1 h-4 w-4" />
                      Vymazať
                    </Button>
                  )}
                </div>

                {/* Search */}
                <div className="mb-6">
                  <label className="mb-2 block text-sm font-medium">Hľadať</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Názov produktu..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>

                {/* Category Filter */}
                <div className="mb-6">
                  <label className="mb-2 block text-sm font-medium">Kategória</label>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <label key={category} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(category)}
                          onChange={() => toggleCategory(category)}
                          className="rounded"
                        />
                        <span className="text-sm">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Cooling Filter */}
                <div className="mb-6">
                  <label className="mb-2 block text-sm font-medium">Chladenie</label>
                  <div className="space-y-2">
                    {coolingOptions.map((cooling) => (
                      <label key={cooling} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={selectedCooling.includes(cooling)}
                          onChange={() => toggleCooling(cooling)}
                          className="rounded"
                        />
                        <span className="text-sm">{cooling}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Type Filter */}
                <div className="mb-6">
                  <label className="mb-2 block text-sm font-medium">Typ</label>
                  <div className="space-y-2">
                    {typeOptions.map((type) => (
                      <label key={type} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={selectedTypes.includes(type)}
                          onChange={() => toggleType(type)}
                          className="rounded"
                        />
                        <span className="text-sm">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <label className="mb-2 block text-sm font-medium">Cena (EUR)</label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="Min"
                      value={priceRange.min}
                      onChange={(e) =>
                        setPriceRange((prev) => ({ ...prev, min: e.target.value }))
                      }
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      value={priceRange.max}
                      onChange={(e) =>
                        setPriceRange((prev) => ({ ...prev, max: e.target.value }))
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {loading ? "Načítavam..." : `${products.length} produktov`}
              </p>
            </div>

            {loading ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <CardHeader>
                      <div className="aspect-square rounded-md bg-muted" />
                    </CardHeader>
                    <CardContent>
                      <div className="h-6 w-3/4 rounded bg-muted" />
                      <div className="mt-2 h-4 w-full rounded bg-muted" />
                      <div className="mt-4 h-8 w-1/2 rounded bg-muted" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <SlidersHorizontal className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-lg font-medium">Žiadne produkty</p>
                <p className="text-sm text-muted-foreground">
                  Skúste zmeniť filtre
                </p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                  <Card key={product.id}>
                    <CardHeader>
                      <div className="aspect-square overflow-hidden rounded-md bg-slate-100 dark:bg-slate-800">
                        <div className="flex h-full items-center justify-center text-muted-foreground">
                          Obrázok
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <h3 className="font-semibold line-clamp-1">{product.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {product.hashrate}
                      </p>
                      <div className="mt-2 flex items-center gap-2 text-xs">
                        <span className="rounded-full bg-primary/10 px-2 py-1">
                          {product.type}
                        </span>
                        <span className="rounded-full bg-primary/10 px-2 py-1">
                          {product.cooling}
                        </span>
                      </div>
                      <p className="mt-4 text-2xl font-bold">
                        {formatPrice(product.price)}
                      </p>
                    </CardContent>
                    <CardFooter>
                      <Link href={`/products/${product.slug}`} className="w-full">
                        <Button className="w-full">Zobraziť detail</Button>
                      </Link>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
