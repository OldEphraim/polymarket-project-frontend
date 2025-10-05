import { NextResponse } from "next/server"

const API_BASE_URL = process.env.API_BASE_URL || "http://3.142.146.125:8080"
const API_KEY = process.env.API_KEY || "32648e068c8a39031601c07f2ff2f518f953128b6153a7db84052c15da3cb09b"

export async function GET() {
  try {
    console.log("[v0] Fetching from:", `${API_BASE_URL}/api/stats`)
    console.log("[v0] Using API key:", API_KEY.substring(0, 10) + "...")

    const response = await fetch(`${API_BASE_URL}/api/stats`, {
      headers: {
        "X-API-Key": API_KEY,
      },
      cache: "no-store",
    })

    console.log("[v0] Response status:", response.status)
    console.log("[v0] Response headers:", Object.fromEntries(response.headers.entries()))

    const text = await response.text()
    console.log("[v0] Response body:", text)

    if (!response.ok) {
      return NextResponse.json({ error: `API error: ${response.statusText}`, body: text }, { status: response.status })
    }

    // Try to parse as JSON
    try {
      const data = JSON.parse(text)
      return NextResponse.json(data)
    } catch (parseError) {
      console.error("[v0] JSON parse error:", parseError)
      return NextResponse.json({ error: "Invalid JSON response", body: text }, { status: 500 })
    }
  } catch (error) {
    console.error("[v0] Error fetching stats:", error)
    return NextResponse.json({ error: "Failed to fetch stats", details: String(error) }, { status: 500 })
  }
}
