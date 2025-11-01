import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

export async function POST(request: Request) {
  try {
    const { name, email, phone, subject, message } = await request.json()

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      )
    }

    await prisma.contact.create({
      data: {
        name,
        email,
        phone: phone || "",
        subject: subject || "",
        message,
        status: "new",
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Contact POST error:", error)
    return NextResponse.json(
      { error: "Failed to submit contact form" },
      { status: 500 }
    )
  }
}
