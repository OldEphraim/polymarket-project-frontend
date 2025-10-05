import Link from "next/link"

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  date: string
  readTime: string
  category: "strategy" | "update" | "analysis"
}

const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Introducing The Gatherer: Monitoring 11,000+ Markets",
    slug: "introducing-the-gatherer",
    excerpt:
      "How I built a Go service to continuously scan all Polymarket markets every 30 seconds, detecting price jumps, volume spikes, and liquidity shifts without hitting API rate limits.",
    date: "2025-01-04",
    readTime: "8 min",
    category: "strategy",
  },
  {
    id: "2",
    title: "Momentum vs Mean Reversion: First 48 Hours",
    slug: "momentum-vs-mean-reversion",
    excerpt:
      "Initial results from running both strategies simultaneously. Which markets favor momentum? When does mean reversion work? Early data and lessons learned.",
    date: "2025-01-03",
    readTime: "6 min",
    category: "analysis",
  },
  {
    id: "3",
    title: "Why Paper Trading First",
    slug: "why-paper-trading-first",
    excerpt:
      "The case for testing strategies with simulated funds before risking real money. How paper trading helps identify which markets favor which approaches.",
    date: "2025-01-02",
    readTime: "5 min",
    category: "update",
  },
]

export default function BlogPage() {
  return (
    <main className="min-h-screen">
      <section className="container mx-auto px-4 py-16">
        <div className="mb-12 max-w-3xl">
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground">Blog</h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            Strategy explanations, performance updates, and lessons learned from automated prediction market trading.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`}>
              <div className="rounded-lg bg-accent p-6 border border-border hover:border-primary transition-colors h-full">
                <div className="mb-3 flex items-center gap-2 text-xs">
                  <span
                    className={`rounded px-2 py-0.5 font-mono ${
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
                    {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </span>
                  <span className="text-muted-foreground">• {post.readTime}</span>
                </div>
                <h3 className="mb-2 font-mono font-semibold text-base text-foreground leading-tight">{post.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{post.excerpt}</p>
                <div className="mt-3 text-sm font-mono text-primary underline decoration-2 underline-offset-4">
                  Read More →
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 rounded-lg bg-secondary p-8 border border-border text-center">
          <h2 className="mb-2 font-mono font-semibold text-foreground">More Posts Coming Soon</h2>
          <p className="text-sm text-muted-foreground">
            I'll be writing regularly about strategy development, test results, and lessons learned. Check back often
            for updates.
          </p>
        </div>
      </section>
    </main>
  )
}
