"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get("orderId")

  return (
    <div className="container py-16">
      <Card className="max-w-2xl mx-auto p-12 text-center">
        <div className="mb-6 flex justify-center">
          <div className="rounded-full bg-green-100 dark:bg-green-900 p-4">
            <CheckCircle className="h-16 w-16 text-green-600 dark:text-green-400" />
          </div>
        </div>

        <h1 className="text-4xl font-bold mb-4">Order Placed Successfully!</h1>
        
        <p className="text-lg text-muted-foreground mb-2">
          Thank you for your purchase!
        </p>
        
        {orderId && (
          <p className="text-sm text-muted-foreground mb-8">
            Order ID: <span className="font-mono font-semibold">{orderId}</span>
          </p>
        )}

        <div className="space-y-4 mb-8">
          <p className="text-muted-foreground">
            We have received your order and will process it shortly. You will receive a confirmation email with your order details and tracking information.
          </p>
        </div>

        <div className="flex gap-4 justify-center">
          <Link href="/profile">
            <Button size="lg">View Orders</Button>
          </Link>
          <Link href="/shop">
            <Button size="lg" variant="outline">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}
