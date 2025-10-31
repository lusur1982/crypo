"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Loader2, Package } from "lucide-react"
import Link from "next/link"
import { formatPrice, formatDate } from "@/lib/utils"

interface OrderItem {
  id: string
  quantity: number
  price: number
  product: {
    name: string
    hashrate: string
  }
}

interface Order {
  id: string
  status: string
  paymentStatus: string
  paymentMethod: string
  total: number
  customerName: string
  customerEmail: string
  customerPhone: string
  shippingAddress: string
  shippingCity: string
  shippingZip: string
  shippingCountry: string
  createdAt: string
  items: OrderItem[]
  user?: {
    name: string
    email: string
  }
}

export default function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [orderId, setOrderId] = useState<string>("")
  const [order, setOrder] = useState<Order | null>(null)
  const [status, setStatus] = useState("")
  const [paymentStatus, setPaymentStatus] = useState("")

  useEffect(() => {
    params.then(({ id }) => {
      setOrderId(id)
      fetchOrder(id)
    })
  }, [])

  const fetchOrder = async (id: string) => {
    try {
      const response = await fetch(`/api/admin/orders/${id}`)
      if (response.ok) {
        const data = await response.json()
        setOrder(data)
        setStatus(data.status)
        setPaymentStatus(data.paymentStatus)
      }
    } catch (error) {
      console.error("Error fetching order:", error)
      alert("Chyba pri načítaní objednávky")
    } finally {
      setLoading(false)
    }
  }

  const handleUpdate = async () => {
    setSaving(true)
    try {
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, paymentStatus }),
      })

      if (response.ok) {
        alert("Objednávka bola aktualizovaná")
        router.refresh()
      } else {
        alert("Chyba pri aktualizácii objednávky")
      }
    } catch (error) {
      console.error("Error updating order:", error)
      alert("Chyba pri aktualizácii objednávky")
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex h-[calc(100vh-200px)] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!order) {
    return (
      <div className="p-8">
        <div className="text-center">
          <Package className="mx-auto h-16 w-16 text-muted-foreground" />
          <h1 className="mt-4 text-3xl font-bold">Objednávka nenájdená</h1>
          <Link href="/admin/orders" className="mt-4 inline-block">
            <Button>Späť na objednávky</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <Link href="/admin/orders">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Späť na objednávky
          </Button>
        </Link>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold">Detail objednávky</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              ID: {order.id}
            </p>
            <p className="text-sm text-muted-foreground">
              Vytvorené: {formatDate(order.createdAt)}
            </p>
          </div>
          <div className="flex gap-2">
            <Badge
              variant={
                order.status === "delivered" ? "default" : "outline"
              }
            >
              {order.status}
            </Badge>
            <Badge
              variant={
                order.paymentStatus === "paid" ? "default" : "outline"
              }
            >
              {order.paymentStatus}
            </Badge>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Order Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer Info */}
          <Card>
            <CardHeader>
              <CardTitle>Informácie o zákazníkovi</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Meno
                  </p>
                  <p className="mt-1 font-medium">
                    {order.customerName || order.user?.name || "-"}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Email
                  </p>
                  <p className="mt-1 font-medium">
                    {order.customerEmail || order.user?.email || "-"}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Telefón
                  </p>
                  <p className="mt-1 font-medium">
                    {order.customerPhone || "-"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Shipping Address */}
          <Card>
            <CardHeader>
              <CardTitle>Doručovacia adresa</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-medium">{order.shippingAddress}</p>
              <p className="mt-1">
                {order.shippingZip} {order.shippingCity}
              </p>
              <p>{order.shippingCountry}</p>
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card>
            <CardHeader>
              <CardTitle>Položky objednávky</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between border-b pb-4 last:border-0"
                  >
                    <div>
                      <p className="font-medium">{item.product.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.product.hashrate}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Množstvo: {item.quantity}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{formatPrice(item.price)}</p>
                      <p className="text-sm text-muted-foreground">
                        Spolu: {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Status Management */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Správa statusu</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Status objednávky
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Status platby
                </label>
                <select
                  value={paymentStatus}
                  onChange={(e) => setPaymentStatus(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <option value="unpaid">Unpaid</option>
                  <option value="paid">Paid</option>
                  <option value="refunded">Refunded</option>
                </select>
              </div>

              <Button
                onClick={handleUpdate}
                className="w-full"
                disabled={saving}
              >
                {saving ? "Ukladám..." : "Uložiť zmeny"}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Súhrn objednávky</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Platobná metóda</span>
                <span className="font-medium">{order.paymentMethod}</span>
              </div>
              <div className="border-t pt-2">
                <div className="flex justify-between">
                  <span className="font-semibold">Celkom</span>
                  <span className="text-xl font-bold">
                    {formatPrice(order.total)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
