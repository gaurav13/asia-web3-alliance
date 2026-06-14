"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import {
  Landmark,
  Rocket,
  Globe2,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const PRESIDENT = {
  name: "Hinza Asif",
  role: "PRESIDENT",
  img: "/images/president.png",
  tags: [
    { icon: Landmark, label: "Government Relations" },
    { icon: Rocket, label: "Startup Ecosystem" },
    { icon: Globe2, label: "International Expansion" },
  ],
}

const BOARD = [
  { name: "Takeshi Sakurai", role: "VICE PRESIDENT", img: "/images/board-1.png" },
  { name: "Yuko Nagasawa", role: "DIRECTOR", img: "/images/board-2.png" },
  { name: "Toshiaki Endo", role: "DIRECTOR", img: "/images/board-3.png" },
  { name: "Kenji Morita", role: "DIRECTOR", img: "/images/board-4.png" },
  { name: "Hideki Takahashi", role: "ADVISORY BOARD", img: "/images/board-5.png" },
  { name: "Tetsuji Fujita", role: "ADVISORY BOARD", img: "/images/board-6.png" },
]

function useVisibleCount() {
  const [count, setCount] = useState(4)

  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth
      if (w < 640) return 1
      if (w < 1024) return 2
      return 4
    }
    const update = () => setCount(compute())
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  return count
}

export function AboutLeadership() {
  const visible = useVisibleCount()
  const [start, setStart] = useState(0)
  const maxStart = Math.max(0, BOARD.length - visible)

  useEffect(() => {
    setStart((s) => Math.min(s, Math.max(0, BOARD.length - visible)))
  }, [visible])

  const prev = () => setStart((s) => Math.max(0, s - 1))
  const next = () => setStart((s) => Math.min(maxStart, s + 1))

  return (
    <section className="bg-secondary py-12 lg:py-14">
      <div className="site-container">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-gold" />
          <h2 className="text-xs font-semibold tracking-widest text-muted-foreground">
            LEADERSHIP &amp; ADVISORY COUNCIL
          </h2>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[340px_1fr] lg:items-stretch">
          {/* President card */}
          <div className="flex min-w-0 gap-4 rounded-lg border border-border bg-card p-4 shadow-sm sm:p-5">
            <div className="relative h-36 w-24 shrink-0 overflow-hidden rounded-md sm:h-44 sm:w-32">
              <Image
                src={PRESIDENT.img}
                alt={PRESIDENT.name}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 96px, 128px"
              />
            </div>
            <div className="flex min-w-0 flex-col justify-center">
              <span className="text-[10px] font-semibold tracking-widest text-gold">
                {PRESIDENT.role}
              </span>
              <h3 className="mt-1 font-heading text-xl font-bold text-foreground sm:text-2xl">
                {PRESIDENT.name}
              </h3>
              <ul className="mt-3 space-y-2">
                {PRESIDENT.tags.map((tag) => (
                  <li
                    key={tag.label}
                    className="flex items-center gap-2 text-xs text-muted-foreground"
                  >
                    <tag.icon className="h-3.5 w-3.5 shrink-0 text-gold" />
                    <span className="min-w-0 text-pretty">{tag.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Board slider */}
          <div className="relative min-w-0">
            <div className="overflow-hidden">
              <div
                className="flex gap-4 transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(calc(-${start} * (100% + 1rem) / ${visible}))`,
                }}
              >
                {BOARD.map((member) => (
                  <div
                    key={member.name}
                    className="shrink-0"
                    style={{
                      width: `calc((100% - ${visible - 1} * 1rem) / ${visible})`,
                    }}
                  >
                    <div className="overflow-hidden rounded-lg border border-border bg-card shadow-sm">
                      <div className="relative aspect-[3/4] w-full">
                        <Image
                          src={member.img}
                          alt={member.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1024px) 50vw, 200px"
                        />
                      </div>
                      <div className="p-3">
                        <span className="text-[9px] font-semibold tracking-widest text-gold">
                          {member.role}
                        </span>
                        <h4 className="mt-1 text-sm font-bold text-foreground">
                          {member.name}
                        </h4>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={prev}
              disabled={start === 0}
              aria-label="Previous"
              className="absolute -left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-md transition disabled:opacity-30"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              disabled={start === maxStart}
              aria-label="Next"
              className="absolute -right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-md transition disabled:opacity-30"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Button
            render={<a href="/#leadership" />}
            nativeButton={false}
            variant="outline"
            className="border-gold/50 bg-transparent text-foreground hover:bg-gold/10"
          >
            VIEW FULL BOARD <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
