"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { MainLayout } from "@/components/layout/main-layout"
import { formatPrice, formatDate } from "@/lib/utils"
import { Loader2, User, ShoppingBag, Package, ChevronDown, ChevronUp } from "lucide-react"

interface OrderItem {
  id: string
  quantity: number
  price: number
  product: {
    id: string
    name: string
    slug: string
    imageUrl: string
  }
}

interface Order {
  id: string
  total: number
  status: string
  paymentStatus: string
  paymentMethod: string
  createdAt: string
  customerName: string
  customerEmail: string
  customerPhone: string
  shippingAddress: string
  shippingCity: string
  shippingZip: string
  shippingCountry: string
  items: OrderItem[]
}

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [orders, setOrders] = useState<Order[]>([])
  const [expandedOrders, setExpandedOrders] = useState<Set<string>>(new Set())
  const [activeTab, setActiveTab] = useState<"profile" | "orders">("profile")
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    country: "Slovensko",
  })

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/signin")
    } else if (status === "authenticated") {
      fetchUserData()
      fetchOrders()
    }
  }, [status])

  const fetchUserData = async () => {
    try {
      const response = await fetch("/api/user/profile")
      if (response.ok) {
        const data = await response.json()
        setFormData({
          name: data.name || "",
          phone: data.phone || "",
          address: data.address || "",
          city: data.city || "",
          zipCode: data.zipCode || "",
          country: data.country || "Slovensko",
        })
      }
    } catch (error) {
      console.error("Error fetching user data:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchOrders = async () => {
    try {
      const response = await fetch("/api/orders")
      if (response.ok) {
        const data = await response.json()
        setOrders(data)
      }
    } catch (error) {
      console.error("Error fetching orders:", error)
    }
  }

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      const response = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        alert("Profil bol aktualizovaný")
      } else {
        alert("Chyba pri aktualizácii profilu")
      }
    } catch (error) {
      console.error("Error updating profile:", error)
      alert("Chyba pri aktualizácii profilu")
    } finally {
      setSaving(false)
    }
  }

  const toggleOrderExpand = (orderId: string) => {
    setExpandedOrders((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(orderId)) {
        newSet.delete(orderId)
      } else {
        newSet.add(orderId)
      }
      return newSet
    })
  }

  const getStatusLabel = (status: string) => {
    const statusMap: Record<string, string> = {
      pending: "Čaká sa",
      processing: "Spracováva sa",
      shipped: "Odoslané",
      delivered: "Doručené",
      cancelled: "Zrušené",
    }
    return statusMap[status] || status
  }

  const getPaymentStatusLabel = (status: string) => {
    const statusMap: Record<string, string> = {
      unpaid: "Nezaplatené",
      paid: "Zaplatené",
      refunded: "Vrátené",
    }
    return statusMap[status] || status
  }

  const getPaymentMethodLabel = (method: string) => {
    const methodMap: Record<string, string> = {
      paypal: "PayPal",
      revolut: "Revolut",
      cash: "Dobierka",
      card: "Karta",
    }
    return methodMap[method] || method
  }

  if (status === "loading" || loading) {
    return (
      <MainLayout>
        <div className="flex h-[calc(100vh-200px)] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Môj účet</h1>
          <p className="mt-2 text-muted-foreground">
            Spravujte svoj profil a objednávky
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-6 flex gap-2 border-b">
          <button
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === "profile"
                ? "border-b-2 border-primary text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("profile")}
          >
            <User className="mr-2 inline-block h-4 w-4" />
            Profil
          </button>
          <button
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === "orders"
                ? "border-b-2 border-primary text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("orders")}
          >
            <ShoppingBag className="mr-2 inline-block h-4 w-4" />
            Moje objednávky
          </button>
        </div>

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Kontaktné údaje</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUpdateProfile} className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Celé meno
                    </label>
                    <Input
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Vaše meno"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Telefón
                    </label>
                    <Input
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+421 900 000 000"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Ulica a číslo
                    </label>
                    <Input
                      value={formData.address}
                      onChange={(e) =>
                        setFormData({ ...formData, address: e.target.value })
                      }
                      placeholder="Hlavná 1"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        Mesto
                      </label>
                      <Input
                        value={formData.city}
                        onChange={(e) =>
                          setFormData({ ...formData, city: e.target.value })
                        }
                        placeholder="Bratislava"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        PSČ
                      </label>
                      <Input
                        value={formData.zipCode}
                        onChange={(e) =>
                          setFormData({ ...formData, zipCode: e.target.value })
                        }
                        placeholder="81101"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        Krajina
                      </label>
                      <Input
                        value={formData.country}
                        onChange={(e) =>
                          setFormData({ ...formData, country: e.target.value })
                        }
                        placeholder="Slovensko"
                      />
                    </div>
                  </div>

                  <Button type="submit" disabled={saving}>
                    {saving ? "Ukladám..." : "Uložiť zmeny"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Informácie o účte</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Email
                  </p>
                  <p className="mt-1 font-medium">{session?.user?.email}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Role
                  </p>
                  <Badge className="mt-1">{session?.user?.role}</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div>
            {orders.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Package className="h-16 w-16 text-muted-foreground" />
                  <h3 className="mt-4 text-lg font-semibold">
                    Žiadne objednávky
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Zatiaľ ste nevytvorili žiadnu objednávku
                  </p>
                  <Button className="mt-6" onClick={() => router.push("/shop")}>
                    Prejsť do obchodu
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => {
                  const isExpanded = expandedOrders.has(order.id)
                  return (
                    <Card key={order.id}>
                      <CardContent className="p-6">
                        {/* Order Header */}
                        <div
                          className="flex cursor-pointer flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                          onClick={() => toggleOrderExpand(order.id)}
                        >
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-mono text-sm font-medium">
                                #{order.id.slice(0, 8)}
                              </p>
                              <Badge
                                variant={
                                  order.status === "delivered" ? "default" : "outline"
                                }
                              >
                                {getStatusLabel(order.status)}
                              </Badge>
                              <Badge
                                variant={
                                  order.paymentStatus === "paid"
                                    ? "default"
                                    : "outline"
                                }
                              >
                                {getPaymentStatusLabel(order.paymentStatus)}
                              </Badge>
                              <Badge variant="secondary">
                                {getPaymentMethodLabel(order.paymentMethod)}
                              </Badge>
                            </div>
                            <p className="mt-2 text-sm text-muted-foreground">
                              {formatDate(order.createdAt)} •{" "}
                              {order.items.reduce(
                                (sum, item) => sum + item.quantity,
                                0
                              )}{" "}
                              položiek
                            </p>
                          </div>
                          <div className="flex items-center gap-4">
                            <p className="text-2xl font-bold">
                              {formatPrice(order.total)}
                            </p>
                            {isExpanded ? (
                              <ChevronUp className="h-5 w-5 text-muted-foreground" />
                            ) : (
                              <ChevronDown className="h-5 w-5 text-muted-foreground" />
                            )}
                          </div>
                        </div>

                        {/* Order Details (Expanded) */}
                        {isExpanded && (
                          <div className="mt-6 border-t pt-6">
                            {/* Products */}
                            <div className="space-y-4">
                              <h4 className="font-semibold">Produkty</h4>
                              {order.items.map((item) => (
                                <div
                                  key={item.id}
                                  className="flex items-center gap-4 rounded-lg border p-4"
                                >
                                  <img
                                    src={item.product.imageUrl}
                                    alt={item.product.name}
                                    className="h-16 w-16 rounded object-cover"
                                  />
                                  <div className="flex-1">
                                    <p className="font-medium">
                                      {item.product.name}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                      Množstvo: {item.quantity} ks
                                    </p>
                                  </div>
                                  <p className="font-semibold">
                                    {formatPrice(item.price * item.quantity)}
                                  </p>
                                </div>
                              ))}
                            </div>

                            {/* Shipping Info */}
                            <div className="mt-6 grid gap-6 sm:grid-cols-2">
                              <div>
                                <h4 className="mb-3 font-semibold">
                                  Kontaktné údaje
                                </h4>
                                <div className="space-y-2 text-sm">
                                  <p>
                                    <span className="text-muted-foreground">
                                      Meno:
                                    </span>{" "}
                                    {order.customerName}
                                  </p>
                                  <p>
                                    <span className="text-muted-foreground">
                                      Email:
                                    </span>{" "}
                                    {order.customerEmail}
                                  </p>
                                  <p>
                                    <span className="text-muted-foreground">
                                      Telefón:
                                    </span>{" "}
                                    {order.customerPhone}
                                  </p>
                                </div>
                              </div>

                              <div>
                                <h4 className="mb-3 font-semibold">
                                  Dodacia adresa
                                </h4>
                                <div className="space-y-1 text-sm">
                                  <p>{order.shippingAddress}</p>
                                  <p>
                                    {order.shippingZip} {order.shippingCity}
                                  </p>
                                  <p>{order.shippingCountry}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </MainLayout>
  )
}
