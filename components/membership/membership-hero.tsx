import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function MembershipHero() {
  return (
    <section className="relative overflow-hidden bg-navy pt-16 text-navy-foreground">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/images/hero-banner.png)" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/30"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy to-transparent"
        aria-hidden="true"
      />

      <div className="site-container relative flex items-center py-20 lg:py-24">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-xs font-semibold tracking-widest text-gold">
              MEMBERSHIP
            </span>
          </div>

          <h1 className="mt-6 font-heading text-4xl font-bold leading-[1.08] text-balance sm:text-5xl lg:text-6xl">
            Access the <span className="text-gold">Relationships</span>
            <br />
            That Matter
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-navy-foreground/80">
            AWAJ connects startups, investors, corporations, government
            stakeholders, mentors, and ecosystem leaders across Japan and
            Asia-Pacific.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Button
              render={<a href="#membership-options" />}
              nativeButton={false}
              size="lg"
              className="w-full bg-destructive text-white hover:bg-destructive/90 sm:w-auto"
            >
              BECOME A MEMBER <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              render={<a href="/#contact" />}
              nativeButton={false}
              size="lg"
              variant="outline"
              className="w-full border-white/40 bg-transparent text-navy-foreground hover:bg-white/10 hover:text-navy-foreground sm:w-auto"
            >
              SCHEDULE A MEETING <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
