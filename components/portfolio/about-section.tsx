"use client"

import * as React from "react"
import Image from "next/image"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ABOUT_CONTENT, PORTFOLIO_PROFILE } from "@/lib/data/portfolio"
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap"

export function AboutSection() {
  const sectionRef = React.useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      gsap.from("[data-about-reveal]", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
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
      className="border-b border-border/80 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div data-about-reveal className="mb-10 space-y-2">
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            Introduction
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {ABOUT_CONTENT.heading}
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Photo + Multidisciplinary Pillars */}
          <div data-about-reveal className="space-y-6 lg:col-span-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
              <Image
                src={PORTFOLIO_PROFILE.portrait.src}
                alt={PORTFOLIO_PROFILE.portrait.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 360px"
                className="object-cover object-top"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {ABOUT_CONTENT.pillars.map((pillar) => (
                <Card
                  key={pillar.title}
                  className="border-border/80 bg-card/80"
                >
                  <CardContent className="p-3.5">
                    <p className="text-xs font-semibold text-primary">
                      {pillar.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
                      {pillar.detail}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Right Column: Readable Story Blocks + Primary Interests */}
          <div data-about-reveal className="space-y-6 lg:col-span-8">
            <div className="space-y-4 rounded-2xl border border-border/80 bg-card/70 p-6 sm:p-8">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-muted-foreground sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                Primary Professional Interests
              </p>
              <div className="flex flex-wrap gap-2">
                {PORTFOLIO_PROFILE.primaryInterests.map((interest) => (
                  <Badge
                    key={interest}
                    variant="outline"
                    className="border-border bg-card/80 px-3 py-1 text-xs font-medium text-foreground"
                  >
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
