import Image from "next/image"
import { Landmark, Users, Handshake, ArrowRight } from "lucide-react"

const PILLARS = [
  {
    icon: Landmark,
    title: "GOVERNMENT",
    image: "/images/about-government.png",
  },
  {
    icon: Users,
    title: "INVESTORS",
    image: "/images/about-investors.png",
  },
  {
    icon: Handshake,
    title: "CORPORATES",
    image: "/images/about-corporates.png",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="bg-background py-20">
      <div className="site-container">
        <div className="grid gap-10 lg:grid-cols-5 lg:items-center">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary" />
              <span className="text-xs font-semibold tracking-widest text-primary">
                ABOUT AWAJ
              </span>
            </div>
            <h2 className="mt-5 font-heading text-4xl font-bold leading-tight text-foreground text-balance sm:text-5xl">
              We Build What Startups Cannot Build Alone
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              AWAJ is the gateway to Japan&apos;s innovation ecosystem. We create
              connections, open doors, and build bridges between global
              innovators and the right partners in Japan.
            </p>
            <a
              href="#ecosystem"
              className="mt-8 inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-primary transition-colors hover:text-primary/80"
            >
              LEARN MORE ABOUT AWAJ <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="flex flex-col gap-2 lg:col-span-3 sm:h-60 sm:flex-row sm:gap-3">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="group relative h-48 overflow-hidden rounded-xl sm:h-auto sm:flex-1 sm:-skew-x-6 sm:rounded-lg"
              >
                <div className="absolute inset-0 sm:skew-x-6 sm:scale-125">
                  <Image
                    src={pillar.image || "/placeholder.svg"}
                    alt={pillar.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/30 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-4 text-navy-foreground sm:skew-x-6">
                  <pillar.icon className="h-5 w-5 text-gold" />
                  <span className="text-sm font-bold tracking-wide">
                    {pillar.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
