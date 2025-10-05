export interface ApiStats {
  active_markets: number
  recent_events: number
}

export interface MarketEvent {
  id: number
  market_id: string
  market_question: string
  event_type: string
  price_before: number
  price_after: number
  price_change_pct: number
  volume_24h: number
  detected_at: string
}

export interface Trade {
  id: number
  strategy: string
  market_id: string
  market_question: string
  side: string
  entry_price: number
  exit_price?: number
  quantity: number
  pnl?: number
  status: string
  opened_at: string
  closed_at?: string
}

async function fetchAPI<T>(endpoint: string): Promise<T> {
  const response = await fetch(endpoint)

  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`)
  }

  return response.json()
}

export async function getStats(): Promise<ApiStats> {
  return fetchAPI<ApiStats>("/api/stats")
}

export async function getMarketEvents(hours = 24, limit = 100): Promise<MarketEvent[]> {
  return fetchAPI<MarketEvent[]>(`/api/market-events?hours=${hours}&limit=${limit}`)
}

export async function getTrades(): Promise<Trade[]> {
  return fetchAPI<Trade[]>("/api/trades")
}
