import { Target, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"

const CARDS = [
  {
    icon: Target,
    title: "OUR MISSION",
    desc: "To empower startups and innovators by providing access to the resources, networks, and opportunities they need to grow, scale, and make a global impact.",
  },
  {
    icon: Eye,
    title: "OUR VISION",
    desc: "To make Japan the gateway for global innovation and the most startup-friendly hub in Asia, where ideas, talent, capital, and technologies come together to build the future.",
  },
]

export function AboutVisionMission() {
  return (
    <section className="bg-background py-12 lg:py-14">
      <div className="site-container grid gap-10 lg:grid-cols-3 lg:items-start lg:gap-8">
        <div className="flex flex-col items-start">
          <h2 className="font-heading text-3xl font-bold leading-tight text-navy text-balance sm:text-4xl">
            Learn More About AWAJ
          </h2>
          <span className="mt-4 h-1 w-16 bg-destructive" />

          <p className="mt-8 text-lg font-bold leading-snug text-navy text-pretty">
            AWAJ was founded with a clear belief: startups have the power to
            shape the future, but they need the right ecosystem to grow.
          </p>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground text-pretty">
            We bridge the gap between innovation and opportunity by providing
            access, guidance, and connections that startups cannot build on
            their own.
          </p>

          <Button
            render={<a href="/#contact" />}
            nativeButton={false}
            size="lg"
            className="mt-8 bg-destructive text-white hover:bg-destructive/90"
          >
            Join Our Ecosystem
          </Button>
        </div>

        {CARDS.map((card) => (
          <div
            key={card.title}
            className="flex flex-col rounded-xl border border-border bg-secondary p-8"
          >
            <card.icon className="h-9 w-9 text-destructive" strokeWidth={2} />
            <h3 className="mt-6 text-xl font-bold tracking-wide text-destructive">
              {card.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
              {card.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
