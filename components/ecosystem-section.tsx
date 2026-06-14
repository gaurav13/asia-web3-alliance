import {
  Landmark,
  Users,
  Building2,
  Users2,
  GraduationCap,
  Globe,
  ArrowRight,
} from "lucide-react"

type Node = {
  icon: typeof Landmark
  title: string
  desc: string
  center?: boolean
}

const NODES: Node[] = [
  {
    icon: Landmark,
    title: "Government",
    desc: "Support & Policy Access",
  },
  {
    icon: Users,
    title: "Investors",
    desc: "VCs, Angels & Capital Partners",
  },
  {
    icon: Globe,
    title: "Ecosystem Connector",
    desc: "",
    center: true,
  },
  {
    icon: Building2,
    title: "Corporates",
    desc: "Business Matching & Partnerships",
  },
  {
    icon: Users2,
    title: "Community",
    desc: "Events, Education & Networking",
  },
  {
    icon: GraduationCap,
    title: "Academia",
    desc: "Research, Talent & Innovation",
  },
]

function NodeCircle({ node, size }: { node: Node; size: "sm" | "lg" }) {
  const Icon = node.icon
  const dim = size === "lg" ? "h-20 w-20" : "h-16 w-16"
  if (node.center) {
    return (
      <span
        className={`flex ${dim} shrink-0 flex-col items-center justify-center rounded-full bg-destructive text-navy-foreground shadow-md`}
      >
        <Icon className="h-5 w-5" aria-hidden />
        <span className="mt-0.5 text-sm font-bold tracking-wide">AWAJ</span>
      </span>
    )
  }
  return (
    <span
      className={`flex ${dim} shrink-0 items-center justify-center rounded-full border-2 border-navy/15 bg-card text-navy shadow-sm`}
    >
      <Icon className="h-7 w-7" strokeWidth={1.5} aria-hidden />
    </span>
  )
}

function DesktopNode({ node }: { node: Node }) {
  return (
    <div className="flex w-32 shrink-0 flex-col items-center text-center">
      <div className="flex h-24 items-center justify-center">
        <NodeCircle node={node} size="lg" />
      </div>
      <h3 className="mt-2 whitespace-pre-line font-heading text-base font-bold leading-tight text-navy">
        {node.title}
      </h3>
      {node.desc && (
        <p className="mt-1 text-sm leading-snug text-muted-foreground">
          {node.desc}
        </p>
      )}
    </div>
  )
}

function HorizontalConnector() {
  return (
    <div
      aria-hidden
      className="mt-12 h-px min-w-8 flex-1 border-t-2 border-dashed border-destructive/40"
    />
  )
}

export function EcosystemSection() {
  return (
    <section id="ecosystem" className="bg-secondary py-16 sm:py-20">
      <div className="site-container grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-8">
        {/* Left intro column */}
        <div>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            OUR ECOSYSTEM
          </h2>
          <span className="mt-4 block h-1 w-16 bg-destructive" />
          <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground text-pretty">
            AWAJ creates a strong innovation ecosystem by connecting all key
            stakeholders.
          </p>
          <a
            href="#programs"
            className="mt-8 inline-flex items-center gap-2 text-sm font-bold tracking-[0.1em] text-destructive transition-colors hover:text-destructive/80"
          >
            DISCOVER OUR ECOSYSTEM <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile / tablet: vertical timeline */}
        <ul className="flex flex-col lg:hidden">
          {NODES.map((node, idx) => (
            <li key={node.title} className="relative flex gap-4 pb-6 last:pb-0">
              {/* vertical dashed connector */}
              {idx < NODES.length - 1 && (
                <span
                  aria-hidden
                  className="absolute left-8 top-16 h-[calc(100%-4rem)] border-l-2 border-dashed border-destructive/40 sm:left-10"
                />
              )}
              <div className="z-10 flex h-16 w-16 items-center justify-center sm:h-20 sm:w-20">
                <NodeCircle node={node} size="sm" />
              </div>
              <div className="flex-1 pt-2">
                <h3 className="font-heading text-lg font-bold leading-tight text-navy">
                  {node.title}
                </h3>
                {node.desc && (
                  <p className="mt-1 text-sm leading-snug text-muted-foreground">
                    {node.desc}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>

        {/* Desktop: horizontal rail */}
        <div className="hidden lg:block">
          <div className="flex min-w-0 items-start justify-center">
            {NODES.map((node, idx) => (
              <div key={node.title} className="flex items-start">
                {idx > 0 && <HorizontalConnector />}
                <DesktopNode node={node} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
