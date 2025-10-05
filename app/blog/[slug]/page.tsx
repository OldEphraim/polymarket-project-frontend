import Link from "next/link"
import { notFound } from "next/navigation"

interface BlogPost {
  title: string
  date: string
  readTime: string
  category: string
  content: string
}

const blogPosts: Record<string, BlogPost> = {
  "introducing-the-gatherer": {
    title: "Introducing The Gatherer: Monitoring 11,000+ Markets",
    date: "2025-01-04",
    readTime: "8 min",
    category: "strategy",
    content: `
# The Challenge

When I started building this trading bot, I quickly realized a problem: if each strategy independently polls Polymarket's API for market data, I'd hit rate limits immediately. With 11,000+ active markets and multiple strategies running, that's potentially hundreds of API calls per minute.

# The Solution: The Gatherer

The Gatherer is a centralized Go service that continuously scans all Polymarket markets every 30 seconds. It detects three types of events:

- **Price Jumps**: Movements greater than 5% (configurable)
- **Volume Spikes**: Increases of 200% or more
- **Liquidity Shifts**: Changes of 50% or more in available liquidity

All detected events are written to PostgreSQL, where strategies can subscribe to them without making any API calls themselves.

# Architecture Benefits

This architecture has several advantages:

1. **Scalability**: I can run dozens of strategies without increasing API load
2. **Simplicity**: No need for Redis, RabbitMQ, or other message queue infrastructure
3. **Persistence**: All events are stored for historical analysis
4. **Efficiency**: Database polling is sufficient for <30 strategies

# Implementation Details

The Gatherer runs as a standalone service, continuously looping through all markets. It maintains state in the \`market_scans\` table and writes detected events to \`market_events\`. Strategies poll the events table for new opportunities.

This approach has proven reliable and efficient, handling 11,099 active markets with ease.
    `,
  },
  "momentum-vs-mean-reversion": {
    title: "Momentum vs Mean Reversion: First 48 Hours",
    date: "2025-01-03",
    readTime: "6 min",
    category: "analysis",
    content: `
# The Test

I ran both Momentum and Mean Reversion strategies simultaneously for 48 hours to see which markets favor which approach. Here's what I learned.

# Momentum Strategy Performance

The Momentum strategy performed best in:
- Sports markets during live games
- Election markets responding to debate performances
- News-driven events with rapid information flow

It struggled in:
- Low-volume markets with erratic price movements
- Long-term predictions without clear catalysts

# Mean Reversion Performance

Mean Reversion excelled in:
- Markets that overreacted to rumors
- Long-term predictions with temporary sentiment swings
- Low-volume markets with exaggerated movements

It underperformed in:
- Trending markets with sustained directional movement
- High-conviction events with clear information asymmetry

# Key Insights

The biggest lesson: **market type matters more than strategy sophistication**. A simple strategy applied to the right market beats a complex strategy in the wrong market.

Next steps: refine entry thresholds based on market category and add market classification to The Gatherer.
    `,
  },
  "why-paper-trading-first": {
    title: "Why Paper Trading First",
    date: "2025-01-02",
    readTime: "5 min",
    category: "update",
    content: `
# The Temptation

When you build a trading bot, there's a strong temptation to deploy it with real money immediately. After all, you've done the work - why not see if it pays off?

# Why I'm Resisting

Paper trading with simulated funds serves several critical purposes:

1. **Risk-Free Learning**: Identify which markets favor which strategies without financial loss
2. **Data Collection**: Build a dataset of trades to analyze patterns and refine approaches
3. **Empirical Validation**: Let results guide strategy development rather than assumptions

# What I'm Learning

Even with unlimited virtual funds, paper trading reveals important insights:
- Which market categories have the most opportunities
- How often strategies generate signals
- What hold periods work best for different market types
- Where strategies conflict or complement each other

# When to Go Live

I'll transition to real money when:
- Paper trading shows consistent positive returns over 30+ days
- I understand which markets favor which strategies
- Portfolio-level risk controls are implemented
- Position sizing is validated through simulation

Patience now prevents expensive lessons later.
    `,
  },
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = blogPosts[slug]

  if (!post) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <article className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="mb-8 inline-block text-sm font-mono text-primary underline decoration-2 underline-offset-4"
          >
            ← Back to Blog
          </Link>

          <div className="mb-8">
            <div className="mb-4 flex items-center gap-3 text-sm">
              <span
                className={`rounded px-2 py-1 font-mono text-xs ${
                  post.category === "strategy"
                    ? "bg-primary/10 text-primary"
                    : post.category === "analysis"
                      ? "bg-chart-2/10 text-chart-2"
                      : "bg-chart-3/10 text-chart-3"
                }`}
              >
                {post.category}
              </span>
              <span className="text-muted-foreground">
                {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </span>
              <span className="text-muted-foreground">• {post.readTime}</span>
            </div>

            <h1 className="mb-6 text-3xl font-bold tracking-tight text-foreground text-balance">{post.title}</h1>
          </div>

          <div className="rounded-lg bg-accent p-8 border border-border">
            <div
              className="prose prose-sm max-w-none space-y-4 text-muted-foreground leading-relaxed"
              dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, "<br />") }}
            />
          </div>
        </div>
      </article>
    </main>
  )
}
