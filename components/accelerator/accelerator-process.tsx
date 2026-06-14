import {
  FileText,
  Search,
  Users,
  Handshake,
  TrendingUp,
  Globe,
  Rocket,
  ChevronRight,
} from "lucide-react"

type Step = {
  icon: typeof FileText
  title: string
  desc: string
}

const STEPS: Step[] = [
  { icon: FileText, title: "Apply", desc: "Submit your application and company details" },
  { icon: Search, title: "Selection", desc: "Our team evaluates and selects high-potential startups" },
  { icon: Users, title: "Mentorship", desc: "Receive guidance from mentors and industry leaders" },
  { icon: Handshake, title: "Strategic Partners", desc: "Connect with corporates, ecosystem partners, and service providers" },
  { icon: TrendingUp, title: "Investor Access", desc: "Meet investors and access funding opportunities" },
  { icon: Globe, title: "Market Entry", desc: "Enter the Japanese market and expand regionally" },
  { icon: Rocket, title: "Growth & Scale", desc: "Scale your business with global opportunities" },
]

export function AcceleratorProcess() {
  return (
    <section className="bg-background pb-16 sm:pb-20">
      <div className="site-container">
        <h2 className="text-center font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          HOW THE PROGRAM WORKS
        </h2>
        <span className="mx-auto mt-4 block h-1 w-12 bg-destructive" />

        <ol className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-4 lg:grid-cols-7 lg:gap-x-2">
          {STEPS.map((step, index) => {
            const Icon = step.icon
            return (
              <li key={step.title} className="relative flex flex-col">
                {/* Icon row with connector arrow */}
                <div className="relative flex items-center">
                  <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-navy text-navy-foreground shadow-md">
                    <Icon className="h-7 w-7" strokeWidth={1.5} aria-hidden />
                  </span>
                  {index < STEPS.length - 1 && (
                    <span className="relative mx-auto hidden h-px flex-1 bg-border lg:block">
                      <ChevronRight
                        className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 text-destructive"
                        aria-hidden
                      />
                    </span>
                  )}
                </div>

                {/* Number + title */}
                <div className="mt-5 flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-white">
                    {index + 1}
                  </span>
                  <h3 className="text-sm font-bold text-navy">{step.title}</h3>
                </div>

                <p className="mt-2 max-w-[10rem] text-xs leading-snug text-muted-foreground text-pretty">
                  {step.desc}
                </p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
