import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatPrice } from "@/lib/utils"

interface ProductCardProps {
  id: string
  name: string
  slug: string
  description: string
  price: number
  compareAtPrice?: number
  images: string[]
  hashrate?: string
  power?: string
  featured?: boolean
  topSelling?: boolean
  isNew?: boolean
}

export function ProductCard({
  name,
  slug,
  price,
  compareAtPrice,
  images,
  hashrate,
  power,
  isNew,
}: ProductCardProps) {
  const imageUrl = images[0] || "/placeholder-product.jpg"

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/shop/${slug}`}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover hover:scale-105 transition-transform duration-300"
          />
          {isNew && (
            <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded">
              NEW
            </span>
          )}
          {compareAtPrice && (
            <span className="absolute top-2 right-2 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded">
              SALE
            </span>
          )}
        </div>
      </Link>
      <CardContent className="p-4">
        <Link href={`/shop/${slug}`}>
          <h3 className="font-semibold text-lg mb-2 hover:text-blue-600 transition-colors">
            {name}
          </h3>
        </Link>
        <div className="space-y-1 text-sm text-muted-foreground">
          {hashrate && <p>Hashrate: {hashrate}</p>}
          {power && <p>Power: {power}</p>}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <div>
          <p className="text-xl font-bold">{formatPrice(price)}</p>
          {compareAtPrice && (
            <p className="text-sm text-muted-foreground line-through">
              {formatPrice(compareAtPrice)}
            </p>
          )}
        </div>
        <Link href={`/shop/${slug}`}>
          <Button size="sm">View Details</Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
