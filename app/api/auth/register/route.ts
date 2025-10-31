import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import prisma from "@/lib/prisma"

export async function POST(request: Request) {
  try {
    const { name, email, username, password } = await request.json()

    // Validácia
    if (!email || !username || !password) {
      return NextResponse.json(
        { error: "Všetky povinné polia musia byť vyplnené" },
        { status: 400 }
      )
    }

    // Kontrola či email už existuje
    const existingEmail = await prisma.user.findUnique({
      where: { email },
    })

    if (existingEmail) {
      return NextResponse.json(
        { error: "Email už je registrovaný" },
        { status: 400 }
      )
    }

    // Kontrola či username už existuje
    const existingUsername = await prisma.user.findUnique({
      where: { username },
    })

    if (existingUsername) {
      return NextResponse.json(
        { error: "Používateľské meno už je obsadené" },
        { status: 400 }
      )
    }

    // Hash hesla
    const hashedPassword = await bcrypt.hash(password, 10)

    // Vytvorenie používateľa
    const user = await prisma.user.create({
      data: {
        name,
        email,
        username,
        password: hashedPassword,
        role: "user",
      },
      select: {
        id: true,
        name: true,
        email: true,
        username: true,
        role: true,
      },
    })

    return NextResponse.json(
      { message: "Používateľ úspešne vytvorený", user },
      { status: 201 }
    )
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json(
      { error: "Chyba pri registrácii" },
      { status: 500 }
    )
  }
}
