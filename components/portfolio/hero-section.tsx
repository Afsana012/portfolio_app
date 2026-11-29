"use client"

import * as React from "react"
import { ArrowDownRight, ArrowUpRight, Terminal } from "lucide-react"

import { HeroMonolith } from "@/components/three/hero-monolith"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { PORTFOLIO_PROFILE } from "@/lib/data/portfolio"
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

export function HeroSection() {
  const containerRef = React.useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
      tl.from("[data-hero-reveal]", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
      }).from(
        "[data-hero-visual]",
        {
          scale: 0.94,
          opacity: 0,
          duration: 1.0,
        },
        "-=0.55"
      )
    },
    { scope: containerRef }
  )

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden border-b border-border/60"
    >
      <div
        aria-hidden="true"
        className="architectural-grid pointer-events-none absolute inset-0 opacity-[0.22] mask-[radial-gradient(ellipse_at_center,black_30%,transparent_78%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:py-28 lg:grid-cols-12 lg:gap-8 lg:py-32">
        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          <div data-hero-reveal>
            <Badge
              variant="outline"
              className="gap-2 border-primary/35 bg-primary/5 px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-primary uppercase"
            >
              <Terminal className="h-3.5 w-3.5" />
              {PORTFOLIO_PROFILE.role}
            </Badge>
          </div>

          <div className="space-y-3" data-hero-reveal>
            <p className="font-mono text-xs tracking-[0.22em] text-muted-foreground uppercase">
              {PORTFOLIO_PROFILE.name}
            </p>
            <h1 className="font-serif text-4xl leading-[1.06] font-medium tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {PORTFOLIO_PROFILE.headline}
            </h1>
          </div>

          <p
            data-hero-reveal
            className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {PORTFOLIO_PROFILE.subheadline}
          </p>

          <div
            data-hero-reveal
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href="#work"
              className={cn(buttonVariants({ size: "lg" }), "gap-2 px-6")}
            >
              Explore Work
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "gap-2 border-border/80 bg-card/50 px-6"
              )}
            >
              Initiate Conversation
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div
            data-hero-reveal
            className="flex items-center gap-3 pt-4 font-mono text-xs text-muted-foreground"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-primary" />
            <span>{PORTFOLIO_PROFILE.availability}</span>
          </div>
        </div>

        <div data-hero-visual className="relative lg:col-span-5">
          <div className="relative mx-auto max-w-[440px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-8 rounded-full bg-primary/10 blur-3xl"
            />
            <HeroMonolith />
            <div className="mt-2 flex items-center justify-between border-t border-border/60 pt-3 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
              <span>Interactive 3D Monolith</span>
              <span>Move cursor to inspect</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
