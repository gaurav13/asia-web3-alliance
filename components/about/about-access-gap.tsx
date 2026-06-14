import { Users, TrendingUp, Building2, Handshake, DollarSign } from "lucide-react"

const NODES = [
  { icon: Users, label: "Trusted\nRelationships" },
  { icon: TrendingUp, label: "Market\nUnderstanding" },
  { icon: Building2, label: "Ecosystem\nAccess" },
  { icon: Handshake, label: "Corporate\nPartners" },
  { icon: DollarSign, label: "Investors &\nCapital" },
]

export function AboutAccessGap() {
  return (
    <section className="bg-background py-12 lg:py-14">
      <div className="site-container grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        {/* Text */}
        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <h2 className="text-xs font-semibold tracking-widest text-muted-foreground">
              WHY AWAJ EXISTS
            </h2>
          </div>
          <h3 className="mt-5 font-heading text-3xl font-bold leading-tight text-foreground text-balance sm:text-4xl">
            Closing the Access Gap
          </h3>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
            Many startups have strong products, but entering Japan requires
            trusted relationships, market understanding, government ecosystem
            access, corporate partners, investors, and local guidance.
          </p>
          <p className="mt-4 max-w-md text-sm font-semibold leading-relaxed text-gold">
            AWAJ was created to bridge this gap.
          </p>
        </div>

        {/* Node flow */}
        <div>
          {/* Desktop: horizontal */}
          <div className="hidden items-start justify-between lg:flex">
            {NODES.map((node, i) => (
              <div key={node.label} className="flex items-start">
                <div className="flex w-24 flex-col items-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-navy">
                    <node.icon className="h-7 w-7 text-gold" />
                  </span>
                  <span className="mt-3 whitespace-pre-line text-xs font-semibold text-foreground">
                    {node.label}
                  </span>
                </div>
                {i < NODES.length - 1 && (
                  <span
                    className="mt-8 h-px w-6 shrink-0 bg-border xl:w-10"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Mobile/tablet: grid */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:hidden">
            {NODES.map((node) => (
              <div
                key={node.label}
                className="flex flex-col items-center text-center"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy">
                  <node.icon className="h-6 w-6 text-gold" />
                </span>
                <span className="mt-3 whitespace-pre-line text-xs font-semibold text-foreground">
                  {node.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
