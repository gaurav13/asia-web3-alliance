"use client"

import { useRef } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

type Partner =
  | { type: "logo"; name: string; src: string; invert?: boolean; width: number }
  | { type: "text"; name: string; node: React.ReactNode }

const PARTNERS: Partner[] = [
  { type: "logo", name: "Ripple", src: "/logos/ripple.svg", invert: true, width: 120 },
  {
    type: "text",
    name: "SBI Group",
    node: (
      <span className="flex flex-col items-center leading-none">
        <span className="font-heading text-2xl font-extrabold italic tracking-tight text-navy-foreground">
          SBI
        </span>
        <span className="mt-1 text-[10px] font-medium tracking-[0.3em] text-navy-foreground/70">
          GROUP
        </span>
      </span>
    ),
  },
  {
    type: "text",
    name: "MUFG",
    node: (
      <span className="font-heading text-2xl font-bold tracking-tight text-navy-foreground">
        MUFG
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
        <span className="font-sans text-xl font-normal text-navy-foreground">
          Microsoft
        </span>
      </span>
    ),
  },
  { type: "logo", name: "AWS", src: "/logos/aws.svg", invert: true, width: 64 },
  { type: "logo", name: "Sony", src: "/logos/sony.svg", invert: true, width: 110 },
  {
    type: "text",
    name: "SoftBank",
    node: (
      <span className="font-heading text-2xl font-semibold tracking-tight text-navy-foreground">
        SoftBank
      </span>
    ),
  },
  { type: "logo", name: "Google Cloud", src: "/logos/googlecloud.svg", width: 36 },
]

export function PartnersSection() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scrollBy = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 280, behavior: "smooth" })
  }

  return (
    <section id="partners" className="bg-navy py-10 text-navy-foreground">
      <div className="site-container">
        <h2 className="text-xs font-semibold tracking-[0.25em] text-navy-foreground/80">
          STRATEGIC PARTNERS
        </h2>

        <div className="mt-6 flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Previous partners"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-navy-foreground/60 transition-colors hover:text-navy-foreground"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            ref={scrollRef}
            className="flex flex-1 items-center gap-0 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PARTNERS.map((partner, i) => (
              <div key={partner.name} className="flex items-center">
                {i > 0 && (
                  <span className="mx-6 h-10 w-px shrink-0 bg-navy-foreground/15 sm:mx-8" />
                )}
                <div className="flex h-12 min-w-[120px] shrink-0 items-center justify-center px-2">
                  {partner.type === "logo" ? (
                    <Image
                      src={partner.src || "/placeholder.svg"}
                      alt={partner.name}
                      width={partner.width}
                      height={40}
                      className={
                        partner.invert
                          ? "h-8 w-auto object-contain opacity-90 [filter:brightness(0)_invert(1)]"
                          : "h-8 w-auto object-contain"
                      }
                    />
                  ) : (
                    partner.node
                  )}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label="Next partners"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-navy-foreground/60 transition-colors hover:text-navy-foreground"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
