import { MainLayout } from "@/components/layout/main-layout"

export const metadata = {
  title: "Obchodné podmienky | Cryps",
  description: "Všeobecné obchodné podmienky spoločnosti Cryps",
}

export default function TermsPage() {
  return (
    <MainLayout>
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold">Obchodné podmienky</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Platné od 1. januára 2025
        </p>

        <div className="prose prose-slate mt-8 max-w-none dark:prose-invert">
          <h2>1. Úvodné ustanovenia</h2>
          <p>
            Tieto všeobecné obchodné podmienky (ďalej len „VOP") upravujú práva a
            povinnosti zmluvných strán vyplývajúce z kúpnej zmluvy uzatvorenej medzi
            predávajúcim a kupujúcim prostredníctvom internetového obchodu.
          </p>

          <h3>1.1 Predávajúci</h3>
          <p>
            <strong>Cryps s.r.o.</strong>
            <br />
            Sídlo: Hlavná 123, 811 01 Bratislava, Slovensko
            <br />
            IČO: 12345678
            <br />
            DIČ: SK12345678
            <br />
            Email: info@cryps.sk
            <br />
            Telefón: +421 900 000 000
          </p>

          <h2>2. Objednávka a uzavretie zmluvy</h2>
          <p>
            Kúpna zmluva je uzavretá okamihom potvrdenia objednávky predávajúcim.
            Kupujúci je povinný skontrolovať správnosť objednávky pred jej odoslaním.
          </p>

          <h3>2.1 Proces objednávky</h3>
          <ol>
            <li>Vloženie tovaru do košíka</li>
            <li>Vyplnenie dodacích a fakturačných údajov</li>
            <li>Výber spôsobu dopravy a platby</li>
            <li>Kontrola objednávky</li>
            <li>Potvrdenie objednávky</li>
            <li>Prijatie potvrdzovacieho emailu od predávajúceho</li>
          </ol>

          <h2>3. Ceny a platobné podmienky</h2>
          <p>
            Všetky ceny sú uvedené v eurách (€) vrátane DPH. Predávajúci si
            vyhradzuje právo zmeny cien. Platná je vždy cena uvedená v čase
            odoslania objednávky.
          </p>

          <h3>3.1 Platobné metódy</h3>
          <ul>
            <li>Bankový prevod - predplatba</li>
            <li>PayPal - online platba</li>
            <li>Revolut - online platba</li>
            <li>Dobierka - platba pri preberaní</li>
          </ul>

          <h2>4. Dodacie podmienky</h2>
          <p>
            Tovar je doručovaný na území Slovenskej republiky a vybraných krajín EÚ.
            Dodacia lehota je 1-3 pracovné dni od potvrdenia objednávky (pre SR).
          </p>

          <h3>4.1 Náklady na dopravu</h3>
          <ul>
            <li>Slovensko - kuriér: 5€ (nad 500€ ZADARMO)</li>
            <li>Slovensko - expresná zásielka: 10€</li>
            <li>EÚ krajiny: od 15€</li>
          </ul>

          <h2>5. Právo na odstúpenie od zmluvy</h2>
          <p>
            Kupujúci má právo odstúpiť od zmluvy bez uvedenia dôvodu do 14 dní
            od prevzatia tovaru. Tovar musí byť nepoužitý, v pôvodnom obale a
            nepoškodený.
          </p>

          <h3>5.1 Postup pri odstúpení</h3>
          <ol>
            <li>Oznámenie o odstúpení emailom na info@cryps.sk</li>
            <li>Zaslanie tovaru späť na adresu predávajúceho</li>
            <li>Vrátenie peňazí do 14 dní od prijatia tovaru</li>
          </ol>

          <h3>5.2 Výnimky z práva na odstúpenie</h3>
          <p>Právo na odstúpenie sa nevzťahuje na:</p>
          <ul>
            <li>Tovar vyrobený na mieru</li>
            <li>Tovar v pošk odenom obale</li>
            <li>Použitý tovar</li>
          </ul>

          <h2>6. Záruka a reklamácie</h2>
          <p>
            Na všetok tovar poskytujeme záruku 24 mesiacov od prevzatia. Záručná
            doba začína plynúť dňom prevzatia tovaru kupujúcim.
          </p>

          <h3>6.1 Uplatnenie reklamácie</h3>
          <ol>
            <li>Oznámenie reklamácie emailom alebo telefonicky</li>
            <li>Zaslanie tovaru s popisom závady</li>
            <li>Vybavenie reklamácie do 30 dní</li>
            <li>Oprava, výmena alebo vrátenie peňazí</li>
          </ol>

          <h3>6.2 Záručné podmienky</h3>
          <p>Záruka sa nevzťahuje na:</p>
          <ul>
            <li>Mechanické poškodenie</li>
            <li>Nesprávne používanie alebo inštaláciu</li>
            <li>Poškodenie prepätím v elektrickej sieti</li>
            <li>Neoprávnené zásahy do zariadenia</li>
          </ul>

          <h2>7. Ochrana osobných údajov</h2>
          <p>
            Spracovanie osobných údajov je upravené samostatným dokumentom
            „Ochrana osobných údajov", ktorý je v súlade s GDPR.
          </p>

          <h2>8. Riešenie sporov</h2>
          <p>
            Prípadné spory medzi predávajúcim a kupujúcim budú riešené vzájomnou
            dohodou. V prípade, že nedôjde k dohode, spory budú riešené príslušnými
            súdmi Slovenskej republiky.
          </p>

          <h3>8.1 Alternatívne riešenie sporov</h3>
          <p>
            Kupujúci má právo obrátiť sa na subjekt alternatívneho riešenia sporov:
            <br />
            Slovenská obchodná inšpekcia
            <br />
            Prievozská 32, 827 99 Bratislava
            <br />
            www.soi.sk
          </p>

          <h2>9. Záverečné ustanovenia</h2>
          <p>
            Tieto VOP sú platné a účinné od 1. januára 2025. Predávajúci si
            vyhradzuje právo zmeny VOP. Aktuálne VOP sú vždy dostupné na webovej
            stránke predávajúceho.
          </p>

          <h2>10. Kontakt</h2>
          <p>
            Pri otázkach týkajúcich sa VOP nás kontaktujte:
            <br />
            Email: info@cryps.sk
            <br />
            Telefón: +421 900 000 000
            <br />
            Adresa: Hlavná 123, 811 01 Bratislava
          </p>
        </div>
      </div>
    </MainLayout>
  )
}
