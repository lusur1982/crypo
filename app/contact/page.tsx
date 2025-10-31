"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // Simulácia odoslania - v produkcii by tu bolo volanie API
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setSubmitStatus("success")
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      })
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus("idle"), 5000)
    }
  }

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Kontaktujte nás
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Máte otázky? Radi vám pomôžeme s výberom správneho mining zariadenia
              alebo poradíme pri nastavení
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold">Kontaktné údaje</h2>
                <p className="mt-2 text-muted-foreground">
                  Sme tu pre vás každý deň
                </p>
              </div>

              <Card>
                <CardContent className="space-y-6 p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Email</p>
                      <a
                        href="mailto:info@cryps.sk"
                        className="text-sm text-muted-foreground hover:text-primary"
                      >
                        info@cryps.sk
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Telefón</p>
                      <a
                        href="tel:+421900000000"
                        className="text-sm text-muted-foreground hover:text-primary"
                      >
                        +421 900 000 000
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Adresa</p>
                      <p className="text-sm text-muted-foreground">
                        Hlavná 123
                        <br />
                        811 01 Bratislava
                        <br />
                        Slovensko
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Otváracie hodiny</p>
                      <p className="text-sm text-muted-foreground">
                        Pondelok - Piatok: 9:00 - 18:00
                        <br />
                        Sobota: 10:00 - 14:00
                        <br />
                        Nedeľa: Zatvorené
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-primary/5">
                <CardContent className="p-6">
                  <h3 className="font-semibold">Technická podpora 24/7</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Pre naliehavé technické problémy s minermi nás kontaktujte
                    na našej non-stop linke podpory.
                  </p>
                  <Button className="mt-4 w-full" variant="outline">
                    <Phone className="mr-2 h-4 w-4" />
                    Zavolať podporu
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Odošlite nám správu</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-sm font-medium">
                          Meno a priezvisko *
                        </label>
                        <Input
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="Ján Novák"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium">
                          Email *
                        </label>
                        <Input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="jan.novak@email.sk"
                        />
                      </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-sm font-medium">
                          Telefón
                        </label>
                        <Input
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="+421 900 000 000"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium">
                          Predmet *
                        </label>
                        <Input
                          required
                          value={formData.subject}
                          onChange={(e) =>
                            setFormData({ ...formData, subject: e.target.value })
                          }
                          placeholder="Dotaz k produktu"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        Správa *
                      </label>
                      <textarea
                        required
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        rows={6}
                        className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Napíšte nám vašu správu alebo otázku..."
                      />
                    </div>

                    {submitStatus === "success" && (
                      <div className="rounded-md bg-green-50 p-4 dark:bg-green-950">
                        <p className="text-sm text-green-800 dark:text-green-200">
                          Správa bola úspešne odoslaná! Odpovieme vám čo najskôr.
                        </p>
                      </div>
                    )}

                    {submitStatus === "error" && (
                      <div className="rounded-md bg-red-50 p-4 dark:bg-red-950">
                        <p className="text-sm text-red-800 dark:text-red-200">
                          Chyba pri odosielaní správy. Skúste to prosím znova.
                        </p>
                      </div>
                    )}

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        "Odosielam..."
                      ) : (
                        <>
                          <Send className="mr-2 h-4 w-4" />
                          Odoslať správu
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-slate-50 py-16 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold">Naša poloha</h2>
            <p className="mt-2 text-muted-foreground">
              Navštívte nás v našej predajni v Bratislave
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-lg">
            <div className="aspect-[21/9] w-full bg-slate-200 dark:bg-slate-800">
              <div className="flex h-full items-center justify-center text-muted-foreground">
                Mapa predajne (Google Maps integrácia)
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
