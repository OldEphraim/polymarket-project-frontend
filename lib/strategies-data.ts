export interface Strategy {
  id: string
  name: string
  slug: string
  description: string
  detailedDescription: string
  winRate: number
  totalPnL: number
  totalTrades: number
  activePositions: number
  bestConditions: string[]
  recentTrades: Trade[]
}

export interface Trade {
  id: string
  timestamp: string
  market: string
  entryPrice: number
  currentPrice: number
  pnl: number
  status: "open" | "closed"
}

// Strategy configuration (not mock data - this is actual strategy metadata)
export const strategies: Strategy[] = [
  {
    id: "1",
    name: "Momentum Strategy",
    slug: "momentum",
    description: "Rides price movements when markets show strong directional momentum",
    detailedDescription:
      "The Momentum Strategy enters positions when The Gatherer detects significant price jumps (>5% moves) with accompanying volume. It assumes that strong directional movement often continues in the short term, especially in news-driven markets. The strategy holds positions for a configured period (typically 30 minutes) before exiting, capturing the momentum wave without overstaying.",
    winRate: 0,
    totalPnL: 0,
    totalTrades: 0,
    activePositions: 0,
    bestConditions: [
      "News-driven markets with rapid information incorporation",
      "Sports markets during live games with score changes",
      "Election markets responding to polls or debates",
    ],
    recentTrades: [],
  },
  {
    id: "2",
    name: "Mean Reversion Strategy",
    slug: "mean-reversion",
    description: "Bets against extreme prices, expecting reversion toward fair value",
    detailedDescription:
      "Mean Reversion Strategy identifies markets where prices have moved to extremes (far from 0.5 probability). It assumes that extreme prices often represent overreactions that will correct over time. The strategy enters positions betting against the extreme, holding for longer periods (typically 2 hours) to allow the market to stabilize and revert toward the mean.",
    winRate: 0,
    totalPnL: 0,
    totalTrades: 0,
    activePositions: 0,
    bestConditions: [
      "Long-term predictions with temporary sentiment swings",
      "Markets overreacting to rumors or unconfirmed news",
      "Low-volume markets with exaggerated price movements",
    ],
    recentTrades: [],
  },
]

export function getStrategyBySlug(slug: string): Strategy | undefined {
  return strategies.find((s) => s.slug === slug)
}
