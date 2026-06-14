import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AwajLogo } from "@/components/awaj-logo"

const FOOTER_LINKS = [
  {
    title: "Organization",
    links: ["About AWAJ", "Leadership", "Membership", "Careers"],
  },
  {
    title: "Programs",
    links: ["Market Entry", "Investor Access", "Accelerator", "Events"],
  },
  {
    title: "Resources",
    links: ["News", "Partners", "Reports", "Contact"],
  },
]

export function CtaFooter() {
  return (
    <footer id="contact" className="bg-navy text-navy-foreground">
      {/* CTA banner */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/cta-bg.png)" }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-navy/85" aria-hidden="true" />
        <div className="relative site-container flex flex-col items-start gap-8 py-16 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-heading text-4xl font-bold leading-tight text-balance sm:text-5xl">
              BUILD YOUR FUTURE IN JAPAN
            </h2>
            <div className="mt-4 h-1 w-12 bg-primary" />
            <p className="mt-4 text-sm leading-relaxed text-navy-foreground/75">
              Access government relationships, investor networks, corporate
              partnerships, and market opportunities that drive long-term growth.
            </p>
          </div>
          <div className="flex w-full flex-col gap-4 sm:flex-row sm:flex-wrap lg:w-auto">
            <Button
              render={<a href="#contact" />}
              nativeButton={false}
              size="lg"
              className="w-full bg-gold text-gold-foreground hover:bg-gold/90 sm:w-auto"
            >
              JOIN AWAJ <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              render={<a href="#contact" />}
              nativeButton={false}
              size="lg"
              variant="outline"
              className="w-full border-white/30 bg-transparent text-navy-foreground hover:bg-white/10 hover:text-navy-foreground sm:w-auto"
            >
              SCHEDULE A CONSULTATION <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer links */}
      <div className="border-t border-white/10">
        <div className="site-container grid gap-10 py-14 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <a href="#home" className="flex items-center">
              <AwajLogo className="h-11 w-auto" />
            </a>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-navy-foreground/60">
              Connecting startups, investors, corporations, and government
              institutions across Japan and Asia-Pacific.
            </p>
          </div>

          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold tracking-widest text-gold">
                {col.title.toUpperCase()}
              </h3>
              <ul className="mt-4 space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs text-navy-foreground/70 transition-colors hover:text-gold"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10">
          <div className="site-container flex flex-col items-center justify-between gap-3 py-6 text-center text-[11px] text-navy-foreground/50 sm:flex-row sm:text-left">
            <p>© {new Date().getFullYear()} Asia Web3 Alliance Japan. All rights reserved.</p>
            <div className="flex gap-5">
              <a href="#" className="hover:text-gold">Privacy Policy</a>
              <a href="#" className="hover:text-gold">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
