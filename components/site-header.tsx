"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { AwajLogo } from "@/components/awaj-logo"

const NAV_LINKS = [
  { label: "About AWAJ", href: "/about" },
  { label: "Programs", href: "/#programs" },
  { label: "Accelerator", href: "/accelerator" },
  { label: "Membership", href: "/membership" },
  { label: "Investors", href: "/membership" },
  { label: "Events", href: "/#events" },
  { label: "Partners", href: "/#partners" },
  { label: "Insights", href: "/about" },
  { label: "Contact", href: "/#contact" },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-[#060b14] transition-shadow duration-300 ${
        scrolled ? "shadow-lg shadow-black/40" : ""
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_140%_at_50%_120%,rgba(32,72,130,0.5),transparent_68%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060b14] via-[#060b14]/95 to-transparent"
        aria-hidden="true"
      />

      <div className="site-container relative grid h-[72px] grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <a href="/#home" className="justify-self-start">
          <AwajLogo className="h-10 w-auto sm:h-11" />
        </a>

        <nav className="hidden items-center justify-center gap-3 lg:flex xl:gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="whitespace-nowrap text-sm font-normal text-white/90 transition-colors duration-200 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-self-end gap-3">
          <a
            href="/#contact"
            className="hidden rounded-md bg-[#E61F26] px-5 py-2.5 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#c91b21] lg:inline-flex"
          >
            Join AWAJ
          </a>
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="site-container relative border-t border-white/10 bg-[#060b14] py-4 lg:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm text-white/90 transition-colors duration-200 hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <a
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="block w-full rounded-md bg-[#E61F26] px-5 py-2.5 text-center text-sm font-bold text-white transition-colors duration-200 hover:bg-[#c91b21]"
              >
                Join AWAJ
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
