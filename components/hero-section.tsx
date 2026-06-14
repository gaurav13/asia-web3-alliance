import { ArrowRight, Landmark, Handshake, Globe2, Building2, Rocket } from "lucide-react"

const STATS = [
  { icon: Rocket, value: "500+", label: "Startups Supported" },
  { icon: Landmark, value: "100+", label: "Investors & VCs" },
  { icon: Handshake, value: "80+", label: "Strategic Partners" },
  { icon: Globe2, value: "50+", label: "Countries" },
  { icon: Building2, value: "20+", label: "Industries" },
]

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#060b14] pt-[72px] text-white"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/images/hero-banner.png)" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#060b14]/95 via-[#060b14]/55 to-[#060b14]/10"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#060b14] to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#060b14] via-[#060b14]/80 to-transparent"
        aria-hidden="true"
      />

      <div className="site-container relative flex min-h-[calc(100vh-72px)] flex-col pt-12 sm:pt-16 lg:pt-20">
        <div className="max-w-2xl">
          <h1 className="font-heading text-4xl font-bold leading-[1.15] text-balance sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            Building a Startup Is Hard. Expanding Into{" "}
            <span className="text-[#E61F26]">Japan</span> Is Harder.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-[17px]">
            AWAJ is the bridge between innovation and opportunity. We connect
            founders with the people, partnerships, and access they need to build
            and scale in Japan and across Asia-Pacific.
          </p>

          <p className="mt-4 text-base font-medium italic text-white/90 sm:text-[17px]">
            You build the technology. We build everything around it.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-md bg-[#E61F26] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#c91b21] sm:w-auto"
            >
              Join AWAJ <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <a
              href="/accelerator"
              className="inline-flex items-center justify-center rounded-md border border-white/50 bg-transparent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              Apply for Accelerator
            </a>
            <a
              href="#ecosystem"
              className="inline-flex items-center justify-center rounded-md border border-white/50 bg-transparent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              Explore Ecosystem
            </a>
          </div>
        </div>

        <div className="mt-auto w-full border border-white/15 bg-[#060b14]/55 backdrop-blur-sm">
          <div className="flex flex-col divide-y divide-white/10 lg:flex-row lg:divide-x lg:divide-y-0">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-1 items-center gap-3 px-4 py-5 sm:px-5 sm:py-6"
              >
                <stat.icon className="h-6 w-6 shrink-0 text-white sm:h-7 sm:w-7" strokeWidth={1.5} />
                <div>
                  <div className="text-xl font-bold leading-none text-white sm:text-2xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-white/75 sm:text-sm">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
