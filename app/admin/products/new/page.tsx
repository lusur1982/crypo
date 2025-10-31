"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NewProductPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    cooling: "Air",
    type: "ASIC",
    category: "Bitcoin",
    hashrate: "",
    power: "",
    algorithm: "",
    stock: "0",
    featured: false,
    images: ["", "", ""],
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
          stock: parseInt(formData.stock),
          images: formData.images.filter(img => img.trim() !== ""),
        }),
      })

      if (response.ok) {
        router.push("/admin/products")
        router.refresh()
      } else {
        const data = await response.json()
        alert(data.error || "Chyba pri vytváraní produktu")
      }
    } catch (error) {
      console.error("Error creating product:", error)
      alert("Chyba pri vytváraní produktu")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <Link href="/admin/products">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Späť na produkty
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">Nový produkt</h1>
        <p className="mt-2 text-muted-foreground">
          Pridajte nový produkt do obchodu
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Základné informácie */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Základné informácie</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Názov produktu *
                  </label>
                  <Input
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Napr. Antminer S19 XP"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Popis *
                  </label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Detailný popis produktu..."
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Cena (EUR) *
                    </label>
                    <Input
                      type="number"
                      step="0.01"
                      required
                      value={formData.price}
                      onChange={(e) =>
                        setFormData({ ...formData, price: e.target.value })
                      }
                      placeholder="0.00"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Skladom (ks) *
                    </label>
                    <Input
                      type="number"
                      required
                      value={formData.stock}
                      onChange={(e) =>
                        setFormData({ ...formData, stock: e.target.value })
                      }
                      placeholder="0"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Technické parametre */}
            <Card>
              <CardHeader>
                <CardTitle>Technické parametre</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Hashrate *
                    </label>
                    <Input
                      required
                      value={formData.hashrate}
                      onChange={(e) =>
                        setFormData({ ...formData, hashrate: e.target.value })
                      }
                      placeholder="Napr. 140 TH/s"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Spotreba
                    </label>
                    <Input
                      value={formData.power}
                      onChange={(e) =>
                        setFormData({ ...formData, power: e.target.value })
                      }
                      placeholder="Napr. 3010W"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Algoritmus
                  </label>
                  <Input
                    value={formData.algorithm}
                    onChange={(e) =>
                      setFormData({ ...formData, algorithm: e.target.value })
                    }
                    placeholder="Napr. SHA-256"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Obrázky */}
            <Card>
              <CardHeader>
                <CardTitle>Obrázky</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {formData.images.map((img, index) => (
                  <div key={index}>
                    <label className="mb-2 block text-sm font-medium">
                      Obrázok {index + 1} URL
                    </label>
                    <Input
                      value={img}
                      onChange={(e) => {
                        const newImages = [...formData.images]
                        newImages[index] = e.target.value
                        setFormData({ ...formData, images: newImages })
                      }}
                      placeholder="/images/products/product.jpg"
                    />
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    setFormData({
                      ...formData,
                      images: [...formData.images, ""],
                    })
                  }
                >
                  Pridať ďalší obrázok
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Kategórie a nastavenia */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Kategorizácia</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Kategória *
                  </label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <option value="Bitcoin">Bitcoin</option>
                    <option value="Ethereum">Ethereum</option>
                    <option value="Litecoin">Litecoin</option>
                    <option value="Zcash">Zcash</option>
                    <option value="Kadena">Kadena</option>
                    <option value="Other">Iné</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Typ *
                  </label>
                  <select
                    required
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({ ...formData, type: e.target.value })
                    }
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <option value="ASIC">ASIC</option>
                    <option value="GPU">GPU</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Chladenie *
                  </label>
                  <select
                    required
                    value={formData.cooling}
                    onChange={(e) =>
                      setFormData({ ...formData, cooling: e.target.value })
                    }
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <option value="Air">Air</option>
                    <option value="Water">Water</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Nastavenia</CardTitle>
              </CardHeader>
              <CardContent>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) =>
                      setFormData({ ...formData, featured: e.target.checked })
                    }
                    className="rounded"
                  />
                  <span className="text-sm font-medium">
                    Featured produkt
                  </span>
                </label>
              </CardContent>
            </Card>

            <div className="space-y-3">
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Vytváram..." : "Vytvoriť produkt"}
              </Button>
              <Link href="/admin/products" className="block">
                <Button type="button" variant="outline" className="w-full">
                  Zrušiť
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
