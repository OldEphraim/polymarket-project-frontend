import { NextResponse } from "next/server"

const API_BASE_URL = process.env.API_BASE_URL || "http://3.142.146.125:8080"
const API_KEY = process.env.API_KEY || "32648e068c8a39031601c07f2ff2f518f953128b6153a7db84052c15da3cb09b"

export async function GET() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/trades`, {
      headers: {
        "X-API-Key": API_KEY,
      },
      cache: "no-store",
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`)
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("[v0] Error fetching trades:", error)
    return NextResponse.json({ error: "Failed to fetch trades" }, { status: 500 })
  }
}
