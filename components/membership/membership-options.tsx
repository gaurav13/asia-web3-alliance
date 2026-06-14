import { Rocket, Building2, DollarSign, ArrowRight } from "lucide-react"

type Option = {
  icon: typeof Rocket
  title: string
  desc: string
  image: string
}

const OPTIONS: Option[] = [
  {
    icon: Rocket,
    title: "Startup Membership",
    desc: "For founders and startups looking to access Japan's ecosystem, investors, and markets.",
    image: "/images/membership-startup.png",
  },
  {
    icon: Building2,
    title: "Corporate Membership",
    desc: "For organizations seeking innovation, partnerships, and strategic collaboration.",
    image: "/images/membership-corporate.png",
  },
  {
    icon: DollarSign,
    title: "Investor Membership",
    desc: "For investors seeking access to quality startups and ecosystem opportunities.",
    image: "/images/membership-investor.png",
  },
]

export function MembershipOptions() {
  return (
    <section id="membership-options" className="bg-secondary py-16 sm:py-20">
      <div className="site-container">
        <h2 className="text-center font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          MEMBERSHIP OPTIONS
        </h2>
        <span className="mx-auto mt-4 block h-1 w-12 bg-gold" />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {OPTIONS.map((option) => {
            const Icon = option.icon
            return (
              <div
                key={option.title}
                className="flex flex-col overflow-hidden rounded-lg bg-card shadow-sm ring-1 ring-border"
              >
                <div className="relative h-44">
                  <img
                    src={option.image || "/placeholder.svg"}
                    alt={option.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-0 left-1/2 flex h-14 w-14 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full bg-navy text-gold shadow-md">
                    <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden />
                  </span>
                </div>

                <div className="flex flex-1 flex-col items-center px-6 pb-6 pt-12 text-center">
                  <h3 className="font-heading text-xl font-bold text-navy">
                    {option.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground text-pretty">
                    {option.desc}
                  </p>
                  <a
                    href="/#contact"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-destructive px-5 py-2.5 text-xs font-bold tracking-[0.1em] text-white transition-colors hover:bg-destructive/90"
                  >
                    APPLY NOW <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
