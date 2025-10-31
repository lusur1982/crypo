import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import prisma from "@/lib/prisma"
import { formatPrice } from "@/lib/utils"
import { Plus, Pencil, Trash2 } from "lucide-react"
import { DeleteProductButton } from "@/components/admin/delete-product-button"

async function getProducts() {
  return await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  })
}

export default async function AdminProductsPage() {
  const products = await getProducts()

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Produkty</h1>
          <p className="mt-2 text-muted-foreground">
            Správa produktov v obchode
          </p>
        </div>
        <Link href="/admin/products/new">
          <Button>
            <Plus className="mr-2 h-5 w-5" />
            Nový produkt
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Všetky produkty ({products.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Názov
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Kategória
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Typ
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Cena
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Skladom
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Featured
                  </th>
                  <th className="pb-3 text-right text-sm font-medium text-muted-foreground">
                    Akcie
                  </th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b">
                    <td className="py-3">
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {product.hashrate}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 text-sm">{product.category}</td>
                    <td className="py-3 text-sm">{product.type}</td>
                    <td className="py-3 text-sm font-medium">
                      {formatPrice(product.price)}
                    </td>
                    <td className="py-3 text-sm">{product.stock}</td>
                    <td className="py-3 text-sm">
                      {product.featured ? (
                        <span className="text-green-600">Áno</span>
                      ) : (
                        <span className="text-muted-foreground">Nie</span>
                      )}
                    </td>
                    <td className="py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/admin/products/${product.id}/edit`}>
                          <Button variant="ghost" size="sm">
                            <Pencil className="h-4 w-4" />
                          </Button>
                        </Link>
                        <DeleteProductButton productId={product.id} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
