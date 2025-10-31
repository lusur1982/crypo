"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { MainLayout } from "@/components/layout/main-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useCartStore } from "@/lib/cart-store"
import { formatPrice } from "@/lib/utils"
import { CreditCard, Package } from "lucide-react"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getTotal, clearCart } = useCartStore()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    shippingAddress: "",
    shippingCity: "",
    shippingZip: "",
    shippingCountry: "Slovensko",
    paymentMethod: "PayPal",
  })

  const total = getTotal()
  const shippingCost = total > 500 ? 0 : 15
  const finalTotal = total + shippingCost

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          items: items.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
          total: finalTotal,
        }),
      })

      if (response.ok) {
        const order = await response.json()
        clearCart()
        router.push(`/orders/${order.id}/success`)
      } else {
        alert("Chyba pri vytváraní objednávky")
      }
    } catch (error) {
      console.error("Error creating order:", error)
      alert("Chyba pri vytváraní objednávky")
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <MainLayout>
        <div className="mx-auto max-w-7xl px-4 py-16 text-center">
          <h1 className="text-3xl font-bold">Košík je prázdny</h1>
          <p className="mt-2 text-muted-foreground">
            Pridajte produkty do košíka pred checkout
          </p>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold">Checkout</h1>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle>Kontaktné údaje</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label htmlFor="customerName" className="mb-2 block text-sm font-medium">
                    Celé meno
                  </label>
                  <Input
                    id="customerName"
                    required
                    value={formData.customerName}
                    onChange={(e) =>
                      setFormData({ ...formData, customerName: e.target.value })
                    }
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="customerEmail" className="mb-2 block text-sm font-medium">
                      Email
                    </label>
                    <Input
                      id="customerEmail"
                      type="email"
                      required
                      value={formData.customerEmail}
                      onChange={(e) =>
                        setFormData({ ...formData, customerEmail: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label htmlFor="customerPhone" className="mb-2 block text-sm font-medium">
                      Telefón
                    </label>
                    <Input
                      id="customerPhone"
                      type="tel"
                      required
                      value={formData.customerPhone}
                      onChange={(e) =>
                        setFormData({ ...formData, customerPhone: e.target.value })
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Shipping Address */}
            <Card>
              <CardHeader>
                <CardTitle>Doručovacia adresa</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label htmlFor="shippingAddress" className="mb-2 block text-sm font-medium">
                    Ulica a číslo
                  </label>
                  <Input
                    id="shippingAddress"
                    required
                    value={formData.shippingAddress}
                    onChange={(e) =>
                      setFormData({ ...formData, shippingAddress: e.target.value })
                    }
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="shippingCity" className="mb-2 block text-sm font-medium">
                      Mesto
                    </label>
                    <Input
                      id="shippingCity"
                      required
                      value={formData.shippingCity}
                      onChange={(e) =>
                        setFormData({ ...formData, shippingCity: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label htmlFor="shippingZip" className="mb-2 block text-sm font-medium">
                      PSČ
                    </label>
                    <Input
                      id="shippingZip"
                      required
                      value={formData.shippingZip}
                      onChange={(e) =>
                        setFormData({ ...formData, shippingZip: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label htmlFor="shippingCountry" className="mb-2 block text-sm font-medium">
                      Krajina
                    </label>
                    <Input
                      id="shippingCountry"
                      required
                      value={formData.shippingCountry}
                      onChange={(e) =>
                        setFormData({ ...formData, shippingCountry: e.target.value })
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle>Spôsob platby</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 rounded-lg border p-4 cursor-pointer hover:bg-accent">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="PayPal"
                      checked={formData.paymentMethod === "PayPal"}
                      onChange={(e) =>
                        setFormData({ ...formData, paymentMethod: e.target.value })
                      }
                    />
                    <CreditCard className="h-5 w-5" />
                    <span className="font-medium">PayPal</span>
                  </label>
                  <label className="flex items-center gap-3 rounded-lg border p-4 cursor-pointer hover:bg-accent">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Revolut"
                      checked={formData.paymentMethod === "Revolut"}
                      onChange={(e) =>
                        setFormData({ ...formData, paymentMethod: e.target.value })
                      }
                    />
                    <CreditCard className="h-5 w-5" />
                    <span className="font-medium">Revolut</span>
                  </label>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Súhrn objednávky</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Products */}
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.productId} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {item.name} x {item.quantity}
                      </span>
                      <span className="font-medium">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Medzisúčet</span>
                    <span className="font-medium">{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Doprava</span>
                    <span className="font-medium">
                      {shippingCost === 0 ? "Zadarmo" : formatPrice(shippingCost)}
                    </span>
                  </div>
                  {total < 500 && (
                    <p className="text-xs text-muted-foreground">
                      Doprava zadarmo pri objednávke nad 500 EUR
                    </p>
                  )}
                  <div className="border-t pt-2">
                    <div className="flex justify-between">
                      <span className="text-lg font-semibold">Celkom</span>
                      <span className="text-2xl font-bold">{formatPrice(finalTotal)}</span>
                    </div>
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={loading}>
                  {loading ? (
                    "Vytváram objednávku..."
                  ) : (
                    <>
                      <Package className="mr-2 h-5 w-5" />
                      Dokončiť objednávku
                    </>
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Kliknutím na tlačidlo súhlasíte s našimi obchodnými podmienkami
                </p>
              </CardContent>
            </Card>
          </div>
        </form>
      </div>
    </MainLayout>
  )
}
