export interface DashboardMetrics {
  totalPositionsOpen: number
  todayPnL: number
  winRate: number
  activeStrategies: number
}

export interface RecentTrade {
  id: string
  timestamp: string
  strategy: string
  market: string
  entryPrice: number
  currentPrice: number
  pnl: number
  status: "open" | "closed"
}

export interface StrategyPerformance {
  name: string
  winRate: number
  totalPnL: number
  totalTrades: number
  activePositions: number
}

export interface MarketEvent {
  id: string
  timestamp: string
  type: "price_jump" | "volume_spike" | "new_position" | "closed_position"
  market: string
  description: string
}

// Mock data generators
export function getDashboardMetrics(): DashboardMetrics {
  return {
    totalPositionsOpen: 47,
    todayPnL: 342.56,
    winRate: 62.3,
    activeStrategies: 5,
  }
}

export function getRecentTrades(): RecentTrade[] {
  return [
    {
      id: "1",
      timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
      strategy: "Momentum",
      market: "Bitcoin reaches $100k by Feb 2025?",
      entryPrice: 0.42,
      currentPrice: 0.48,
      pnl: 124.5,
      status: "open",
    },
    {
      id: "2",
      timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
      strategy: "Mean Reversion",
      market: "Fed Rate Cut in March 2025?",
      entryPrice: 0.78,
      currentPrice: 0.74,
      pnl: 156.3,
      status: "open",
    },
    {
      id: "3",
      timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
      strategy: "Volume Spike",
      market: "Major Tech Layoffs This Week?",
      entryPrice: 0.38,
      currentPrice: 0.44,
      pnl: 198.4,
      status: "open",
    },
    {
      id: "4",
      timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
      strategy: "Arbitrage",
      market: "S&P 500 Above 5000 by End of January?",
      entryPrice: 0.51,
      currentPrice: 0.52,
      pnl: 34.2,
      status: "open",
    },
    {
      id: "5",
      timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
      strategy: "Contrarian",
      market: "Recession Declared in Q1 2025?",
      entryPrice: 0.15,
      currentPrice: 0.18,
      pnl: 112.5,
      status: "open",
    },
    {
      id: "6",
      timestamp: new Date(Date.now() - 1000 * 60 * 300).toISOString(),
      strategy: "Momentum",
      market: "Tesla Stock Above $300 by End of Q1?",
      entryPrice: 0.55,
      currentPrice: 0.52,
      pnl: -67.8,
      status: "closed",
    },
    {
      id: "7",
      timestamp: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
      strategy: "Mean Reversion",
      market: "Apple Revenue Beats Estimates Q1?",
      entryPrice: 0.62,
      currentPrice: 0.65,
      pnl: 78.9,
      status: "closed",
    },
    {
      id: "8",
      timestamp: new Date(Date.now() - 1000 * 60 * 420).toISOString(),
      strategy: "Volume Spike",
      market: "Inflation Rate Above 3% in January?",
      entryPrice: 0.67,
      currentPrice: 0.71,
      pnl: 89.2,
      status: "closed",
    },
  ]
}

export function getStrategyPerformance(): StrategyPerformance[] {
  return [
    {
      name: "Momentum",
      winRate: 64.5,
      totalPnL: 2847.32,
      totalTrades: 156,
      activePositions: 8,
    },
    {
      name: "Mean Reversion",
      winRate: 58.3,
      totalPnL: 1923.45,
      totalTrades: 203,
      activePositions: 12,
    },
    {
      name: "Arbitrage",
      winRate: 92.1,
      totalPnL: 1456.78,
      totalTrades: 89,
      activePositions: 3,
    },
    {
      name: "Volume Spike",
      winRate: 61.2,
      totalPnL: 2134.56,
      totalTrades: 178,
      activePositions: 15,
    },
    {
      name: "Contrarian",
      winRate: 55.8,
      totalPnL: 1678.23,
      totalTrades: 134,
      activePositions: 9,
    },
  ]
}

export function getMarketEvents(): MarketEvent[] {
  return [
    {
      id: "1",
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      type: "volume_spike",
      market: "Bitcoin reaches $100k by Feb 2025?",
      description: "Volume increased 340% in last hour",
    },
    {
      id: "2",
      timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
      type: "new_position",
      market: "Fed Rate Cut in March 2025?",
      description: "Momentum strategy opened position at 0.78",
    },
    {
      id: "3",
      timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
      type: "price_jump",
      market: "Major Tech Layoffs This Week?",
      description: "Price jumped from 0.32 to 0.44 (+37.5%)",
    },
    {
      id: "4",
      timestamp: new Date(Date.now() - 1000 * 60 * 38).toISOString(),
      type: "closed_position",
      market: "Tesla Stock Above $300 by End of Q1?",
      description: "Mean Reversion closed with -$67.80 P&L",
    },
    {
      id: "5",
      timestamp: new Date(Date.now() - 1000 * 60 * 52).toISOString(),
      type: "volume_spike",
      market: "Apple Revenue Beats Estimates Q1?",
      description: "Volume increased 280% in last hour",
    },
  ]
}

export function getCumulativePnLData() {
  const data = []
  let cumulative = 0

  for (let i = 0; i < 30; i++) {
    const change = (Math.random() - 0.35) * 200
    cumulative += change
    data.push({
      day: i + 1,
      pnl: cumulative,
    })
  }

  return data
}
