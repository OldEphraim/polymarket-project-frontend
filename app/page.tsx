"use client"

import Link from "next/link"
import useSWR from "swr"
import { getStats, getMarketEvents } from "@/lib/api-client"

export default function HomePage() {
  const { data: stats } = useSWR("stats", getStats, {
    refreshInterval: 30000, // Refresh every 30 seconds
  })

  const { data: events } = useSWR("market-events", () => getMarketEvents(1, 5), {
    refreshInterval: 30000,
  })

  return (
    <main className="min-h-screen">
      <section className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 rounded-lg bg-accent p-8 border border-border">
            <div className="mb-4 flex items-center gap-2 text-sm text-accent-foreground">
              <span className="text-xl">🔬</span>
              <span className="font-mono font-semibold">New: Solo Polymarket Trading Experiment</span>
            </div>

            <p className="mb-4 text-accent-foreground leading-relaxed">
              One person testing empirical trading strategies on 11,000+ prediction markets. All code is open, all
              results are tracked, and the goal is to learn what actually works.
            </p>

            <p className="mb-6 text-accent-foreground leading-relaxed">
              Currently paper trading Momentum and Mean Reversion strategies. The Gatherer scans markets every 30
              seconds, detecting price jumps and volume spikes. Everything is stored in PostgreSQL for analysis.
            </p>

            <div className="flex items-center gap-4">
              <Link
                href="/strategies"
                className="inline-flex items-center gap-1 text-sm font-mono text-primary underline decoration-2 underline-offset-4 hover:text-primary/80"
              >
                <span className="text-base">👉</span>
                View Active Strategies
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 text-sm font-mono text-primary underline decoration-2 underline-offset-4 hover:text-primary/80"
              >
                Read the Blog
              </Link>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-4 mb-8">
            <div className="rounded-lg bg-secondary p-6 border border-border">
              <div className="mb-1 font-mono text-3xl font-bold text-foreground">
                {stats?.active_markets.toLocaleString() || "—"}
              </div>
              <div className="text-sm text-muted-foreground">Active Markets Monitored</div>
            </div>
            <div className="rounded-lg bg-secondary p-6 border border-border">
              <div className="mb-1 font-mono text-3xl font-bold text-foreground">30s</div>
              <div className="text-sm text-muted-foreground">Scan Interval</div>
            </div>
            <div className="rounded-lg bg-secondary p-6 border border-border">
              <div className="mb-1 font-mono text-3xl font-bold text-foreground">2</div>
              <div className="text-sm text-muted-foreground">Strategies Testing</div>
            </div>
            <div className="rounded-lg bg-secondary p-6 border border-border">
              <div className="mb-1 font-mono text-3xl font-bold text-foreground">
                {stats?.events_24h.toLocaleString() || "—"}
              </div>
              <div className="text-sm text-muted-foreground">Events Last 24h</div>
            </div>
          </div>

          {events && events.length > 0 && (
            <div className="mb-8 rounded-lg bg-muted p-6 border border-border">
              <h3 className="mb-4 font-mono font-semibold text-foreground">
                <span className="mr-2">⚡</span>Live Market Events
              </h3>
              <div className="space-y-2">
                {events.map((event: any, idx: number) => {
                  const change = ((event.new_value - event.old_value) / event.old_value) * 100
                  return (
                    <div key={idx} className="flex items-center justify-between gap-4 text-sm">
                      <span className="text-muted-foreground flex-1 truncate">{event.question}</span>
                      <span className="font-mono text-xs text-muted-foreground whitespace-nowrap">
                        {event.event_type.replace("_", " ")}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground whitespace-nowrap">
                        {event.old_value.toFixed(2)} → {event.new_value.toFixed(2)}
                      </span>
                      <span
                        className={`font-mono text-xs font-semibold whitespace-nowrap ${
                          change >= 0 ? "text-chart-2" : "text-destructive"
                        }`}
                      >
                        {change >= 0 ? "+" : ""}
                        {change.toFixed(1)}%
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          <div className="space-y-4">
            <div className="rounded-lg bg-muted p-6 border border-border">
              <h3 className="mb-2 font-mono font-semibold text-foreground">
                <span className="mr-2">📊</span>The Gatherer
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                A Go service that continuously scans all Polymarket markets every 30 seconds. Detects price jumps,
                volume spikes, and liquidity shifts. Stores everything in PostgreSQL for strategies to consume.
              </p>
            </div>

            <div className="rounded-lg bg-muted p-6 border border-border">
              <h3 className="mb-2 font-mono font-semibold text-foreground">
                <span className="mr-2">📈</span>Multiple Strategies
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Currently testing Momentum (rides price movements) and Mean Reversion (bets against extremes). Each runs
                independently, learning which market conditions favor which approach.
              </p>
            </div>

            <div className="rounded-lg bg-muted p-6 border border-border">
              <h3 className="mb-2 font-mono font-semibold text-foreground">
                <span className="mr-2">🧪</span>Paper Trading First
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Testing with simulated funds before risking real money. All positions and P&L are tracked to identify
                what works empirically. No real money until strategies prove themselves.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
