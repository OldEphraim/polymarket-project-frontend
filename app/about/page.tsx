import Link from "next/link"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <section className="container mx-auto px-4 py-16">
        <div className="mb-12 max-w-3xl">
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground">About This Project</h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            A solo experiment in automated prediction market trading. Built on transparency, empirical testing, and the
            belief that sharing what I learn helps everyone.
          </p>
        </div>

        <div className="mb-12 rounded-lg bg-accent p-8 border border-border max-w-3xl">
          <h2 className="mb-4 font-mono font-semibold text-foreground">Why I Built This</h2>
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p>
              Prediction markets like Polymarket fascinate me because they're transparent, event-driven, and have clear
              resolution criteria. Unlike traditional markets, you can actually verify whether your predictions were
              right or wrong.
            </p>
            <p>
              Rather than assume which trading strategies will work, I'm testing multiple approaches simultaneously and
              letting the data guide my decisions. Every trade is tracked, every strategy is measured, and all results
              will be publicly available.
            </p>
            <p>
              This is a learning project. I'm not claiming to have figured anything out yet - I'm documenting the
              journey of discovering what works and what doesn't. If others find it useful or want to contribute ideas,
              that's a bonus.
            </p>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-foreground">How It Works</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg bg-muted p-6 border border-border">
              <h3 className="mb-2 font-mono font-semibold text-foreground">
                <span className="mr-2">⚡</span>The Gatherer
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                A Go service that continuously scans all 11,000+ Polymarket markets every 30 seconds. Detects price
                jumps, volume spikes, and liquidity shifts, storing everything in PostgreSQL.
              </p>
            </div>

            <div className="rounded-lg bg-muted p-6 border border-border">
              <h3 className="mb-2 font-mono font-semibold text-foreground">
                <span className="mr-2">💻</span>Strategy Framework
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Go-based strategies that subscribe to events from The Gatherer. Currently testing Momentum (rides price
                movements) and Mean Reversion (bets against extremes).
              </p>
            </div>

            <div className="rounded-lg bg-muted p-6 border border-border">
              <h3 className="mb-2 font-mono font-semibold text-foreground">
                <span className="mr-2">🎯</span>Paper Trading
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                All positions are simulated with unlimited virtual funds. Tracks P&L, win rates, and performance metrics
                to identify what works before risking real money.
              </p>
            </div>

            <div className="rounded-lg bg-muted p-6 border border-border">
              <h3 className="mb-2 font-mono font-semibold text-foreground">
                <span className="mr-2">🗄️</span>PostgreSQL Database
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Hosted on EC2, storing market scans, detected events, trading signals, and all position data. Acts as
                the central hub connecting The Gatherer to strategies.
              </p>
            </div>

            <div className="rounded-lg bg-muted p-6 border border-border">
              <h3 className="mb-2 font-mono font-semibold text-foreground">
                <span className="mr-2">📊</span>Next.js Dashboard
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                This website - built with Next.js, TypeScript, and Recharts. Connects directly to the PostgreSQL
                database to show live trading activity and performance.
              </p>
            </div>

            <div className="rounded-lg bg-muted p-6 border border-border">
              <h3 className="mb-2 font-mono font-semibold text-foreground">
                <span className="mr-2">🐳</span>Docker Orchestration
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Docker Compose manages PostgreSQL and the application on an EC2 t3.small instance. Simple deployment
                with environment-based configuration.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-12 rounded-lg bg-secondary p-8 border border-border max-w-3xl">
          <h2 className="mb-6 font-mono font-semibold text-foreground text-xl">What's Next</h2>
          <div className="space-y-6 text-sm">
            <div className="flex gap-4">
              <div className="flex-shrink-0 font-mono font-bold text-primary">1.</div>
              <div>
                <h3 className="mb-1 font-mono font-semibold text-foreground">Complete 48-Hour Test</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Run Momentum and Mean Reversion strategies simultaneously for 48 hours. Analyze which markets favor
                  which approach and refine thresholds based on results.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 font-mono font-bold text-primary">2.</div>
              <div>
                <h3 className="mb-1 font-mono font-semibold text-foreground">Add More Strategies</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Develop additional strategies based on learnings: arbitrage detection, volume spike trading, and
                  sentiment analysis using social signals.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 font-mono font-bold text-primary">3.</div>
              <div>
                <h3 className="mb-1 font-mono font-semibold text-foreground">Portfolio-Level Risk Controls</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Implement position sizing, stop-loss mechanisms, and portfolio-level risk management to prevent any
                  single strategy from causing excessive losses.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 font-mono font-bold text-muted-foreground">4.</div>
              <div>
                <h3 className="mb-1 font-mono font-semibold text-foreground">Real Money Testing</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Once paper trading proves successful, transition to small real-money positions to validate strategies
                  in live market conditions.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 font-mono font-bold text-muted-foreground">5.</div>
              <div>
                <h3 className="mb-1 font-mono font-semibold text-foreground">Community & Open Source</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Share code publicly, write detailed blog posts about strategy development, and welcome ideas and
                  feedback from others interested in prediction markets.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-accent p-8 border border-border text-center max-w-3xl mx-auto">
          <h2 className="mb-4 font-mono font-semibold text-foreground text-xl">Follow Along & Share Ideas</h2>
          <p className="mb-6 text-sm text-muted-foreground leading-relaxed">
            This is a solo project, but I welcome commentary, ideas, and feedback. The code will be openly visible, and
            I hope sharing this journey helps others interested in prediction markets.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <Link
              href="https://github.com"
              className="font-mono text-primary underline decoration-2 underline-offset-4 hover:text-primary/80"
            >
              GitHub (Coming Soon)
            </Link>
            <Link
              href="https://twitter.com"
              className="font-mono text-primary underline decoration-2 underline-offset-4 hover:text-primary/80"
            >
              Twitter (Coming Soon)
            </Link>
            <Link
              href="https://discord.com"
              className="font-mono text-primary underline decoration-2 underline-offset-4 hover:text-primary/80"
            >
              Discord (Coming Soon)
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
