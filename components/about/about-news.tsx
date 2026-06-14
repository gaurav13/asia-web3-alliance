import { ArrowRight, MapPin, Calendar, Users, Globe } from "lucide-react"

const EVENTS = [
  {
    month: "JUN",
    day: "18",
    title: "AWAJ Web3 Summit Tokyo 2025",
    location: "Tokyo, Japan",
    type: "Hybrid Event",
    typeIcon: Globe,
  },
  {
    month: "JUL",
    day: "05",
    title: "Web3 Investor Meetup",
    location: "Tokyo, Japan",
    type: "Private Event",
    typeIcon: Users,
  },
  {
    month: "JUL",
    day: "22",
    title: "AWAJ Asia Tour: Singapore",
    location: "Singapore",
    type: "In-person Event",
    typeIcon: MapPin,
  },
]

const NEWS = [
  {
    tag: "WEB3\nSUMMIT",
    title: "AWAJ Web3 Summit Tokyo 2025 announced",
    date: "May 15, 2025",
  },
  {
    tag: "PARTNERSHIP",
    title: "AWAJ partners with leading Web3 ecosystem players",
    date: "May 02, 2025",
  },
  {
    tag: "WEB3\nEDUCATION",
    title: "AWAJ launches Web3 Education Program for Students",
    date: "Apr 20, 2025",
  },
]

export function AboutNews() {
  return (
    <section className="bg-background py-12 lg:py-14">
      <div className="site-container grid gap-6 lg:grid-cols-2">
        {/* Upcoming Events */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold text-destructive">
              UPCOMING EVENTS
            </h2>
            <a
              href="/#events"
              className="inline-flex items-center gap-1 text-xs font-semibold tracking-wide text-destructive hover:underline"
            >
              VIEW ALL EVENTS <ArrowRight className="h-3 w-3" />
            </a>
          </div>

          <ul className="mt-5 flex flex-col">
            {EVENTS.map((event) => (
              <li
                key={event.title}
                className="flex items-center gap-4 border-t border-border py-4 first:border-t-0"
              >
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-md border border-destructive/30 bg-destructive/5 text-destructive">
                  <span className="text-[10px] font-semibold tracking-widest">
                    {event.month}
                  </span>
                  <span className="font-heading text-xl font-bold leading-none">
                    {event.day}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-foreground text-pretty">
                    {event.title}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {event.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <event.typeIcon className="h-3.5 w-3.5" />
                      {event.type}
                    </span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-foreground" />
              </li>
            ))}
          </ul>
        </div>

        {/* Latest News */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold text-navy">
              LATEST NEWS
            </h2>
            <a
              href="/#news"
              className="inline-flex items-center gap-1 text-xs font-semibold tracking-wide text-navy hover:underline"
            >
              VIEW ALL NEWS <ArrowRight className="h-3 w-3" />
            </a>
          </div>

          <ul className="mt-5 flex flex-col">
            {NEWS.map((item) => (
              <li
                key={item.title}
                className="flex items-center gap-4 border-t border-border py-4 first:border-t-0"
              >
                <div className="flex h-14 w-24 shrink-0 flex-col items-center justify-center rounded-md bg-navy px-2 text-center text-navy-foreground">
                  <span className="whitespace-pre-line text-[11px] font-bold leading-tight tracking-wide">
                    {item.tag}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-foreground text-pretty">
                    {item.title}
                  </h3>
                  <div className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    {item.date}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-foreground" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
