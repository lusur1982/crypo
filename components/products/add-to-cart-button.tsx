"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useCartStore } from "@/lib/cart-store"
import { ShoppingCart, Check } from "lucide-react"
import { Product } from "@prisma/client"

interface AddToCartButtonProps {
  product: Product
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const [added, setAdded] = useState(false)
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = () => {
    const images = JSON.parse(product.images)
    
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: images[0] || "",
      hashrate: product.hashrate || "",
    })

    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <Button
      size="lg"
      className="w-full"
      onClick={handleAddToCart}
      disabled={product.stock <= 0 || added}
    >
      {added ? (
        <>
          <Check className="mr-2 h-5 w-5" />
          Pridané do košíka
        </>
      ) : (
        <>
          <ShoppingCart className="mr-2 h-5 w-5" />
          {product.stock > 0 ? "Pridať do košíka" : "Vypredané"}
        </>
      )}
    </Button>
  )
}
