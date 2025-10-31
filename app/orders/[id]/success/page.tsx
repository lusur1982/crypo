import Link from "next/link"
import { MainLayout } from "@/components/layout/main-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, ArrowRight } from "lucide-react"

export default async function OrderSuccessPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <MainLayout>
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
        <Card>
          <CardContent className="p-12 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
              <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
            </div>
            
            <h1 className="mt-6 text-3xl font-bold">Objednávka prijatá!</h1>
            
            <p className="mt-4 text-muted-foreground">
              Vaša objednávka bola úspešne vytvorená. Číslo objednávky:{" "}
              <span className="font-mono font-semibold">{id}</span>
            </p>

            <p className="mt-4 text-sm text-muted-foreground">
              Potvrdenie objednávky bolo odoslané na váš email. Budeme vás kontaktovať
              ohľadom ďalších krokov.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link href="/shop">
                <Button size="lg">
                  <ArrowRight className="mr-2 h-5 w-5" />
                  Pokračovať v nákupe
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="outline" size="lg">
                  Moje objednávky
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
