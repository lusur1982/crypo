import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import prisma from "@/lib/prisma"
import { formatPrice, formatDate } from "@/lib/utils"
import { Eye } from "lucide-react"
import { Button } from "@/components/ui/button"

async function getOrders() {
  return await prisma.order.findMany({
    include: {
      user: true,
      items: {
        include: {
          product: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  })
}

export default async function AdminOrdersPage() {
  const orders = await getOrders()

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Objednávky</h1>
        <p className="mt-2 text-muted-foreground">
          Správa všetkých objednávok
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Všetky objednávky ({orders.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    ID
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Dátum
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Zákazník
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Email
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Položky
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Celkom
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Platba
                  </th>
                  <th className="pb-3 text-right text-sm font-medium text-muted-foreground">
                    Akcie
                  </th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b">
                    <td className="py-3 text-sm font-mono">
                      {order.id.slice(0, 8)}...
                    </td>
                    <td className="py-3 text-sm">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="py-3 text-sm">
                      {order.customerName || order.user?.name || "Hosť"}
                    </td>
                    <td className="py-3 text-sm">
                      {order.customerEmail || order.user?.email}
                    </td>
                    <td className="py-3 text-sm">
                      {order.items.length} ks
                    </td>
                    <td className="py-3 text-sm font-medium">
                      {formatPrice(order.total)}
                    </td>
                    <td className="py-3 text-sm">
                      <span className="rounded-full bg-yellow-100 px-2 py-1 text-xs font-medium text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100">
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 text-sm">
                      <span className={
                        order.paymentStatus === "paid"
                          ? "rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-100"
                          : "rounded-full bg-red-100 px-2 py-1 text-xs font-medium text-red-800 dark:bg-red-900 dark:text-red-100"
                      }>
                        {order.paymentStatus}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <Link href={`/admin/orders/${order.id}`}>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>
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
