"use client"

import * as React from "react"

import { PortraitPlaceholder } from "@/components/portfolio/portrait-placeholder"
import { Separator } from "@/components/ui/separator"
import { PORTFOLIO_PROFILE } from "@/lib/data/portfolio"
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap"

export function AboutSection() {
  const sectionRef = React.useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      gsap.from("[data-about-item]", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="about"
      ref={sectionRef}
      className="border-b border-border/60 py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-12">
        <div data-about-item className="lg:col-span-5">
          <PortraitPlaceholder />
        </div>

        <div className="space-y-8 lg:col-span-7">
          <div data-about-item className="space-y-3">
            <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">
              01 · Profile &amp; Philosophy
            </p>
            <h2 className="font-serif text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl">
              {PORTFOLIO_PROFILE.about.heading}
            </h2>
          </div>

          <div
            data-about-item
            className="space-y-4 text-base leading-relaxed text-muted-foreground"
          >
            {PORTFOLIO_PROFILE.about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <Separator className="bg-border/70" />

          <div
            data-about-item
            className="grid gap-6 sm:grid-cols-3"
          >
            {PORTFOLIO_PROFILE.about.highlights.map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
                  {item.label}
                </p>
                <p className="text-sm font-medium text-foreground">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
