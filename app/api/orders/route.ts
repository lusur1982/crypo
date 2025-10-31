import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function POST(request: Request) {
  try {
    const session = await auth()
    const data = await request.json()

    const {
      items,
      total,
      paymentMethod,
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      shippingCity,
      shippingZip,
      shippingCountry,
    } = data

    // Validácia
    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: "Košík je prázdny" },
        { status: 400 }
      )
    }

    // Vytvorenie objednávky
    const order = await prisma.order.create({
      data: {
        userId: session?.user?.id,
        total,
        paymentMethod,
        paymentStatus: "unpaid",
        status: "pending",
        customerName,
        customerEmail,
        customerPhone,
        shippingAddress,
        shippingCity,
        shippingZip,
        shippingCountry,
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    })

    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    console.error("Error creating order:", error)
    return NextResponse.json(
      { error: "Chyba pri vytváraní objednávky" },
      { status: 500 }
    )
  }
}

export async function GET(request: Request) {
  try {
    const session = await auth()
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const orders = await prisma.order.findMany({
      where: {
        userId: session.user.id,
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    return NextResponse.json(orders)
  } catch (error) {
    console.error("Error fetching orders:", error)
    return NextResponse.json(
      { error: "Chyba pri načítaní objednávok" },
      { status: 500 }
    )
  }
}
