import { Landmark, Factory, Globe2, Banknote, Building2, HeartHandshake, GraduationCap } from "lucide-react"

const STAKEHOLDERS = [
  { jp: "内閣府", en: "Cabinet Office", icon: Landmark },
  { jp: "経済産業省", en: "METI", icon: Factory },
  { jp: "JETRO", en: "Japan External Trade Organization", icon: Globe2 },
  { jp: "金融庁", en: "Financial Services Agency", icon: Banknote },
  { jp: "東京都", en: "Tokyo Metropolitan Government", icon: Building2 },
  { jp: "JICA", en: "Japan Int'l Cooperation Agency", icon: HeartHandshake },
  { jp: "Universities", en: "& Research Institutions", icon: GraduationCap },
]

export function MembershipStakeholders() {
  return (
    <section className="border-b border-border bg-background py-14">
      <div className="site-container">
        <span className="block h-1 w-12 bg-destructive" />
        <h2 className="mt-3 text-sm font-bold tracking-[0.15em] text-destructive">
          GOVERNMENT &amp; INSTITUTIONAL ENGAGEMENT
        </h2>

        <div className="mt-10 grid grid-cols-2 items-start gap-x-6 gap-y-10 sm:grid-cols-4 lg:grid-cols-7">
          {STAKEHOLDERS.map((s) => (
            <div key={s.en} className="flex flex-col items-center gap-2 text-center">
              <s.icon className="h-7 w-7 text-navy" strokeWidth={1.75} />
              <span className="font-heading text-base font-bold leading-tight text-navy">
                {s.jp}
              </span>
              <span className="text-[11px] leading-tight text-muted-foreground">
                {s.en}
              </span>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-12 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground text-pretty">
          AWAJ works with stakeholders across Japan&apos;s innovation ecosystem to
          support startup growth, market access, international collaboration, and
          industry development.
        </p>
      </div>
    </section>
  )
}
