import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Award, Users, Target, TrendingUp } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "O nás | Cryps - Profesionálne crypto mining riešenia",
  description: "Cryps je váš spoľahlivý partner pre ťažbu kryptomien. Ponúkame najlepšie ASIC a GPU mineri s profesionálnou podporou.",
}

export default function AboutPage() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              O spoločnosti Cryps
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Váš spoľahlivý partner v oblasti crypto ťažby s dlhoročnými skúsenosťami
              a profesionálnym prístupom
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-3xl font-bold">Naša misia</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Naším cieľom je poskytnúť slovenským a európskym zákazníkom
                prístup k najkvalitnejším riešeniam pre ťažbu kryptomien.
                Veríme, že crypto mining by mal byť dostupný každému, kto má
                záujem o túto technológiu.
              </p>
              <p className="mt-4 text-lg text-muted-foreground">
                Ponúkame len overené produkty od renomovaných výrobcov ako
                Bitmain, MicroBT, Canaan a ďalších. Každé zariadenie prechádza
                dôkladnou kontrolou kvality pred odoslaním zákazníkovi.
              </p>
            </div>
            <div className="flex items-center justify-center">
              <div className="grid grid-cols-2 gap-6">
                <Card>
                  <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                    <Award className="h-12 w-12 text-primary" />
                    <p className="mt-4 text-3xl font-bold">5+</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      rokov skúseností
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                    <Users className="h-12 w-12 text-primary" />
                    <p className="mt-4 text-3xl font-bold">500+</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      spokojných zákazníkov
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                    <Target className="h-12 w-12 text-primary" />
                    <p className="mt-4 text-3xl font-bold">99%</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      spokojnosť
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                    <TrendingUp className="h-12 w-12 text-primary" />
                    <p className="mt-4 text-3xl font-bold">24/7</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      technická podpora
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-slate-50 py-16 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold">Naše hodnoty</h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Čo nás robí výnimočnými
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader>
                <CardTitle>Kvalita</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Ponúkame len prémiovú kvalitu od overených výrobcov s
                  medzinárodnou reputáciou.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Transparentnosť</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Jasné ceny, reálne špecifikácie a žiadne skryté poplatky.
                  Dôverujeme v otvorenú komunikáciu.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Podpora</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Profesionálna technická podpora v slovenčine 24/7 pre všetkých
                  našich zákazníkov.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Inovácia</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Neustále sledujeme najnovšie technológie a trendy v crypto
                  miningu.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold">Náš tím</h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Skúsení odborníci v oblasti blockchain technológií
            </p>
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-muted-foreground">
              Náš tím tvorí skupina nadšencov a odborníkov s dlhoročnými
              skúsenosťami v oblasti kryptomien a mining technológií. Sme tu,
              aby sme vám pomohli vybrať správne riešenie a maximalizovať váš
              zisk z ťažby.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-primary/10 via-primary/5 to-blue-500/10 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold">Pripravení začať?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Kontaktujte nás a naši odborníci vám pomôžu vybrať ideálne riešenie
            pre vašu crypto ťažbu
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/shop">
              <Button size="lg">Prejsť do obchodu</Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg">
                Kontaktujte nás
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
