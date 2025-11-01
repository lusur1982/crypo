"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

const categories = [
  { label: "ASIC Miners", value: "asic-miners" },
  { label: "GPU Miners", value: "gpu-miners" },
]

const coolingTypes = [
  { label: "Air", value: "Air" },
  { label: "Hydro", value: "Hydro" },
  { label: "Immersion", value: "Immersion" },
]

const minerTypes = [
  { label: "ASIC", value: "ASIC" },
  { label: "GPU", value: "GPU" },
]

export function FilterSidebar() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const search = searchParams.get("search") || ""
  const selectedCategories = searchParams.get("categories")?.split(",").filter(Boolean) || []
  const selectedCooling = searchParams.get("cooling")?.split(",").filter(Boolean) || []
  const selectedTypes = searchParams.get("types")?.split(",").filter(Boolean) || []
  const minPrice = searchParams.get("minPrice") || ""
  const maxPrice = searchParams.get("maxPrice") || ""

  const updateFilters = (key: string, value: string | string[]) => {
    const params = new URLSearchParams(searchParams.toString())
    
    if (Array.isArray(value)) {
      if (value.length > 0) {
        params.set(key, value.join(","))
      } else {
        params.delete(key)
      }
    } else {
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
    }
    
    router.push(`/shop?${params.toString()}`)
  }

  const toggleFilter = (key: string, value: string) => {
    const current = searchParams.get(key)?.split(",").filter(Boolean) || []
    const updated = current.includes(value)
      ? current.filter(v => v !== value)
      : [...current, value]
    updateFilters(key, updated)
  }

  const clearAllFilters = () => {
    router.push("/shop")
  }

  const hasActiveFilters = search || selectedCategories.length > 0 || 
    selectedCooling.length > 0 || selectedTypes.length > 0 || minPrice || maxPrice

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Filters</CardTitle>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                Clear All
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Search */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Search</label>
            <Input
              type="text"
              placeholder="Search miners..."
              value={search}
              onChange={(e) => updateFilters("search", e.target.value)}
            />
          </div>

          {/* Category */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Category</label>
            <div className="space-y-2">
              {categories.map((category) => (
                <div key={category.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={category.value}
                    checked={selectedCategories.includes(category.value)}
                    onCheckedChange={() => toggleFilter("categories", category.value)}
                  />
                  <label
                    htmlFor={category.value}
                    className="text-sm cursor-pointer"
                  >
                    {category.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Cooling */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Cooling Type</label>
            <div className="space-y-2">
              {coolingTypes.map((type) => (
                <div key={type.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={type.value}
                    checked={selectedCooling.includes(type.value)}
                    onCheckedChange={() => toggleFilter("cooling", type.value)}
                  />
                  <label
                    htmlFor={type.value}
                    className="text-sm cursor-pointer"
                  >
                    {type.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Miner Type */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Miner Type</label>
            <div className="space-y-2">
              {minerTypes.map((type) => (
                <div key={type.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`type-${type.value}`}
                    checked={selectedTypes.includes(type.value)}
                    onCheckedChange={() => toggleFilter("types", type.value)}
                  />
                  <label
                    htmlFor={`type-${type.value}`}
                    className="text-sm cursor-pointer"
                  >
                    {type.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Price Range</label>
            <div className="flex items-center space-x-2">
              <Input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => updateFilters("minPrice", e.target.value)}
              />
              <span className="text-muted-foreground">-</span>
              <Input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => updateFilters("maxPrice", e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Active Filters */}
      {hasActiveFilters && (
        <Card>
          <CardHeader>
            <CardTitle>Active Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {search && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => updateFilters("search", "")}
                >
                  Search: {search}
                  <X className="ml-2 h-3 w-3" />
                </Button>
              )}
              {selectedCategories.map((cat) => (
                <Button
                  key={cat}
                  variant="secondary"
                  size="sm"
                  onClick={() => toggleFilter("categories", cat)}
                >
                  {categories.find(c => c.value === cat)?.label}
                  <X className="ml-2 h-3 w-3" />
                </Button>
              ))}
              {selectedCooling.map((cool) => (
                <Button
                  key={cool}
                  variant="secondary"
                  size="sm"
                  onClick={() => toggleFilter("cooling", cool)}
                >
                  {cool}
                  <X className="ml-2 h-3 w-3" />
                </Button>
              ))}
              {selectedTypes.map((type) => (
                <Button
                  key={type}
                  variant="secondary"
                  size="sm"
                  onClick={() => toggleFilter("types", type)}
                >
                  {type}
                  <X className="ml-2 h-3 w-3" />
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
