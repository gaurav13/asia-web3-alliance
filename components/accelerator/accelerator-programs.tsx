import {
  Network,
  Building2,
  Landmark,
  Rocket,
  TrendingUp,
  GraduationCap,
  Boxes,
  ArrowRight,
  Check,
} from "lucide-react"

type Program = {
  icon: typeof Network
  title: string
  desc: string
  image: string
  points: string[]
}

const PROGRAMS: Program[] = [
  {
    icon: Network,
    title: "XRPL Accelerator Program",
    desc: "Building the future of payments and financial infrastructure on XRPL.",
    image: "/images/accel-xrpl.png",
    points: [
      "XRPL ecosystem access",
      "Technical & product support",
      "Investor introductions",
      "Strategic partnerships",
    ],
  },
  {
    icon: Boxes,
    title: "AI Innovation Accelerator",
    desc: "Empowering AI startups to build, scale, and solve real-world challenges.",
    image: "/images/accel-ai.png",
    points: [
      "Product commercialization",
      "Enterprise partnerships",
      "Growth mentorship",
      "Market expansion",
    ],
  },
  {
    icon: Landmark,
    title: "Japan Market Entry Accelerator",
    desc: "Helping international startups successfully enter and grow in Japan.",
    image: "/images/accel-japan.png",
    points: [
      "Localization & market insights",
      "Corporate introductions",
      "Business development",
      "Market strategy",
    ],
  },
  {
    icon: Rocket,
    title: "Corporate Innovation Accelerator",
    desc: "Connecting startups with leading corporations for co-creation.",
    image: "/images/accel-corporate.png",
    points: [
      "Pilot programs",
      "Corporate matching",
      "Open innovation projects",
      "Strategic partnerships",
    ],
  },
  {
    icon: TrendingUp,
    title: "IPO Readiness Program",
    desc: "Preparing high-growth startups for public market success.",
    image: "/images/accel-ipo.png",
    points: [
      "Governance & compliance",
      "Capital strategy",
      "Investor readiness",
      "IPO roadmap",
    ],
  },
  {
    icon: GraduationCap,
    title: "University Innovation Program",
    desc: "Commercializing research and building the next generation of startups.",
    image: "/images/accel-university.png",
    points: [
      "University partnerships",
      "Startup creation support",
      "Industry collaboration",
      "Technology transfer",
    ],
  },
  {
    icon: Building2,
    title: "Web3 Accelerator Program",
    desc: "Supporting Web3 startups to build scalable solutions for the decentralized future.",
    image: "/images/accel-web3.png",
    points: [
      "Ecosystem building",
      "Community growth",
      "Strategic partnerships",
      "International expansion",
    ],
  },
]

function ProgramCard({ program }: { program: Program }) {
  const Icon = program.icon
  return (
    <div className="flex flex-col overflow-hidden rounded-lg bg-card shadow-sm ring-1 ring-border">
      <div className="relative h-40">
        <img
          src={program.image || "/placeholder.svg"}
          alt={program.title}
          className="h-full w-full object-cover"
        />
        <span className="absolute bottom-0 left-6 flex h-12 w-12 translate-y-1/2 items-center justify-center rounded-full bg-navy text-gold shadow-md">
          <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
        </span>
      </div>

      <div className="flex flex-1 flex-col px-6 pb-6 pt-9">
        <h3 className="font-heading text-lg font-bold text-navy text-balance">
          {program.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
          {program.desc}
        </p>

        <ul className="mt-4 space-y-2">
          {program.points.map((point) => (
            <li key={point} className="flex items-start gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-destructive" aria-hidden />
              <span className="text-xs leading-snug text-foreground">{point}</span>
            </li>
          ))}
        </ul>

        <a
          href="/#contact"
          className="mt-auto inline-flex items-center gap-1.5 pt-6 text-xs font-bold tracking-[0.1em] text-destructive transition-colors hover:text-destructive/80"
        >
          VIEW PROGRAM <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  )
}

export function AcceleratorPrograms() {
  const topRow = PROGRAMS.slice(0, 4)
  const bottomRow = PROGRAMS.slice(4)

  return (
    <section id="accelerator-programs" className="bg-background py-16 sm:py-20">
      <div className="site-container">
        <h2 className="text-center font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          OUR ACCELERATOR PROGRAMS
        </h2>
        <span className="mx-auto mt-4 block h-1 w-12 bg-destructive" />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {topRow.map((program) => (
            <ProgramCard key={program.title} program={program} />
          ))}
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:px-[12.5%]">
          {bottomRow.map((program) => (
            <ProgramCard key={program.title} program={program} />
          ))}
        </div>
      </div>
    </section>
  )
}
