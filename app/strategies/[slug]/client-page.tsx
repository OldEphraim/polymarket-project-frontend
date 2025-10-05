"use client"

import { notFound } from "next/navigation"
import Link from "next/link"
import { getStrategyBySlug } from "@/lib/strategies-data"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function ClientStrategyDetailPage({ slug }: { slug: string }) {
  const strategy = getStrategyBySlug(slug)

  if (!strategy) {
    notFound()
  }

  const { data: tradesData } = useSWR("/api/trades?limit=50", fetcher, {
    refreshInterval: 30000,
  })

  const { data: performanceData } = useSWR("/api/strategy-performance", fetcher, {
    refreshInterval: 30000,
  })

  const strategyTrades = Array.isArray(tradesData) 
    ? tradesData.filter((trade: any) => trade.strategy === strategy.slug) 
    : []

  const strategyPerformance = Array.isArray(performanceData)
    ? performanceData.find((perf: any) => perf.strategy === strategy.slug)
    : null

  const totalPnL = strategyPerformance?.total_pnl || 0
  const totalTrades = strategyPerformance?.total_trades || 0
  const activePositions = strategyPerformance?.open_positions || 0
  const winRate = strategyPerformance?.win_rate || 0

  return (
    <main className="min-h-screen">
      <section className="container mx-auto px-4 py-16">
        <Link
          href="/strategies"
          className="mb-8 inline-block text-sm font-mono text-primary underline decoration-2 underline-offset-4"
        >
          ← Back to Strategies
        </Link>

        <div className="mb-8 max-w-3xl">
          <h1 className="mb-2 text-3xl font-bold tracking-tight text-foreground">{strategy.name}</h1>
          <p className="text-base text-muted-foreground leading-relaxed">{strategy.description}</p>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-4">
          <div className="rounded-lg bg-accent p-6 border border-border">
            <div className="text-sm text-muted-foreground mb-1">Total P&L</div>
            <div className={`font-mono text-2xl font-bold ${totalPnL >= 0 ? "text-chart-2" : "text-destructive"}`}>
              ${Math.abs(totalPnL).toFixed(2)}
            </div>
          </div>

          <div className="rounded-lg bg-accent p-6 border border-border">
            <div className="text-sm text-muted-foreground mb-1">Total Trades</div>
            <div className="font-mono text-2xl font-bold text-foreground">{totalTrades}</div>
          </div>

          <div className="rounded-lg bg-accent p-6 border border-border">
            <div className="text-sm text-muted-foreground mb-1">Active Positions</div>
            <div className="font-mono text-2xl font-bold text-primary">{activePositions}</div>
          </div>

          <div className="rounded-lg bg-accent p-6 border border-border">
            <div className="text-sm text-muted-foreground mb-1">Win Rate</div>
            <div className="font-mono text-2xl font-bold text-foreground">{winRate.toFixed(1)}%</div>
          </div>
        </div>

        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg bg-muted p-6 border border-border">
            <h3 className="mb-3 font-mono font-semibold text-foreground">Strategy Logic</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{strategy.detailedDescription}</p>
          </div>

          <div className="rounded-lg bg-muted p-6 border border-border">
            <h3 className="mb-3 font-mono font-semibold text-foreground">Optimal Market Conditions</h3>
            <ul className="space-y-2">
              {strategy.bestConditions.map((condition, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
                  <span className="mt-1.5 h-1 w-1 rounded-full bg-primary flex-shrink-0" />
                  {condition}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-lg bg-secondary p-6 border border-border">
          <h2 className="mb-4 font-mono font-semibold text-foreground">Recent Trades</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-3 text-left font-mono text-xs text-muted-foreground">Time</th>
                  <th className="pb-3 text-left font-mono text-xs text-muted-foreground">Market</th>
                  <th className="pb-3 text-right font-mono text-xs text-muted-foreground">Entry</th>
                  <th className="pb-3 text-right font-mono text-xs text-muted-foreground">Exit</th>
                  <th className="pb-3 text-right font-mono text-xs text-muted-foreground">P&L</th>
                  <th className="pb-3 text-center font-mono text-xs text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {strategyTrades.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-sm text-muted-foreground">
                      No trades yet. Paper trading will begin once strategies are activated.
                    </td>
                  </tr>
                ) : (
                  strategyTrades.map((trade: any) => (
                    <tr key={trade.id} className="border-b border-border/50">
                      <td className="py-3 font-mono text-xs text-muted-foreground">
                        {new Date(trade.entry_time).toLocaleString("en-US", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                      <td className="py-3 text-xs max-w-xs text-foreground">{trade.market_id}</td>
                      <td className="py-3 text-right font-mono text-xs text-foreground">
                        {trade.entry_price.toFixed(2)}
                      </td>
                      <td className="py-3 text-right font-mono text-xs text-foreground">
                        {trade.exit_price ? trade.exit_price.toFixed(2) : "-"}
                      </td>
                      <td
                        className={`py-3 text-right font-mono text-xs font-semibold ${
                          trade.pnl >= 0 ? "text-chart-2" : "text-destructive"
                        }`}
                      >
                        {trade.pnl >= 0 ? "+" : ""}${trade.pnl.toFixed(2)}
                      </td>
                      <td className="py-3 text-center">
                        <span
                          className={`inline-block rounded px-2 py-0.5 font-mono text-xs ${
                            trade.status === "open"
                              ? "bg-primary/10 text-primary"
                              : "bg-muted-foreground/10 text-muted-foreground"
                          }`}
                        >
                          {trade.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  )
}
