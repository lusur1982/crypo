import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import prisma from "@/lib/prisma"
import { formatDate } from "@/lib/utils"

async function getUsers() {
  return await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      username: true,
      role: true,
      phone: true,
      city: true,
      createdAt: true,
      _count: {
        select: {
          orders: true,
        },
      },
    },
  })
}

export default async function AdminUsersPage() {
  const users = await getUsers()

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Používatelia</h1>
        <p className="mt-2 text-muted-foreground">
          Správa registrovaných používateľov
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Všetci používatelia ({users.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Meno
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Email
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Username
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Telefón
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Mesto
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Role
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Objednávky
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Registrovaný
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b">
                    <td className="py-3">
                      <div className="font-medium">{user.name || "-"}</div>
                    </td>
                    <td className="py-3 text-sm">{user.email || "-"}</td>
                    <td className="py-3 text-sm">{user.username || "-"}</td>
                    <td className="py-3 text-sm">{user.phone || "-"}</td>
                    <td className="py-3 text-sm">{user.city || "-"}</td>
                    <td className="py-3 text-sm">
                      <Badge
                        variant={user.role === "admin" ? "default" : "outline"}
                      >
                        {user.role}
                      </Badge>
                    </td>
                    <td className="py-3 text-sm">{user._count.orders}</td>
                    <td className="py-3 text-sm">{formatDate(user.createdAt)}</td>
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
