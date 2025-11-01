import prisma from "@/lib/prisma"
import { Card } from "@/components/ui/card"

export const metadata = {
  title: "Miners Profitability | Crypo",
  description: "Compare cryptocurrency miner profitability and performance metrics.",
}

async function getMiners() {
  const products = await prisma.product.findMany({
    where: {
      active: true,
      profitability: { not: null },
    },
    include: { category: true },
    orderBy: { profitability: "desc" },
  })

  return products.map(product => ({
    ...product,
    images: JSON.parse(product.images),
  }))
}

export default async function ProfitabilityPage() {
  const miners = await getMiners()

  return (
    <div className="container py-12">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold">Miners Profitability</h1>
          <p className="text-xl text-muted-foreground">
            Compare performance and profitability across different mining hardware
          </p>
        </div>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-4 font-semibold">Miner</th>
                  <th className="text-left p-4 font-semibold">Hashrate</th>
                  <th className="text-left p-4 font-semibold">Power</th>
                  <th className="text-left p-4 font-semibold">Algorithm</th>
                  <th className="text-left p-4 font-semibold">Type</th>
                  <th className="text-right p-4 font-semibold">Daily Profit</th>
                  <th className="text-right p-4 font-semibold">Price</th>
                </tr>
              </thead>
              <tbody>
                {miners.map((miner, index) => (
                  <tr
                    key={miner.id}
                    className={index % 2 === 0 ? "bg-background" : "bg-muted/20"}
                  >
                    <td className="p-4">
                      <div>
                        <a
                          href={`/shop/${miner.slug}`}
                          className="font-semibold hover:text-blue-600 transition"
                        >
                          {miner.name}
                        </a>
                        <p className="text-sm text-muted-foreground">
                          {miner.manufacturer}
                        </p>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-medium">{miner.hashrate}</span>
                    </td>
                    <td className="p-4">
                      <span className="text-muted-foreground">{miner.power}</span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm font-medium">{miner.algorithm}</span>
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded text-xs font-semibold">
                        {miner.type}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <span className="text-green-600 dark:text-green-400 font-bold">
                        ${miner.profitability?.toFixed(2)}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <span className="font-semibold">
                        ${miner.price.toLocaleString()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="p-6 bg-yellow-50 dark:bg-yellow-950 border-yellow-200 dark:border-yellow-800">
          <h3 className="text-lg font-semibold mb-2">Profitability Disclaimer</h3>
          <p className="text-sm text-muted-foreground">
            Profitability estimates are based on current network difficulty and cryptocurrency prices. 
            Actual profitability may vary due to electricity costs, network changes, and market conditions. 
            These values are for reference only and should not be considered financial advice.
          </p>
        </Card>
      </div>
    </div>
  )
}
