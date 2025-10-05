import { NextResponse } from "next/server"

export async function GET() {
  try {
    const response = await fetch(`${process.env.API_BASE_URL}/api/strategy-performance`, {
      headers: {
        "X-API-Key": process.env.API_KEY || "",
      },
    })

    if (!response.ok) {
      const text = await response.text()
      console.error("[v0] Strategy performance API error:", response.status, text)
      return NextResponse.json({ error: "Failed to fetch strategy performance" }, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("[v0] Strategy performance fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
