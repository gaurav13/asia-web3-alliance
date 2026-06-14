import { Check } from "lucide-react"

const INSTITUTIONS = [
  { name: "内閣府", sub: "Cabinet Office" },
  { name: "経済産業省", sub: "METI" },
  { name: "総務省", sub: "MIC" },
  { name: "金融庁", sub: "Financial Services Agency" },
  { name: "デジタル庁", sub: "Digital Agency" },
  { name: "JICA", sub: "" },
  { name: "東京都", sub: "Tokyo Metropolitan Government" },
]

export function InstitutionsBar() {
  return (
    <section className="border-b border-border bg-background py-14">
      <div className="site-container">
        <h2 className="text-center text-base font-bold tracking-wide text-foreground">
          WORKING TOGETHER WITH JAPAN&apos;S GOVERNMENT &amp; INSTITUTIONS
        </h2>

        <div className="mt-10 grid grid-cols-2 items-start gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-7">
          {INSTITUTIONS.map((inst) => (
            <div
              key={inst.name}
              className="flex flex-col items-center gap-2 text-center"
            >
              <span className="font-heading text-xl font-bold text-navy">
                {inst.name}
              </span>
              {inst.sub && (
                <span className="text-[11px] leading-tight text-muted-foreground">
                  {inst.sub}
                </span>
              )}
              <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold tracking-widest text-gold">
                <Check className="h-3 w-3" />
                CONNECTED
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
