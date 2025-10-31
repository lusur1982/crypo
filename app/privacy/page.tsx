import { MainLayout } from "@/components/layout/main-layout"

export const metadata = {
  title: "Ochrana osobných údajov | Cryps",
  description: "Zásady ochrany osobných údajov spoločnosti Cryps v súlade s GDPR",
}

export default function PrivacyPage() {
  return (
    <MainLayout>
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold">Ochrana osobných údajov</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Platné od 1. januára 2025
        </p>

        <div className="prose prose-slate mt-8 max-w-none dark:prose-invert">
          <h2>1. Úvod</h2>
          <p>
            Spoločnosť Cryps rešpektuje vaše súkromie a zaväzuje sa chrániť vaše
            osobné údaje. Táto politika ochrany osobných údajov vás informuje o
            tom, ako spracúvame vaše osobné údaje v súlade s Nariadením
            Európskeho parlamentu a Rady (EÚ) 2016/679 (GDPR).
          </p>

          <h2>2. Správca osobných údajov</h2>
          <p>
            Správcom vašich osobných údajov je:
            <br />
            <strong>Cryps s.r.o.</strong>
            <br />
            Hlavná 123, 811 01 Bratislava
            <br />
            IČO: 12345678
            <br />
            Email: info@cryps.sk
          </p>

          <h2>3. Aké osobné údaje zbierame</h2>
          <p>Pri používaní našich služieb môžeme zbierať nasledujúce údaje:</p>
          <ul>
            <li>
              <strong>Identifikačné údaje:</strong> meno, priezvisko, email, telefónne číslo
            </li>
            <li>
              <strong>Adresné údaje:</strong> dodacia a fakturačná adresa
            </li>
            <li>
              <strong>Objednávkové údaje:</strong> história objednávok, platby
            </li>
            <li>
              <strong>Technické údaje:</strong> IP adresa, typ prehliadača, cookies
            </li>
          </ul>

          <h2>4. Účel spracovania osobných údajov</h2>
          <p>Vaše osobné údaje spracúvame za nasledujúcimi účelmi:</p>
          <ul>
            <li>Vybavenie a doručenie objednávok</li>
            <li>Komunikácia o stave objednávky</li>
            <li>Poskytovanie zákazníckej podpory</li>
            <li>Fakturácia a účtovníctvo</li>
            <li>Marketing (iba so súhlasom)</li>
            <li>Zlepšovanie našich služieb</li>
          </ul>

          <h2>5. Právny základ spracovania</h2>
          <p>Vaše osobné údaje spracúvame na základe:</p>
          <ul>
            <li>Plnenia zmluvy (spracovanie objednávok)</li>
            <li>Zákonných povinností (účtovníctvo, daňové povinnosti)</li>
            <li>Oprávneného záujmu (podpora, bezpečnosť)</li>
            <li>Súhlasu (marketing, cookies)</li>
          </ul>

          <h2>6. Ako dlho uchovávame vaše údaje</h2>
          <p>Osobné údaje uchovávame:</p>
          <ul>
            <li>Objednávkové údaje: 10 rokov (účtovné predpisy)</li>
            <li>Marketingové súhlasy: do odvolania súhlasu</li>
            <li>Technické údaje: 12 mesiacov</li>
          </ul>

          <h2>7. Zdieľanie osobných údajov</h2>
          <p>Vaše údaje môžeme zdieľať s:</p>
          <ul>
            <li>Kuriérskymi službami (doručenie objednávok)</li>
            <li>Platobnými bránami (PayPal, Revolut)</li>
            <li>IT poskytovateľmi (hosting, údržba)</li>
            <li>Účtovnými službami</li>
          </ul>
          <p>
            Všetci spracovatelia sú zmluvne zaviazaní chrániť vaše údaje a
            spracúvať ich iba v súlade s našimi pokynmi.
          </p>

          <h2>8. Vaše práva</h2>
          <p>Máte právo:</p>
          <ul>
            <li>Na prístup k vašim osobným údajom</li>
            <li>Na opravu nesprávnych údajov</li>
            <li>Na vymazanie údajov („právo byť zabudnutý")</li>
            <li>Na obmedzenie spracovania</li>
            <li>Na prenosnosť údajov</li>
            <li>Namietať proti spracovaniu</li>
            <li>Odvolať súhlas</li>
            <li>Podať sťažnosť na Úrad na ochranu osobných údajov SR</li>
          </ul>

          <h2>9. Cookies</h2>
          <p>
            Naša webová stránka používa cookies na zlepšenie používateľskej
            skúsenosti. Používame technické cookies (nevyhnutné pre fungovanie
            webu) a analytické cookies (štatistiky návštevnosti). Marketingové
            cookies používame iba so súhlasom.
          </p>

          <h2>10. Zabezpečenie údajov</h2>
          <p>
            Implementovali sme vhodné technické a organizačné opatrenia na
            ochranu vašich osobných údajov proti neoprávnenému prístupu, strate
            alebo zničeniu. Používame šifrovanie SSL, bezpečné servery a pravidelné
            bezpečnostné audity.
          </p>

          <h2>11. Zmeny politiky ochrany údajov</h2>
          <p>
            Táto politika môže byť čas od času aktualizovaná. Aktuálna verzia je
            vždy dostupná na našej webovej stránke s dátumom poslednej aktualizácie.
          </p>

          <h2>12. Kontakt</h2>
          <p>
            Pri otázkach týkajúcich sa ochrany osobných údajov nás kontaktujte:
            <br />
            Email: privacy@cryps.sk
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
