import { SiteHeader } from "@/components/site-header"
import { AboutHero } from "@/components/about/about-hero"
import { AboutAccessGap } from "@/components/about/about-access-gap"
import { AboutVisionMission } from "@/components/about/about-vision-mission"
import { AboutFramework } from "@/components/about/about-framework"
import { AboutNews } from "@/components/about/about-news"
import { AboutLeadership } from "@/components/about/about-leadership"
import { CtaFooter } from "@/components/cta-footer"

export const metadata = {
  title: "About AWAJ | Asia Web3 Alliance Japan",
  description:
    "AWAJ is an ecosystem platform connecting startups, investors, corporations, government stakeholders, mentors, and industry leaders across Japan and Asia-Pacific.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <AboutHero />
      <AboutAccessGap />
      <AboutVisionMission />
      <AboutFramework />
      <AboutLeadership />
      <AboutNews />
      <CtaFooter />
    </main>
  )
}
