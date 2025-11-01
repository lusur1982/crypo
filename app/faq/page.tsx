import prisma from "@/lib/prisma"
import { Card } from "@/components/ui/card"

export const metadata = {
  title: "FAQ | Crypo",
  description: "Frequently asked questions about cryptocurrency mining hardware and our services.",
}

async function getFAQs() {
  return await prisma.fAQ.findMany({
    where: { active: true },
    orderBy: { order: "asc" },
  })
}

export default async function FAQPage() {
  const faqs = await getFAQs()

  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold">Frequently Asked Questions</h1>
          <p className="text-xl text-muted-foreground">
            Find answers to common questions about cryptocurrency mining
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <Card key={faq.id} className="p-6">
              <h3 className="text-lg font-semibold mb-3">{faq.question}</h3>
              <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
            </Card>
          ))}

          {faqs.length === 0 && (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">No FAQs available at this time.</p>
            </Card>
          )}
        </div>

        <Card className="p-6 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
          <h3 className="text-lg font-semibold mb-2">Still have questions?</h3>
          <p className="text-muted-foreground mb-4">
            If you could not find the answer you were looking for, feel free to contact our support team.
          </p>
          <a
            href="/contact"
            className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
          >
            Contact Support
          </a>
        </Card>
      </div>
    </div>
  )
}
