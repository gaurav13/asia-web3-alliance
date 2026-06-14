import Image from "next/image"
import {
  Landmark,
  Users,
  Building2,
  Network,
  Globe2,
  ShieldCheck,
  Check,
} from "lucide-react"

const GAPS = [
  { icon: Landmark, label: "Government Relationships" },
  { icon: Users, label: "Investor Access" },
  { icon: Building2, label: "Enterprise Customers" },
  { icon: Network, label: "Strategic Partnerships" },
  { icon: Globe2, label: "Global Expansion" },
  { icon: ShieldCheck, label: "Industry Credibility" },
]

const PURPOSE_ITEMS = [
  "Market Entry Support",
  "Investor Introductions",
  "Corporate Collaborations",
  "Government Engagement",
  "Strategic Partnerships",
  "Community & Ecosystem Growth",
]

export function RealityPurposeSection() {
  return (
    <section className="grid lg:grid-cols-2">
      <div className="bg-secondary px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20 xl:px-14">
        <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground">
          THE REALITY FOR STARTUPS
        </p>
        <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-foreground text-balance sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
          Most Startups Fail Not Because of Ideas, But Because of{" "}
          <em className="italic text-[#C0483F]">Missing Relationships.</em>
        </h2>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
          Startups often face critical gaps that slow growth and block market
          entry.
        </p>

        <div className="mt-10 grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-6 lg:gap-x-3">
          {GAPS.map((gap) => (
            <div key={gap.label} className="flex flex-col items-center text-center">
              <gap.icon
                className="h-7 w-7 text-foreground/80 sm:h-8 sm:w-8"
                strokeWidth={1.5}
              />
              <p className="mt-3 text-[11px] leading-snug text-foreground/75 sm:text-xs">
                {gap.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative flex min-h-[520px] flex-col bg-navy text-navy-foreground lg:min-h-0 lg:flex-row">
        <div className="relative h-72 w-full shrink-0 lg:h-auto lg:w-[44%]">
          <Image
            src="/images/board-2.png"
            alt="AWAJ leadership"
            fill
            className="object-cover object-top"
            sizes="(max-width: 1024px) 100vw, 22vw"
          />
        </div>

        <div className="flex flex-1 flex-col justify-center px-6 py-10 sm:px-8 lg:py-14 lg:pl-8 lg:pr-10 xl:pr-14">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold">
            OUR PURPOSE
          </p>
          <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-balance sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
            We Close the Gap. You Achieve What&apos;s{" "}
            <span className="text-[#C0483F]">Possible.</span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-navy-foreground/80 sm:text-[15px]">
            AWAJ was created to bridge the gap between innovation and
            opportunity. We help startups access the ecosystem, relationships,
            and resources that typically take years to build.
          </p>

          <ul className="mt-8 space-y-3">
            {PURPOSE_ITEMS.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-navy-foreground/90">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E61F26]">
                  <Check className="h-3 w-3 text-white" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
