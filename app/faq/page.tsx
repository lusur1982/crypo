"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown, ChevronUp, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

const faqs = [
  {
    category: "Objednávky a platby",
    questions: [
      {
        question: "Aké platobné metódy akceptujete?",
        answer:
          "Akceptujeme platby cez PayPal, Revolut, bankový prevod a platbu na dobierku. Všetky platby sú zabezpečené a šifrované.",
      },
      {
        question: "Ako dlho trvá spracovanie objednávky?",
        answer:
          "Objednávky spracovávame do 24 hodín. Po spracovaní vám zašleme potvrdenie emailom s trackingom zásielky.",
      },
      {
        question: "Môžem zrušiť alebo zmeniť objednávku?",
        answer:
          "Objednávku môžete zrušiť alebo zmeniť do 2 hodín od vytvorenia. Kontaktujte nás emailom alebo telefonicky.",
      },
    ],
  },
  {
    category: "Doprava a doručenie",
    questions: [
      {
        question: "Koľko stojí doprava?",
        answer:
          "Doprava kuriérom po Slovensku stojí 5€. Pri objednávke nad 500€ je doprava ZADARMO. Do zahraničia ceny začínajú od 15€.",
      },
      {
        question: "Ako dlho trvá doručenie?",
        answer:
          "Štandardné doručenie na Slovensku trvá 1-3 pracovné dni. Expresné doručenie do 24 hodín je možné za príplatok 10€.",
      },
      {
        question: "Doručujete do zahraničia?",
        answer:
          "Áno, doručujeme do všetkých krajín EÚ. Dodacia doba je 3-7 pracovných dní v závislosti od krajiny.",
      },
    ],
  },
  {
    category: "Produkty a technické otázky",
    questions: [
      {
        question: "Ako si vybrať správny miner?",
        answer:
          "Pri výbere minera zohľadnite váš rozpočet, dostupnú elektrickú energiu a kryptomenu, ktorú chcete ťažiť. Náš tím vám rád poradí - kontaktujte nás.",
      },
      {
        question: "Čo znamená hashrate?",
        answer:
          "Hashrate je výkon minera, udávaný v TH/s (terahashes za sekundu). Čím vyšší hashrate, tým viac kryptomien môžete vyťažiť.",
      },
      {
        question: "Aká je spotreba energie minerov?",
        answer:
          "Spotreba sa líši podľa modelu, zvyčajne medzi 1500W až 3500W. Každý produkt má uvedenú presnú spotrebu v špecifikáciách.",
      },
      {
        question: "Sú mineri hlučné?",
        answer:
          "ASIC mineri sú relatívne hlučné (65-80 dB), preto sa odporúča ich umiestnenie v oddelenom priestore alebo použitie hlukových boxov.",
      },
    ],
  },
  {
    category: "Záruka a servis",
    questions: [
      {
        question: "Aká je záručná doba?",
        answer:
          "Všetky naše produkty majú minimálne 24 mesiacov záruky. Niektoré prémiové modely majú predĺženú záruku až 36 mesiacov.",
      },
      {
        question: "Čo robím, keď sa pokazí miner?",
        answer:
          "Kontaktujte našu technickú podporu na info@cryps.sk alebo na tel. +421 900 000 000. Ponúkame expresné opravy a záložné zariadenia.",
      },
      {
        question: "Ponúkate údržbu minerov?",
        answer:
          "Áno, ponúkame pravidelnú údržbu, čistenie a optimalizáciu minerov. Máme aj servisné balíčky pre väčšie mining farmy.",
      },
    ],
  },
  {
    category: "Reklamácie a vrátenie",
    questions: [
      {
        question: "Môžem vrátiť tovar?",
        answer:
          "Áno, máte 14 dní na vrátenie nepoužitého tovaru v pôvodnom obale. Viac informácií nájdete v našich Obchodných podmienkach.",
      },
      {
        question: "Ako podám reklamáciu?",
        answer:
          "Reklamáciu môžete podať emailom na info@cryps.sk alebo osobne v našej predajni. K reklamácii priložte faktúru a popis problému.",
      },
      {
        question: "Ako dlho trvá vybavenie reklamácie?",
        answer:
          "Reklamácie vybavujeme do 30 dní od prijatia tovaru. V prípade opodstatnenej reklamácie vám tovar bezplatne opravíme, vymeníme alebo vrátime peniaze.",
      },
    ],
  },
]

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set())
  const [searchQuery, setSearchQuery] = useState("")

  const toggleItem = (id: string) => {
    setOpenItems((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  const filteredFaqs = faqs.map((category) => ({
    ...category,
    questions: category.questions.filter(
      (q) =>
        q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((category) => category.questions.length > 0)

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Často kladené otázky
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Odpovede na najčastejšie otázky o našich produktoch a službách
            </p>

            {/* Search */}
            <div className="mx-auto mt-8 max-w-xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Hľadať otázku..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {filteredFaqs.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">
                  Nenašli sa žiadne výsledky pre &quot;{searchQuery}&quot;
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-12">
              {filteredFaqs.map((category, categoryIndex) => (
                <div key={categoryIndex}>
                  <h2 className="mb-6 text-2xl font-bold">{category.category}</h2>
                  <div className="space-y-4">
                    {category.questions.map((item, index) => {
                      const itemId = `${categoryIndex}-${index}`
                      const isOpen = openItems.has(itemId)

                      return (
                        <Card key={itemId} className="overflow-hidden">
                          <button
                            onClick={() => toggleItem(itemId)}
                            className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-900/50"
                          >
                            <span className="pr-8 font-semibold">
                              {item.question}
                            </span>
                            {isOpen ? (
                              <ChevronUp className="h-5 w-5 shrink-0 text-primary" />
                            ) : (
                              <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground" />
                            )}
                          </button>
                          {isOpen && (
                            <div className="border-t px-6 pb-6 pt-4">
                              <p className="text-muted-foreground">{item.answer}</p>
                            </div>
                          )}
                        </Card>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Still have questions */}
          <Card className="mt-12 bg-gradient-to-br from-primary/10 via-primary/5 to-blue-500/10">
            <CardContent className="p-8 text-center">
              <h3 className="text-xl font-bold">Nenašli ste odpoveď?</h3>
              <p className="mt-2 text-muted-foreground">
                Kontaktujte nás a radi vám pomôžeme s vašou otázkou
              </p>
              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:justify-center">
                <a
                  href="/contact"
                  className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Kontaktovať podporu
                </a>
                <a
                  href="mailto:info@cryps.sk"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-6 text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Napísať email
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </MainLayout>
  )
}
