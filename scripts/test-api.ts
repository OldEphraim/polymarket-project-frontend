// API Endpoint Testing Script
// Tests all endpoints from the Go backend and reports results

const API_BASE_URL = process.env.API_BASE_URL || "http://3.142.146.125:8080"
const API_KEY = process.env.API_KEY || "32648e068c8a39031601c07f2ff2f518f953128b6153a7db84052c15da3cb09b"

interface TestResult {
  endpoint: string
  method: string
  params?: string
  status: "SUCCESS" | "FAILED" | "ERROR"
  statusCode?: number
  data?: any
  error?: string
  responseTime?: number
}

const results: TestResult[] = []

async function testEndpoint(endpoint: string, params: Record<string, string> = {}): Promise<TestResult> {
  const queryString = new URLSearchParams(params).toString()
  const url = `${API_BASE_URL}${endpoint}${queryString ? `?${queryString}` : ""}`

  const startTime = Date.now()

  try {
    console.log(`\n🔍 Testing: ${endpoint}${queryString ? `?${queryString}` : ""}`)

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "X-API-Key": API_KEY,
        "Content-Type": "application/json",
      },
    })

    const responseTime = Date.now() - startTime
    const contentType = response.headers.get("content-type")

    let data
    let error

    if (contentType?.includes("application/json")) {
      data = await response.json()
    } else {
      const text = await response.text()
      if (response.ok) {
        data = text
      } else {
        error = text
      }
    }

    const result: TestResult = {
      endpoint,
      method: "GET",
      params: queryString || undefined,
      status: response.ok ? "SUCCESS" : "FAILED",
      statusCode: response.status,
      data: response.ok ? data : undefined,
      error: !response.ok ? error || `HTTP ${response.status}` : undefined,
      responseTime,
    }

    if (response.ok) {
      console.log(`✅ SUCCESS (${responseTime}ms)`)
      console.log("Response:", JSON.stringify(data, null, 2))
    } else {
      console.log(`❌ FAILED (${response.status})`)
      console.log("Error:", error || `HTTP ${response.status}`)
    }

    return result
  } catch (err) {
    const responseTime = Date.now() - startTime
    const errorMessage = err instanceof Error ? err.message : String(err)

    console.log(`💥 ERROR (${responseTime}ms)`)
    console.log("Error:", errorMessage)

    return {
      endpoint,
      method: "GET",
      params: queryString || undefined,
      status: "ERROR",
      error: errorMessage,
      responseTime,
    }
  }
}

async function runTests() {
  console.log("🚀 Starting API Endpoint Tests")
  console.log(`📍 Base URL: ${API_BASE_URL}`)
  console.log(`🔑 API Key: ${API_KEY.substring(0, 10)}...`)
  console.log("=".repeat(60))

  // Test 1: Health check (no auth required)
  results.push(await testEndpoint("/health"))

  // Test 2: Stats endpoint
  results.push(await testEndpoint("/api/stats"))

  // Test 3: Trades endpoint (default params)
  results.push(await testEndpoint("/api/trades"))

  // Test 4: Trades endpoint with pagination
  results.push(await testEndpoint("/api/trades", { limit: "10", offset: "0" }))

  // Test 5: Market events (default - 1 hour)
  results.push(await testEndpoint("/api/market-events"))

  // Test 6: Market events (24 hours, 100 limit)
  results.push(await testEndpoint("/api/market-events", { hours: "24", limit: "100" }))

  // Test 7: Market events (1 hour, 50 limit)
  results.push(await testEndpoint("/api/market-events", { hours: "1", limit: "50" }))

  // Test 8: Strategy performance
  results.push(await testEndpoint("/api/strategy-performance"))

  // Generate summary report
  console.log("\n" + "=".repeat(60))
  console.log("📊 TEST SUMMARY REPORT")
  console.log("=".repeat(60))

  const successful = results.filter((r) => r.status === "SUCCESS").length
  const failed = results.filter((r) => r.status === "FAILED").length
  const errors = results.filter((r) => r.status === "ERROR").length

  console.log(`\n✅ Successful: ${successful}`)
  console.log(`❌ Failed: ${failed}`)
  console.log(`💥 Errors: ${errors}`)
  console.log(`📈 Total Tests: ${results.length}`)

  // Detailed results
  console.log("\n" + "=".repeat(60))
  console.log("📋 DETAILED RESULTS")
  console.log("=".repeat(60))

  results.forEach((result, index) => {
    console.log(`\n${index + 1}. ${result.endpoint}${result.params ? `?${result.params}` : ""}`)
    console.log(`   Status: ${result.status}`)
    console.log(`   HTTP Code: ${result.statusCode || "N/A"}`)
    console.log(`   Response Time: ${result.responseTime}ms`)

    if (result.status === "SUCCESS" && result.data) {
      // Show data summary
      if (typeof result.data === "object") {
        const keys = Object.keys(result.data)
        console.log(`   Data Keys: ${keys.join(", ")}`)

        // Show array lengths if present
        keys.forEach((key) => {
          if (Array.isArray(result.data[key])) {
            console.log(`   - ${key}: ${result.data[key].length} items`)
          }
        })
      }
    } else if (result.error) {
      console.log(`   Error: ${result.error}`)
    }
  })

  // Recommendations
  console.log("\n" + "=".repeat(60))
  console.log("💡 RECOMMENDATIONS")
  console.log("=".repeat(60))

  const statsResult = results.find((r) => r.endpoint === "/api/stats")
  if (statsResult?.status === "SUCCESS") {
    console.log("\n✅ /api/stats is working - Use this for dashboard stats")
  }

  const eventsResult = results.find((r) => r.endpoint === "/api/market-events" && !r.params)
  if (eventsResult?.status === "SUCCESS") {
    console.log("✅ /api/market-events is working - Use this for live market feed")
  }

  const tradesResult = results.find((r) => r.endpoint === "/api/trades" && !r.params)
  if (tradesResult?.status === "SUCCESS") {
    const hasData = tradesResult.data?.trades?.length > 0
    if (hasData) {
      console.log("✅ /api/trades is working with data - Use this for positions table")
    } else {
      console.log("⚠️  /api/trades works but returns empty - No positions yet")
    }
  }

  const perfResult = results.find((r) => r.endpoint === "/api/strategy-performance")
  if (perfResult?.status === "SUCCESS") {
    console.log("✅ /api/strategy-performance is working - Use this for strategy comparison")
  }

  console.log("\n" + "=".repeat(60))
  console.log("✨ Testing Complete!")
  console.log("=".repeat(60))
}

// Run the tests
runTests().catch(console.error)
