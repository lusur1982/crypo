import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

const footerLinks = {
  products: [
    { name: "Bitcoin Miners", href: "/shop?category=Bitcoin" },
    { name: "Ethereum Miners", href: "/shop?category=Ethereum" },
    { name: "Litecoin Miners", href: "/shop?category=Litecoin" },
    { name: "Všetky produkty", href: "/shop" },
  ],
  company: [
    { name: "O nás", href: "/about" },
    { name: "FAQ", href: "/faq" },
    { name: "Kontakt", href: "/contact" },
    { name: "Ziskovosť minerov", href: "/profitability" },
  ],
  legal: [
    { name: "Reklamácie a vrátenie", href: "/returns" },
    { name: "Obchodné podmienky", href: "/terms" },
    { name: "Ochrana osobných údajov", href: "/privacy" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="text-2xl font-bold">
              Cryps
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Váš partner pre profesionálnu ťažbu kryptomien. Kvalitné zariadenia s garanciou a technickou podporou.
            </p>
            <div className="mt-6 space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:info@cryps.sk" className="hover:text-primary">
                  info@cryps.sk
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:+421900000000" className="hover:text-primary">
                  +421 900 000 000
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Bratislava, Slovensko</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Produkty</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Spoločnosť</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Právne informácie</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Cryps. Všetky práva vyhradené.
          </p>
        </div>
      </div>
    </footer>
  )
}
