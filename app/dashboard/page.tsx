import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Activity, Target, Award, Zap } from "lucide-react"
import { getDashboardMetrics, getRecentTrades, getStrategyPerformance, getMarketEvents } from "@/lib/dashboard-data"
import { DashboardChart } from "@/components/dashboard-chart"
import { formatDistanceToNow } from "date-fns"

export default function DashboardPage() {
  const metrics = getDashboardMetrics()
  const recentTrades = getRecentTrades()
  const strategyPerformance = getStrategyPerformance()
  const marketEvents = getMarketEvents()

  return (
    <main className="min-h-screen">
      <section className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2 text-3xl font-bold tracking-tight">Live Dashboard</h1>
            <p className="text-muted-foreground">Real-time trading activity and performance metrics</p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2">
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-mono text-primary">Live</span>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Positions Open</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="font-mono text-3xl font-bold text-primary">{metrics.totalPositionsOpen}</div>
              <p className="mt-1 text-xs text-muted-foreground">Across all strategies</p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Today's P&L</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div
                className={`font-mono text-3xl font-bold ${
                  metrics.todayPnL >= 0 ? "text-chart-2" : "text-destructive"
                }`}
              >
                {metrics.todayPnL >= 0 ? "+" : ""}${metrics.todayPnL.toFixed(2)}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">Last 24 hours</p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Win Rate</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="font-mono text-3xl font-bold">{metrics.winRate}%</div>
              <p className="mt-1 text-xs text-muted-foreground">All-time average</p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Strategies</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="font-mono text-3xl font-bold">{metrics.activeStrategies}</div>
              <p className="mt-1 text-xs text-muted-foreground">Currently running</p>
            </CardContent>
          </Card>
        </div>

        {/* Performance Chart */}
        <Card className="mb-8 border-border bg-card">
          <CardHeader>
            <CardTitle>Cumulative P&L Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <DashboardChart />
          </CardContent>
        </Card>

        <div className="mb-8 grid gap-8 lg:grid-cols-3">
          {/* Recent Trades */}
          <Card className="border-border bg-card lg:col-span-2">
            <CardHeader>
              <CardTitle>Recent Trades</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="pb-3 text-left text-xs font-medium text-muted-foreground">Time</th>
                      <th className="pb-3 text-left text-xs font-medium text-muted-foreground">Strategy</th>
                      <th className="pb-3 text-left text-xs font-medium text-muted-foreground">Market</th>
                      <th className="pb-3 text-right text-xs font-medium text-muted-foreground">Entry</th>
                      <th className="pb-3 text-right text-xs font-medium text-muted-foreground">Current</th>
                      <th className="pb-3 text-right text-xs font-medium text-muted-foreground">P&L</th>
                      <th className="pb-3 text-center text-xs font-medium text-muted-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentTrades.map((trade) => (
                      <tr key={trade.id} className="border-b border-border/50">
                        <td className="py-3 text-xs font-mono text-muted-foreground">
                          {formatDistanceToNow(new Date(trade.timestamp), { addSuffix: true })}
                        </td>
                        <td className="py-3 text-xs">{trade.strategy}</td>
                        <td className="py-3 text-xs max-w-[200px] truncate">{trade.market}</td>
                        <td className="py-3 text-right font-mono text-xs">{trade.entryPrice.toFixed(2)}</td>
                        <td className="py-3 text-right font-mono text-xs">{trade.currentPrice.toFixed(2)}</td>
                        <td
                          className={`py-3 text-right font-mono text-xs font-semibold ${
                            trade.pnl >= 0 ? "text-chart-2" : "text-destructive"
                          }`}
                        >
                          {trade.pnl >= 0 ? "+" : ""}${trade.pnl.toFixed(2)}
                        </td>
                        <td className="py-3 text-center">
                          <Badge
                            variant={trade.status === "open" ? "default" : "secondary"}
                            className="font-mono text-xs"
                          >
                            {trade.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Market Events Feed */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Market Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {marketEvents.map((event) => (
                  <div key={event.id} className="flex gap-3">
                    <div className="flex-shrink-0">
                      {event.type === "volume_spike" && (
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10">
                          <Zap className="h-4 w-4 text-accent" />
                        </div>
                      )}
                      {event.type === "price_jump" && (
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                          <TrendingUp className="h-4 w-4 text-primary" />
                        </div>
                      )}
                      {event.type === "new_position" && (
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-chart-2/10">
                          <Activity className="h-4 w-4 text-chart-2" />
                        </div>
                      )}
                      {event.type === "closed_position" && (
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                          <Target className="h-4 w-4 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{event.market}</p>
                      <p className="text-xs text-muted-foreground">{event.description}</p>
                      <p className="mt-1 text-xs font-mono text-muted-foreground">
                        {formatDistanceToNow(new Date(event.timestamp), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Strategy Comparison */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Strategy Performance Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Strategy</th>
                    <th className="pb-3 text-right text-sm font-medium text-muted-foreground">Win Rate</th>
                    <th className="pb-3 text-right text-sm font-medium text-muted-foreground">Total P&L</th>
                    <th className="pb-3 text-right text-sm font-medium text-muted-foreground">Total Trades</th>
                    <th className="pb-3 text-right text-sm font-medium text-muted-foreground">Active Positions</th>
                  </tr>
                </thead>
                <tbody>
                  {strategyPerformance.map((strategy) => (
                    <tr key={strategy.name} className="border-b border-border/50">
                      <td className="py-4 text-sm font-medium">{strategy.name}</td>
                      <td className="py-4 text-right">
                        <Badge variant={strategy.winRate >= 60 ? "default" : "secondary"} className="font-mono">
                          {strategy.winRate}%
                        </Badge>
                      </td>
                      <td
                        className={`py-4 text-right font-mono text-sm font-semibold ${
                          strategy.totalPnL >= 0 ? "text-chart-2" : "text-destructive"
                        }`}
                      >
                        {strategy.totalPnL >= 0 ? "+" : ""}${strategy.totalPnL.toFixed(2)}
                      </td>
                      <td className="py-4 text-right font-mono text-sm">{strategy.totalTrades}</td>
                      <td className="py-4 text-right font-mono text-sm text-primary">{strategy.activePositions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  )
}
