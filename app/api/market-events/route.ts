import { NextResponse } from "next/server"

const API_BASE_URL = process.env.API_BASE_URL || "http://3.142.146.125:8080"
const API_KEY = process.env.API_KEY || "32648e068c8a39031601c07f2ff2f518f953128b6153a7db84052c15da3cb09b"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const hours = searchParams.get("hours") || "24"
    const limit = searchParams.get("limit") || "100"

    const url = `${API_BASE_URL}/api/market-events?hours=${hours}&limit=${limit}`
    console.log("[v0] Fetching from:", url)

    const response = await fetch(url, {
      headers: {
        "X-API-Key": API_KEY,
      },
      cache: "no-store",
    })

    console.log("[v0] Response status:", response.status)

    const text = await response.text()
    console.log("[v0] Response body preview:", text.substring(0, 200))

    if (!response.ok) {
      return NextResponse.json({ error: `API error: ${response.statusText}`, body: text }, { status: response.status })
    }

    try {
      const data = JSON.parse(text)
      return NextResponse.json(data)
    } catch (parseError) {
      console.error("[v0] JSON parse error:", parseError)
      return NextResponse.json({ error: "Invalid JSON response", body: text }, { status: 500 })
    }
  } catch (error) {
    console.error("[v0] Error fetching market events:", error)
    return NextResponse.json({ error: "Failed to fetch market events", details: String(error) }, { status: 500 })
  }
}
