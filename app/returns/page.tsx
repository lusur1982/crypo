import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, CheckCircle, Package, FileText } from "lucide-react"

export const metadata = {
  title: "Reklamačný poriadok | Cryps",
  description: "Reklamačný poriadok a záručné podmienky spoločnosti Cryps",
}

export default function ReturnsPage() {
  return (
    <MainLayout>
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold">Reklamačný poriadok</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Informácie o reklamáciách, záruke a vrátení tovaru
        </p>

        {/* Quick Actions */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-base">
                <Package className="mr-2 h-5 w-5 text-primary" />
                Vrátenie tovaru
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                14 dní na vrátenie nepoužitého tovaru bez udania dôvodu
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-base">
                <AlertCircle className="mr-2 h-5 w-5 text-primary" />
                Reklamácia
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                24 mesiacov záruky na všetky produkty
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-base">
                <FileText className="mr-2 h-5 w-5 text-primary" />
                Dokumenty
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Faktúra a záručný list potrebné k reklamácii
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="prose prose-slate mt-12 max-w-none dark:prose-invert">
          <h2>1. Záručné podmienky</h2>
          <p>
            Na všetok tovar zakúpený v našom obchode poskytujeme záruku v trvaní
            minimálne 24 mesiacov od prevzatia tovaru kupujúcim. Niektoré produkty
            majú predĺženú záruku až 36 mesiacov - táto informácia je uvedená pri
            konkrétnom produkte.
          </p>

          <h3>1.1 Čo záruka pokrýva</h3>
          <div className="rounded-lg bg-green-50 p-4 dark:bg-green-950">
            <p className="mb-2 flex items-center font-semibold text-green-900 dark:text-green-100">
              <CheckCircle className="mr-2 h-5 w-5" />
              Záruka sa vzťahuje na:
            </p>
            <ul className="m-0 text-green-800 dark:text-green-200">
              <li>Výrobné chyby a defekty</li>
              <li>Poruchy materiálu</li>
              <li>Nefunkčnosť pri správnom používaní</li>
              <li>Nedosiahnutie deklarovaného výkonu (hashrate)</li>
            </ul>
          </div>

          <h3>1.2 Čo záruka nepokrýva</h3>
          <div className="mt-4 rounded-lg bg-red-50 p-4 dark:bg-red-950">
            <p className="mb-2 flex items-center font-semibold text-red-900 dark:text-red-100">
              <AlertCircle className="mr-2 h-5 w-5" />
              Záruka sa nevzťahuje na:
            </p>
            <ul className="m-0 text-red-800 dark:text-red-200">
              <li>Mechanické poškodenie (pád, náraz, rozbitie)</li>
              <li>Poškodenie vodou alebo vlhkosťou</li>
              <li>Poškodenie nesprávnou inštaláciou</li>
              <li>Poškodenie prepätím alebo bleskom</li>
              <li>Neoprávnené zásahy do zariadenia</li>
              <li>Používanie v rozpore s návodom</li>
              <li>Bežné opotrebenie</li>
            </ul>
          </div>

          <h2>2. Postup pri reklamácii</h2>
          
          <h3>2.1 Krok 1: Oznámenie reklamácie</h3>
          <p>Reklamáciu môžete podať:</p>
          <ul>
            <li>
              <strong>Emailom:</strong> info@cryps.sk (uveďte číslo objednávky a popis problému)
            </li>
            <li>
              <strong>Telefonicky:</strong> +421 900 000 000 (Po-Pia 9:00-18:00)
            </li>
            <li>
              <strong>Osobne:</strong> v našej predajni na adrese Hlavná 123, Bratislava
            </li>
          </ul>

          <h3>2.2 Krok 2: Príprava tovaru</h3>
          <p>Pri zasielaní tovaru na reklamáciu:</p>
          <ol>
            <li>Zabezpečte tovar proti poškodeniu pri preprave</li>
            <li>Priložte kópiu faktúry alebo dokladu o kúpe</li>
            <li>Priložte písomný popis závady</li>
            <li>Uveďte kontaktné údaje a preferovaný spôsob vybavenia</li>
          </ol>

          <h3>2.3 Krok 3: Zaslanie tovaru</h3>
          <p>
            <strong>Adresa pre zasielanie reklamácií:</strong>
            <br />
            Cryps s.r.o. - Reklamácie
            <br />
            Hlavná 123
            <br />
            811 01 Bratislava
          </p>
          <p>
            <strong>Dôležité:</strong> Náklady na dopravu tovaru v rámci záruky
            znáša predávajúci (po odsúhlasení reklamácie vám zašleme prepravný štítok).
          </p>

          <h3>2.4 Krok 4: Vybavenie reklamácie</h3>
          <p>Reklamáciu vybavíme do 30 dní od prijatia tovaru. Možné riešenia:</p>
          <ul>
            <li>Oprava tovaru (bezplatne)</li>
            <li>Výmena za nový/ekvivalentný tovar</li>
            <li>Vrátenie kúpnej ceny (pri neopraviteľnej závade)</li>
            <li>Poskytnutie primeranej zľavy (pri menších vadách)</li>
          </ul>

          <h2>3. Vrátenie tovaru (odstúpenie od zmluvy)</h2>
          <p>
            Máte právo odstúpiť od zmluvy bez uvedenia dôvodu do <strong>14 dní</strong>
            od prevzatia tovaru.
          </p>

          <h3>3.1 Podmienky vrátenia</h3>
          <ul>
            <li>Tovar musí byť nepoužitý a nepoškodený</li>
            <li>Tovar musí byť v pôvodnom obale</li>
            <li>Kompletné príslušenstvo a dokumentácia</li>
            <li>Záručný list a faktúra</li>
          </ul>

          <h3>3.2 Postup vrátenia tovaru</h3>
          <ol>
            <li>Oznámte nám svoj úmysel emailom na info@cryps.sk</li>
            <li>Počkajte na potvrdenie a inštrukcie</li>
            <li>Zabaľte tovar a zašlite na našu adresu</li>
            <li>Po kontrole tovaru vrátime kúpnu cenu do 14 dní</li>
          </ol>

          <p>
            <strong>Poznámka:</strong> Náklady na vrátenie tovaru znáša kupujúci,
            pokiaľ tovar nie je vadný.
          </p>

          <h2>4. Predĺžená záruka</h2>
          <p>
            Ponúkame možnosť predĺženia záruky až na 5 rokov. Predĺženú záruku si
            môžete zakúpiť pri objednávke alebo do 30 dní od zakúpenia produktu.
          </p>

          <h3>4.1 Ceny predĺženej záruky</h3>
          <ul>
            <li>3 roky: +10% z ceny produktu</li>
            <li>4 roky: +15% z ceny produktu</li>
            <li>5 rokov: +20% z ceny produktu</li>
          </ul>

          <h2>5. Kontakt pre reklamácie</h2>
          <Card className="not-prose">
            <CardContent className="p-6">
              <p className="font-semibold">Zákaznícky servis</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Email: info@cryps.sk
                <br />
                Telefón: +421 900 000 000
                <br />
                Pondelok - Piatok: 9:00 - 18:00
                <br />
                Sobota: 10:00 - 14:00
              </p>
            </CardContent>
          </Card>

          <h2>6. Alternatívne riešenie sporov</h2>
          <p>
            V prípade sporu máte právo obrátiť sa na subjekt alternatívneho
            riešenia sporov:
          </p>
          <p>
            <strong>Slovenská obchodná inšpekcia (SOI)</strong>
            <br />
            Prievozská 32, 827 99 Bratislava
            <br />
            www.soi.sk
          </p>
          <p>
            Platformu pre riešenie sporov online nájdete na:
            <br />
            https://ec.europa.eu/consumers/odr
          </p>
        </div>
      </div>
    </MainLayout>
  )
}
