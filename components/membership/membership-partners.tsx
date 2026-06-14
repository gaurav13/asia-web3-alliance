import Image from "next/image"

type Partner =
  | { type: "logo"; name: string; src: string; width: number }
  | { type: "text"; name: string; node: React.ReactNode }

const PARTNERS: Partner[] = [
  { type: "logo", name: "Ripple", src: "/logos/ripple.svg", width: 110 },
  {
    type: "text",
    name: "SBI Group",
    node: (
      <span className="flex items-baseline gap-1.5">
        <span className="font-heading text-2xl font-extrabold italic tracking-tight text-navy">
          SBI
        </span>
        <span className="text-xs font-medium tracking-[0.2em] text-muted-foreground">
          GROUP
        </span>
      </span>
    ),
  },
  {
    type: "text",
    name: "MUFG",
    node: (
      <span className="font-heading text-2xl font-bold tracking-tight text-navy">
        MUFG
      </span>
    ),
  },
  {
    type: "text",
    name: "MIZUHO",
    node: (
      <span className="font-heading text-2xl font-bold tracking-tight text-navy">
        MIZUHO
      </span>
    ),
  },
  {
    type: "text",
    name: "Microsoft",
    node: (
      <span className="flex items-center gap-2">
        <Image
          src="/logos/microsoft.svg"
          alt=""
          width={24}
          height={24}
          className="h-6 w-6 object-contain"
        />
        <span className="text-xl font-normal text-navy">Microsoft</span>
      </span>
    ),
  },
  { type: "logo", name: "AWS", src: "/logos/aws.svg", width: 60 },
  { type: "logo", name: "Google Cloud", src: "/logos/googlecloud.svg", width: 34 },
  { type: "logo", name: "Sony", src: "/logos/sony.svg", width: 100 },
  {
    type: "text",
    name: "TOYOTA",
    node: (
      <span className="font-heading text-xl font-bold tracking-wide text-navy">
        TOYOTA
      </span>
    ),
  },
  {
    type: "text",
    name: "dentsu",
    node: (
      <span className="font-heading text-2xl font-bold tracking-tight text-navy">
        dentsu
      </span>
    ),
  },
  {
    type: "text",
    name: "UTEC",
    node: (
      <span className="flex flex-col items-center leading-none">
        <span className="font-heading text-xl font-bold tracking-tight text-navy">
          UTEC
        </span>
        <span className="mt-1 text-[8px] tracking-[0.15em] text-muted-foreground">
          THE UNIVERSITY OF TOKYO
        </span>
      </span>
    ),
  },
  {
    type: "text",
    name: "DG Daiwa Ventures",
    node: (
      <span className="font-heading text-lg font-semibold tracking-tight text-navy">
        DG Daiwa Ventures
      </span>
    ),
  },
]

export function MembershipPartners() {
  return (
    <section className="bg-background py-16">
      <div className="site-container">
        <h2 className="text-center font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          STRATEGIC ECOSYSTEM PARTNERS
        </h2>
        <span className="mx-auto mt-4 block h-1 w-12 bg-gold" />

        <div className="mt-12 grid grid-cols-2 items-center gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {PARTNERS.map((partner) => (
            <div
              key={partner.name}
              className="flex h-12 items-center justify-center px-2 opacity-80 transition-opacity hover:opacity-100"
            >
              {partner.type === "logo" ? (
                <Image
                  src={partner.src || "/placeholder.svg"}
                  alt={partner.name}
                  width={partner.width}
                  height={40}
                  className="h-7 w-auto object-contain"
                />
              ) : (
                partner.node
              )}
            </div>
          ))}
        </div>

        <p className="mx-auto mt-12 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground text-pretty">
          AWAJ partners with leading organizations to create opportunities and
          drive innovation across borders.
        </p>
      </div>
    </section>
  )
}
