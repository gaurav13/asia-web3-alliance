import {
  Landmark,
  Handshake,
  TrendingUp,
  Users,
  Globe,
  Check,
} from "lucide-react"
import { AwajLogo } from "@/components/awaj-logo"

type HubNode = {
  icon: typeof Landmark
  title: string
}

const NODES: HubNode[] = [
  { icon: Landmark, title: "Government Access" },
  { icon: Handshake, title: "Corporate Partnerships" },
  { icon: TrendingUp, title: "Investor Network" },
  { icon: Users, title: "Mentors & Industry Leaders" },
  { icon: Globe, title: "International Expansion" },
]

const GAINS = [
  "Direct introductions to decision makers",
  "Access to investors and capital",
  "Corporate collaboration opportunities",
  "Mentorship from industry leaders",
  "Programs, events, and market insights",
  "Support for Japan market entry",
  "International expansion opportunities",
]

export function MembershipGateway() {
  return (
    <section className="relative overflow-hidden bg-navy py-16 text-navy-foreground sm:py-20">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url(/images/cta-bg.png)" }}
        aria-hidden="true"
      />
      <div className="relative site-container">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-10">
          {/* Left: intro + hub diagram */}
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="text-xs font-semibold tracking-widest text-gold">
                YOUR GATEWAY TO JAPAN
              </span>
            </div>
            <h2 className="mt-6 font-heading text-3xl font-bold leading-tight sm:text-4xl">
              We open doors.
              <br />
              You create impact.
            </h2>
            <span className="mt-5 block h-1 w-16 bg-gold" />
            <p className="mt-6 max-w-md text-sm leading-relaxed text-navy-foreground/75">
              AWAJ gives you direct access to the people, organizations, and
              opportunities that accelerate growth in Japan and beyond.
            </p>

            {/* Hub diagram */}
            <div className="mt-10 flex flex-col items-center gap-6">
              <span className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-gold/60 bg-navy text-center shadow-lg">
                <AwajLogo className="h-9 w-auto" />
              </span>
              <ul className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3">
                {NODES.map((node) => {
                  const Icon = node.icon
                  return (
                    <li
                      key={node.title}
                      className="flex flex-col items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-4 text-center"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold">
                        <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                      </span>
                      <span className="text-xs font-medium leading-tight text-navy-foreground/90">
                        {node.title}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>

          {/* Right: photo + What You Gain card */}
          <div className="flex flex-col gap-6">
            <div className="relative h-56 overflow-hidden rounded-lg sm:h-64">
              <img
                src="/images/membership-boardroom.png"
                alt="AWAJ members meeting with industry leaders in a Tokyo office"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="rounded-lg bg-card p-6 text-card-foreground shadow-xl sm:p-8">
              <h3 className="font-heading text-xl font-bold text-navy">
                What You Gain
              </h3>
              <ul className="mt-5 space-y-3">
                {GAINS.map((gain) => (
                  <li key={gain} className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                      aria-hidden
                    />
                    <span className="text-sm leading-snug text-foreground">
                      {gain}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
