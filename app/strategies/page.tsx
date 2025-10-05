"use client"

import Link from "next/link"
import useSWR from "swr"
import { getMarketEvents } from "@/lib/api-client"
import { strategies } from "@/lib/strategies-data"
import { formatDistanceToNow } from "date-fns"

export default function StrategiesPage() {
  const { data: events } = useSWR("market-events", () => getMarketEvents(24, 20), {
    refreshInterval: 30000, // Refresh every 30 seconds
  })

  return (
    <main className="min-h-screen">
      <section className="container mx-auto px-4 py-16">
        <div className="mb-12 max-w-3xl">
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground">Trading Strategies</h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            Empirical testing of different approaches to prediction market trading. Each strategy runs independently,
            learning which market conditions favor which approach.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {strategies.map((strategy) => (
            <Link key={strategy.id} href={`/strategies/${strategy.slug}`}>
              <div className="rounded-lg bg-accent p-6 border border-border hover:border-primary transition-colors">
                <div className="mb-4 flex items-start justify-between">
                  <h3 className="font-mono font-semibold text-lg text-foreground">{strategy.name}</h3>
                  <span className="font-mono text-sm text-muted-foreground">{strategy.winRate}% WR</span>
                </div>

                <p className="mb-6 text-sm text-muted-foreground leading-relaxed">{strategy.description}</p>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Total P&L</div>
                    <div
                      className={`font-mono font-semibold ${
                        strategy.totalPnL >= 0 ? "text-chart-2" : "text-destructive"
                      }`}
                    >
                      ${Math.abs(strategy.totalPnL).toFixed(2)}
                    </div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Trades</div>
                    <div className="font-mono font-semibold text-foreground">{strategy.totalTrades}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Active</div>
                    <div className="font-mono font-semibold text-primary">{strategy.activePositions}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Win Rate</div>
                    <div className="font-mono font-semibold text-foreground">{strategy.winRate}%</div>
                  </div>
                </div>

                <div className="mt-4 text-sm font-mono text-primary underline decoration-2 underline-offset-4">
                  View Details →
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="max-w-3xl">
          <h2 className="mb-6 text-2xl font-bold tracking-tight text-foreground">Recent Market Events</h2>
          <div className="space-y-3">
            {events && events.length > 0 ? (
              events.map((event: any, idx: number) => {
                const change = ((event.new_value - event.old_value) / event.old_value) * 100
                return (
                  <div key={idx} className="rounded-lg bg-muted p-4 border border-border">
                    <div className="mb-2 flex items-start justify-between gap-4">
                      <h4 className="font-mono text-sm font-semibold text-foreground leading-tight">
                        {event.question}
                      </h4>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {formatDistanceToNow(new Date(event.detected_at), { addSuffix: true })}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="font-mono text-muted-foreground">
                        {event.event_type.replace("_", " ").toUpperCase()}
                      </span>
                      <span className="font-mono text-muted-foreground">
                        {event.old_value.toFixed(2)} → {event.new_value.toFixed(2)}
                      </span>
                      <span className={`font-mono font-semibold ${change >= 0 ? "text-chart-2" : "text-destructive"}`}>
                        {change >= 0 ? "+" : ""}
                        {change.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                )
              })
            ) : (
              <div className="rounded-lg bg-muted p-6 border border-border text-center text-muted-foreground">
                Loading market events...
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
