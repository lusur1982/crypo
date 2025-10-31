import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import prisma from "@/lib/prisma"

// GET user profile
export async function GET(request: Request) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        name: true,
        email: true,
        phone: true,
        address: true,
        city: true,
        zipCode: true,
        country: true,
      },
    })

    return NextResponse.json(user)
  } catch (error) {
    console.error("Error fetching user profile:", error)
    return NextResponse.json({ error: "Chyba pri načítaní profilu" }, { status: 500 })
  }
}

// PATCH user profile
export async function PATCH(request: Request) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const data = await request.json()
    
    const user = await prisma.user.update({
      where: { id: session.user.id },
      data: {
        name: data.name,
        phone: data.phone,
        address: data.address,
        city: data.city,
        zipCode: data.zipCode,
        country: data.country,
      },
      select: {
        name: true,
        email: true,
        phone: true,
        address: true,
        city: true,
        zipCode: true,
        country: true,
      },
    })

    return NextResponse.json(user)
  } catch (error) {
    console.error("Error updating user profile:", error)
    return NextResponse.json({ error: "Chyba pri aktualizácii profilu" }, { status: 500 })
  }
}
