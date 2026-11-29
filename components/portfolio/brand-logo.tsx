import { cn } from "@/lib/utils"

interface BrandLogoProps {
  className?: string
}

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Dil Afsana Swarna Monogram"
      className={cn("h-9 w-9 text-primary", className)}
    >
      {/* Chamfered architectural outer frame */}
      <polygon
        points="10,2 34,2 42,10 42,34 34,42 10,42 2,34 2,10"
        className="fill-primary/10 stroke-primary/50 transition-colors group-hover:fill-primary/15 group-hover:stroke-primary"
        strokeWidth="1.25"
      />

      {/* Inner hairline border */}
      <polygon
        points="12,5.5 32,5.5 38.5,12 38.5,32 32,38.5 12,38.5 5.5,32 5.5,12"
        className="stroke-primary/25"
        strokeWidth="0.75"
      />

      {/* Interlocking D + S vector monogram */}
      {/* D stem & curve */}
      <path
        d="M12.5 13.5V30.5M12.5 13.5H17.5C22.2 13.5 25 16.8 25 22C25 27.2 22.2 30.5 17.5 30.5H12.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* S curve interwoven */}
      <path
        d="M31.5 16.2C31.5 14.4 29.6 13.5 27.4 13.5C25.1 13.5 23.4 14.7 23.4 16.6C23.4 18.7 25.4 19.6 27.6 20.4C29.8 21.2 31.8 22.2 31.8 24.6C31.8 26.9 29.8 28.4 27.3 28.4C24.9 28.4 23.1 27.2 23.1 25.3"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Fine horizontal accent bar */}
      <line
        x1="15.5"
        y1="34"
        x2="28.5"
        y2="34"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        className="opacity-65"
      />
    </svg>
  )
}
