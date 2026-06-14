import Image from "next/image"
import {
  Landmark,
  Building2,
  Handshake,
  Globe,
  GraduationCap,
  TrendingUp,
  Check,
} from "lucide-react"
import { AwajLogo } from "@/components/awaj-logo"

type Partner =
  | { type: "logo"; name: string; src: string; width: number }
  | { type: "text"; name: string; node: React.ReactNode }

const PARTNERS: Partner[] = [
  { type: "logo", name: "Ripple", src: "/logos/ripple.svg", width: 110 },
  {
    type: "text",
    name: "SBI Group",
    node: (
      <span className="flex items-baseline gap-1.5">
        <span className="font-heading text-xl font-extrabold italic tracking-tight text-navy">
          SBI
        </span>
        <span className="text-[10px] font-medium tracking-[0.2em] text-muted-foreground">
          GROUP
        </span>
      </span>
    ),
  },
  {
    type: "text",
    name: "MUFG",
    node: <span className="font-heading text-xl font-bold tracking-tight text-navy">MUFG</span>,
  },
  {
    type: "text",
    name: "MIZUHO",
    node: <span className="font-heading text-xl font-bold tracking-tight text-navy">MIZUHO</span>,
  },
  {
    type: "text",
    name: "Microsoft",
    node: (
      <span className="flex items-center gap-2">
        <Image
          src="/logos/microsoft.svg"
          alt=""
          width={20}
          height={20}
          className="h-5 w-5 object-contain"
        />
        <span className="text-lg font-normal text-navy">Microsoft</span>
      </span>
    ),
  },
  { type: "logo", name: "AWS", src: "/logos/aws.svg", width: 56 },
  { type: "logo", name: "Google Cloud", src: "/logos/googlecloud.svg", width: 30 },
  { type: "logo", name: "Sony", src: "/logos/sony.svg", width: 90 },
  {
    type: "text",
    name: "NVCC",
    node: (
      <span className="flex flex-col items-center leading-none">
        <span className="font-heading text-lg font-bold tracking-wide text-navy">
          N V C C
        </span>
        <span className="mt-1 text-[8px] tracking-[0.1em] text-muted-foreground">
          Nippon Venture Capital Co. Ltd
        </span>
      </span>
    ),
  },
  {
    type: "text",
    name: "Deloitte",
    node: <span className="font-heading text-lg font-bold tracking-tight text-navy">Deloitte.</span>,
  },
  {
    type: "text",
    name: "AND MORE",
    node: (
      <span className="text-sm font-semibold tracking-wide text-muted-foreground">
        AND MORE+
      </span>
    ),
  },
]

const HUB_NODES = [
  { icon: Landmark, title: "Government", pos: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" },
  { icon: Building2, title: "Corporates", pos: "top-1/4 right-0 translate-x-1/2" },
  { icon: Handshake, title: "Strategic Partners", pos: "bottom-1/4 right-0 translate-x-1/2" },
  { icon: Globe, title: "International Markets", pos: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" },
  { icon: GraduationCap, title: "Universities", pos: "bottom-1/4 left-0 -translate-x-1/2" },
  { icon: TrendingUp, title: "Investors", pos: "top-1/4 left-0 -translate-x-1/2" },
]

const FOUNDER_BENEFITS = [
  "Mentorship from industry leaders",
  "Investor introductions & funding access",
  "Corporate partnerships & pilot opportunities",
  "Government ecosystem access",
  "Market entry & business development support",
  "International network & expansion support",
  "Demo Day & global exposure",
]

export function AcceleratorPartnersModel() {
  return (
    <section className="bg-secondary py-16 sm:py-20">
      <div className="site-container">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Strategic Partners */}
          <div>
            <h2 className="text-center font-heading text-xl font-bold tracking-tight text-navy sm:text-2xl lg:text-left">
              STRATEGIC PARTNERS
            </h2>
            <span className="mx-auto mt-4 block h-1 w-12 bg-destructive lg:mx-0" />

            <div className="mt-10 grid grid-cols-2 items-center gap-x-6 gap-y-9 sm:grid-cols-3">
              {PARTNERS.map((partner) => (
                <div
                  key={partner.name}
                  className="flex h-10 items-center justify-center px-1 opacity-85 transition-opacity hover:opacity-100"
                >
                  {partner.type === "logo" ? (
                    <Image
                      src={partner.src || "/placeholder.svg"}
                      alt={partner.name}
                      width={partner.width}
                      height={32}
                      className="h-6 w-auto object-contain"
                    />
                  ) : (
                    partner.node
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Ecosystem Model hub */}
          <div>
            <h2 className="text-center font-heading text-xl font-bold tracking-tight text-navy sm:text-2xl">
              OUR ECOSYSTEM MODEL
            </h2>
            <span className="mx-auto mt-4 block h-1 w-12 bg-destructive" />

            <div className="px-10 sm:px-0">
              <div className="relative mx-auto mt-16 aspect-square w-full max-w-[16rem] sm:max-w-sm">
              {/* connecting ring */}
              <span className="absolute inset-[14%] rounded-full border border-dashed border-navy/25" />
              {/* center */}
              <span className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-destructive/40 bg-navy text-center text-navy-foreground shadow-lg">
                <AwajLogo className="h-7 w-auto" />
                <span className="mt-1 text-[8px] tracking-wide text-navy-foreground/70">
                  Accelerator
                </span>
              </span>
              {HUB_NODES.map((node) => {
                const Icon = node.icon
                return (
                  <div
                    key={node.title}
                    className={`absolute flex flex-col items-center gap-1 text-center ${node.pos}`}
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-navy shadow-sm">
                      <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                    </span>
                    <span className="w-20 text-[10px] font-medium leading-tight text-navy text-pretty">
                      {node.title}
                    </span>
                  </div>
                )
              })}
            </div>
            </div>
          </div>
        </div>

        {/* What Founders Receive */}
        <div className="mt-16 grid gap-10 border-t border-border pt-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="text-sm font-bold tracking-[0.15em] text-navy">
              WHAT FOUNDERS RECEIVE
            </h3>
            <div className="mt-5 h-56 overflow-hidden rounded-lg sm:h-64">
              <img
                src="/images/accel-founders.png"
                alt="Startup founders collaborating in a modern office"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <ul className="flex flex-col justify-center gap-4">
            {FOUNDER_BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden />
                <span className="text-sm leading-snug text-foreground">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
