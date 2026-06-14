import { SiteHeader } from "@/components/site-header"
import { AcceleratorHero } from "@/components/accelerator/accelerator-hero"
import { AcceleratorPrograms } from "@/components/accelerator/accelerator-programs"
import { AcceleratorProcess } from "@/components/accelerator/accelerator-process"
import { AcceleratorEcosystemBand } from "@/components/accelerator/accelerator-ecosystem-band"
import { AcceleratorPartnersModel } from "@/components/accelerator/accelerator-partners-model"
import { AcceleratorCtaBanner } from "@/components/accelerator/accelerator-cta-banner"
import { CtaFooter } from "@/components/cta-footer"

export const metadata = {
  title: "Accelerator | Asia Web3 Alliance Japan",
  description:
    "AWAJ Accelerator connects startups with government ecosystem access, strategic partners, investors, and industry leaders to help you scale in Japan and across Asia-Pacific.",
}

export default function AcceleratorPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <AcceleratorHero />
      <AcceleratorPrograms />
      <AcceleratorProcess />
      <AcceleratorEcosystemBand />
      <AcceleratorPartnersModel />
      <AcceleratorCtaBanner />
      <CtaFooter />
    </main>
  )
}
