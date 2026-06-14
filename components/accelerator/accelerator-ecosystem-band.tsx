import { Landmark, Factory, Globe2, Building2, GraduationCap, ShieldCheck } from "lucide-react"

const STAKEHOLDERS = [
  { jp: "内閣府", en: "Cabinet Office", icon: Landmark },
  { jp: "METI", en: "Ministry of Economy, Trade and Industry", icon: Factory },
  { jp: "JETRO", en: "Japan External Trade Organization", icon: Globe2 },
  { jp: "TOKYO METROPOLITAN GOVERNMENT", en: "", icon: Building2 },
  { jp: "筑波大学", en: "University of Tsukuba", icon: GraduationCap },
  { jp: "Keidanren", en: "Japan Business Federation", icon: ShieldCheck },
]

export function AcceleratorEcosystemBand() {
  return (
    <section className="border-y border-border bg-secondary py-14">
      <div className="site-container">
        <h2 className="text-center font-heading text-xl font-bold tracking-tight text-navy sm:text-2xl">
          ACCESS JAPAN&apos;S INNOVATION ECOSYSTEM
        </h2>
        <span className="mx-auto mt-4 block h-1 w-12 bg-destructive" />

        <div className="mt-10 grid grid-cols-2 items-center gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {STAKEHOLDERS.map((s) => (
            <div key={s.jp} className="flex flex-col items-center gap-2 text-center">
              <s.icon className="h-7 w-7 text-navy" strokeWidth={1.75} />
              <span className="font-heading text-sm font-bold leading-tight text-navy text-balance">
                {s.jp}
              </span>
              {s.en && (
                <span className="text-[11px] leading-tight text-muted-foreground">
                  {s.en}
                </span>
              )}
            </div>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground text-pretty">
          AWAJ collaborates with stakeholders across government, industry,
          academia, and innovation ecosystems to support startups in achieving
          global success.
        </p>
      </div>
    </section>
  )
}
