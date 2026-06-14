import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { RealityPurposeSection } from "@/components/reality-purpose-section"
import { InstitutionsBar } from "@/components/institutions-bar"
import { AboutSection } from "@/components/about-section"
import { EcosystemSection } from "@/components/ecosystem-section"
import { LeadershipSection } from "@/components/leadership-section"
import { ProgramsEventsSection } from "@/components/programs-events-section"
import { PartnersSection } from "@/components/partners-section"
import { CtaFooter } from "@/components/cta-footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <HeroSection />
      <RealityPurposeSection />
      <InstitutionsBar />
      <AboutSection />
      <EcosystemSection />
      <PartnersSection />
      <LeadershipSection />
      <ProgramsEventsSection />
      <CtaFooter />
    </main>
  )
}
