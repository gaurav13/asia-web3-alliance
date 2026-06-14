import {
  Crosshair,
  Users,
  Landmark,
  MapPin,
  Network,
} from "lucide-react"

const GAP_ITEMS = [
  { icon: Crosshair, line1: "Investor", line2: "Access" },
  { icon: Users, line1: "Corporate", line2: "Partnerships" },
  { icon: Landmark, line1: "Government", line2: "Engagement" },
  { icon: MapPin, line1: "Market", line2: "Entry" },
  { icon: Network, line1: "Ecosystem", line2: "Network" },
]

export function InstitutionsBar() {
  return (
    <section className="bg-navy text-navy-foreground">
      <div className="site-container flex flex-col gap-10 py-12 sm:py-14 lg:flex-row lg:items-center lg:gap-0 lg:py-12">
        <div className="lg:w-[38%] lg:shrink-0 lg:pr-10 xl:pr-14">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold">
            THE GAP WE CLOSE
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.35rem]">
            <span className="block text-navy-foreground">Great Startups.</span>
            <span className="block text-gold">Missing Connections.</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-foreground/80">
            We identify what&apos;s missing and connect you with what matters
            most to succeed in Japan and APAC.
          </p>
        </div>

        <div
          className="hidden w-px self-stretch bg-white/15 lg:block"
          aria-hidden="true"
        />

        <div className="grid flex-1 grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-2 xl:gap-x-4">
          {GAP_ITEMS.map((item) => (
            <div key={item.line2} className="flex flex-col items-center text-center">
              <item.icon
                className="h-8 w-8 text-gold sm:h-9 sm:w-9"
                strokeWidth={1.25}
              />
              <p className="mt-3 text-sm leading-snug text-navy-foreground">
                <span className="block">{item.line1}</span>
                <span className="block">{item.line2}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
