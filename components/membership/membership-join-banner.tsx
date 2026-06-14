export function MembershipJoinBanner() {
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
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-bold leading-tight text-balance sm:text-4xl">
            Join the Ecosystem Behind{" "}
            <span className="text-gold">Growth</span>
          </h2>
          <div className="mt-6 space-y-2 text-sm leading-relaxed text-navy-foreground/80">
            <p>Not a networking club.</p>
            <p>Not a directory.</p>
            <p>
              AWAJ is an ecosystem platform connecting startups, investors,
              corporations, government stakeholders, and industry leaders.
            </p>
          </div>
          <p className="mt-6 font-semibold tracking-wide text-gold">
            Build Relationships. Create Opportunities. Expand Globally.
          </p>
        </div>
      </div>
    </section>
  )
}
