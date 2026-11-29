"use client"

import { ImagePlus, UserRound } from "lucide-react"

import { Tilt3D } from "@/components/motion/tilt-3d"
import { PORTFOLIO_PROFILE } from "@/lib/data/portfolio"

export function PortraitPlaceholder() {
  const { src, alt, caption } = PORTFOLIO_PROFILE.portrait

  return (
    <Tilt3D maxTilt={6} className="mx-auto w-full max-w-sm">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/20">
        {/* Architectural corner markers */}
        <span
          aria-hidden="true"
          className="absolute top-3 left-3 z-10 h-4 w-4 border-t border-l border-primary/60"
        />
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 z-10 h-4 w-4 border-t border-r border-primary/60"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-3 z-10 h-4 w-4 border-b border-l border-primary/60"
        />
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 z-10 h-4 w-4 border-r border-b border-primary/60"
        />

        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="architectural-grid relative flex h-full w-full flex-col items-center justify-center gap-5 p-8 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-primary/40 bg-background/80 shadow-inner">
              <UserRound className="h-9 w-9 text-primary" />
            </div>

            <div className="space-y-2 rounded-xl border border-border/80 bg-background/85 px-5 py-4 backdrop-blur-sm">
              <div className="flex items-center justify-center gap-2 font-mono text-[11px] tracking-[0.16em] text-primary uppercase">
                <ImagePlus className="h-3.5 w-3.5" />
                <span>Portrait Slot</span>
              </div>
              <p className="font-serif text-lg font-medium text-foreground">
                {alt}
              </p>
              <p className="font-mono text-[11px] leading-relaxed text-muted-foreground">
                {caption}
              </p>
            </div>
          </div>
        )}
      </div>
    </Tilt3D>
  )
}
