import { Suspense } from "react"
import { ProductGrid } from "./product-grid"
import { FilterSidebar } from "./filter-sidebar"

export const metadata = {
  title: "Shop Crypto Miners | Crypo",
  description: "Browse our selection of cryptocurrency mining hardware including ASIC and GPU miners for Bitcoin, Ethereum, and more.",
}

export default function ShopPage() {
  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight">Shop Miners</h1>
        <p className="text-muted-foreground mt-2">
          Browse our selection of premium cryptocurrency mining hardware
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <Suspense fallback={<div>Loading filters...</div>}>
            <FilterSidebar />
          </Suspense>
        </aside>
        
        <main className="lg:col-span-3">
          <Suspense fallback={<div>Loading products...</div>}>
            <ProductGrid />
          </Suspense>
        </main>
      </div>
    </div>
  )
}
