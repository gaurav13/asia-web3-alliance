import Image from "next/image"
import { cn } from "@/lib/utils"

export function AwajLogo({ className }: { className?: string }) {
  return (
    <Image
      src="/images/awaj-logo.png"
      alt="AWAJ — Asia Web3 Alliance Japan"
      width={320}
      height={120}
      priority
      className={className}
    />
  )
}

export function AwajBrand({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative h-11 w-14 shrink-0 overflow-hidden">
        <Image
          src="/images/awaj-logo.png"
          alt=""
          width={320}
          height={120}
          priority
          className="h-11 w-auto max-w-none"
          aria-hidden
        />
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-base font-bold tracking-wide text-white sm:text-lg">
          AWAJ
        </span>
        <span className="text-[10px] text-gray-400 sm:text-[11px]">
          Asia Web3 Alliance Japan
        </span>
      </div>
    </div>
  )
}
