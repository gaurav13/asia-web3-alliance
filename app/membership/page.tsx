import { SiteHeader } from "@/components/site-header"
import { MembershipHero } from "@/components/membership/membership-hero"
import { MembershipStakeholders } from "@/components/membership/membership-stakeholders"
import { MembershipGateway } from "@/components/membership/membership-gateway"
import { MembershipPartners } from "@/components/membership/membership-partners"
import { MembershipOptions } from "@/components/membership/membership-options"
import { MembershipJoinBanner } from "@/components/membership/membership-join-banner"
import { CtaFooter } from "@/components/cta-footer"

export const metadata = {
  title: "Membership | Asia Web3 Alliance Japan",
  description:
    "Access the relationships that matter. AWAJ membership connects startups, investors, and corporations with Japan's innovation ecosystem, government, and capital networks.",
}

export default function MembershipPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <MembershipHero />
      <MembershipStakeholders />
      <MembershipGateway />
      <MembershipPartners />
      <MembershipOptions />
      <MembershipJoinBanner />
      <CtaFooter />
    </main>
  )
}
