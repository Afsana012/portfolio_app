"use client"

import * as React from "react"

import { PROFESSIONAL_STATS } from "@/lib/data/portfolio"
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap"

export function StatsSection() {
  const sectionRef = React.useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      const nodes = gsap.utils.toArray<HTMLElement>("[data-stat-value]")
      nodes.forEach((el) => {
        const target = Number(el.dataset.target || 0)
        const decimals = Number(el.dataset.decimals || 0)
        const suffix = el.dataset.suffix || ""
        const counter = { val: 0 }

        gsap.to(counter, {
          val: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${counter.val.toFixed(decimals)}${suffix}`
          },
        })
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      aria-label="Professional Statistics"
      ref={sectionRef}
      className="border-b border-border/80 bg-surface-secondary/60 py-10"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:grid-cols-5">
        {PROFESSIONAL_STATS.map((stat) => (
          <div
            key={stat.id}
            className="rounded-2xl border border-border/80 bg-card/80 px-5 py-4 text-center shadow-sm"
          >
            <p
              data-stat-value
              data-target={stat.numericValue}
              data-decimals={stat.decimals}
              data-suffix={stat.suffix}
              className="text-2xl font-bold tracking-tight text-primary sm:text-3xl"
            >
              {stat.numericValue.toFixed(stat.decimals)}
              {stat.suffix}
            </p>
            <p className="mt-1 text-xs font-medium text-muted-foreground">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
