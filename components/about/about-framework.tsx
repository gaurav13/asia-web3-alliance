import { Landmark, DollarSign, Building2, UserStar } from "lucide-react"

const PILLARS = [
  {
    icon: Landmark,
    title: "Government Ecosystem Access",
    desc: "Connect with government initiatives, programs, and industry stakeholders to unlock opportunities.",
  },
  {
    icon: DollarSign,
    title: "Investor & Capital Network",
    desc: "Access a network of VCs, angel investors, family offices, and strategic partners.",
  },
  {
    icon: Building2,
    title: "Corporate Partnerships",
    desc: "Build relationships with leading corporations and innovation teams across industries.",
  },
  {
    icon: UserStar,
    title: "Mentors & Industry Leaders",
    desc: "Learn from experienced founders, executives, and experts who guide your growth.",
  },
]

export function AboutFramework() {
  return (
    <section className="bg-background py-12 lg:py-14">
      <div className="site-container">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-xs font-semibold tracking-widest text-muted-foreground">
            HOW WE SUPPORT STARTUPS
          </h2>
          <span className="mt-4 h-1 w-12 bg-gold" />
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col items-center rounded-lg border border-border bg-card p-7 text-center shadow-sm"
            >
              <pillar.icon className="h-9 w-9 text-gold" />
              <h3 className="mt-4 text-sm font-bold text-foreground text-balance">
                {pillar.title}
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm font-medium leading-relaxed text-foreground text-pretty">
          We bring the right mentors, leaders, investors, corporates, and
          ecosystem partners to help startups grow faster and make stronger
          decisions.
        </p>
      </div>
    </section>
  )
}
