import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AcceleratorCtaBanner() {
  return (
    <section className="relative overflow-hidden bg-navy py-16 text-navy-foreground sm:py-20">
      <div
        className="absolute inset-y-0 right-0 w-1/2 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url(/images/cta-bg.png)" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-transparent"
        aria-hidden="true"
      />
      <div className="relative site-container">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl font-bold leading-tight text-balance sm:text-4xl">
              Accelerate Your Growth With AWAJ
            </h2>
            <p className="mt-3 font-semibold tracking-wide text-destructive">
              Build Partnerships. Access Markets. Scale Globally.
            </p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-navy-foreground/80">
              Join a global community of founders and innovators building the
              future. Apply to our accelerator programs and unlock the ecosystem
              you need to scale.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
            <Button
              render={<a href="#accelerator-programs" />}
              nativeButton={false}
              size="lg"
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              APPLY FOR A PROGRAM <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              render={<a href="/#contact" />}
              nativeButton={false}
              size="lg"
              variant="outline"
              className="border-white/40 bg-transparent text-navy-foreground hover:bg-white/10 hover:text-navy-foreground"
            >
              CONTACT ACCELERATOR TEAM <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
