import Image from "next/image"
import {
  Users,
  Network,
  KeyRound,
  Flag,
  Landmark,
  Building2,
  GraduationCap,
  Globe2,
  BadgeDollarSign,
} from "lucide-react"

const MISSION_PILLARS = [
  { icon: Users, title: "Access", subtitle: "The Right People" },
  { icon: Network, title: "Build", subtitle: "Strategic Partnerships" },
  { icon: KeyRound, title: "Unlock", subtitle: "New Markets" },
  { icon: Flag, title: "Achieve", subtitle: "Sustainable Growth" },
]

const CONNECTIONS = [
  { icon: BadgeDollarSign, label: "Investors" },
  { icon: Building2, label: "Corporates" },
  { icon: Landmark, label: "Government" },
  { icon: GraduationCap, label: "Universities" },
  { icon: Globe2, label: "Global Markets" },
]

export function MissionSection() {
  return (
    <section id="about" className="grid lg:grid-cols-2 lg:items-stretch">
      <div className="flex flex-col justify-center bg-background px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-16 xl:px-14">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#C0483F]">
          OUR MISSION
        </p>
        <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-foreground text-balance sm:text-4xl lg:text-[2.35rem] lg:leading-[1.15]">
          You Build Technology. We{" "}
          <span className="text-[#C0483F]">Bridge</span> Everything Else.
        </h2>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
          Startups fail not because of ideas, but because of missing
          relationships. AWAJ closes that gap.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-y-8 sm:flex sm:divide-x sm:divide-border">
          {MISSION_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col items-center px-0 text-center sm:flex-1 sm:px-4 lg:px-5"
            >
              <pillar.icon
                className="h-8 w-8 text-gold sm:h-9 sm:w-9"
                strokeWidth={1.25}
              />
              <p className="mt-3 text-sm font-bold text-foreground">{pillar.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{pillar.subtitle}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative min-h-[420px] lg:min-h-full">
        <Image
          src="/images/about-corporates.png"
          alt="Business partnership handshake"
          fill
          className="object-cover object-center"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent" />

        <div className="absolute inset-x-0 bottom-0 bg-navy px-6 py-8 sm:px-8 sm:py-10 lg:px-10">
          <h3 className="font-heading text-2xl font-bold text-navy-foreground sm:text-[1.75rem]">
            We connect you with
          </h3>

          <div className="mt-6 grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-5 sm:gap-x-3">
            {CONNECTIONS.map((item) => (
              <div key={item.label} className="flex flex-col items-center text-center">
                <item.icon
                  className="h-7 w-7 text-gold sm:h-8 sm:w-8"
                  strokeWidth={1.25}
                />
                <p className="mt-2 text-xs text-navy-foreground sm:text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
