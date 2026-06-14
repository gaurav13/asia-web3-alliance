"use client"

import { useRef } from "react"
import Image from "next/image"
import { ArrowRight, ArrowUpRight } from "lucide-react"

const PROGRAMS = [
  {
    title: "JAPAN MARKET ENTRY",
    desc: "Navigate Japan's market with confidence and the right partners.",
    img: "/images/program-market.png",
  },
  {
    title: "INVESTOR ACCESS",
    desc: "Connect with leading investors and secure growth capital.",
    img: "/images/program-investor.png",
  },
  {
    title: "ACCELERATOR PROGRAM",
    desc: "Scale faster with mentorship, resources, and global connections.",
    img: "/images/program-accelerator.png",
  },
]

const EVENTS = [
  {
    title: "WEB3 SALON VC CONNECT",
    desc: "Exclusive networking for founders and investors.",
    img: "/images/event-salon.png",
  },
  {
    title: "INVESTOR SUMMIT",
    desc: "Connecting global capital with Japan & APAC.",
    img: "/images/event-summit.png",
  },
  {
    title: "GOVERNMENT INNOVATION FORUM",
    desc: "Policy, programs and partnerships for innovation.",
    img: "/images/event-forum.png",
  },
]

function useDragScroll() {
  const ref = useRef<HTMLDivElement>(null)
  return ref
}

export function ProgramsEventsSection() {
  const programsRef = useDragScroll()
  const eventsRef = useDragScroll()

  return (
    <section id="programs" className="bg-background py-20">
      <div className="site-container grid gap-12 lg:grid-cols-2">
        {/* Programs */}
        <div className="min-w-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <h2 className="text-xs font-semibold tracking-widest text-muted-foreground">
                STRATEGIC GROWTH PROGRAMS
              </h2>
            </div>
            <a
              href="#programs"
              className="flex items-center gap-1 text-[11px] font-semibold tracking-wide text-primary hover:underline"
            >
              VIEW ALL PROGRAMS <ArrowRight className="h-3 w-3" />
            </a>
          </div>

          <div
            ref={programsRef}
            className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]"
          >
            {PROGRAMS.map((item) => (
              <article
                key={item.title}
                className="group w-60 shrink-0 snap-start overflow-hidden rounded-lg border border-border bg-card shadow-sm"
              >
                <div className="relative h-32 w-full overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="240px"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-xs font-bold tracking-wide text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Events */}
        <div className="min-w-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <h2 className="text-xs font-semibold tracking-widest text-muted-foreground">
                FLAGSHIP EVENTS
              </h2>
            </div>
            <a
              href="#events"
              className="flex items-center gap-1 text-[11px] font-semibold tracking-wide text-primary hover:underline"
            >
              VIEW ALL EVENTS <ArrowRight className="h-3 w-3" />
            </a>
          </div>

          <div
            ref={eventsRef}
            className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]"
            id="events"
          >
            {EVENTS.map((item) => (
              <article
                key={item.title}
                className="group relative w-60 shrink-0 snap-start overflow-hidden rounded-lg shadow-sm"
              >
                <div className="relative h-48 w-full">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="240px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 text-navy-foreground">
                  <h3 className="text-xs font-bold tracking-wide">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-navy-foreground/75">
                    {item.desc}
                  </p>
                  <ArrowUpRight className="mt-2 h-4 w-4 text-gold" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
