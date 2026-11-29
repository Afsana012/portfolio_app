"use client"

import * as React from "react"
import { Briefcase, Calendar, Globe } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EXPERIENCE_LIST } from "@/lib/data/portfolio"
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap"

export function ExperienceSection() {
  const sectionRef = React.useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      gsap.from("[data-exp-item]", {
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
      id="experience"
      ref={sectionRef}
      className="border-b border-border/80 bg-surface-secondary/40 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div data-exp-item className="mb-10 space-y-2">
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            Career
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Professional Experience
          </h2>
        </div>

        <div className="relative space-y-6 border-l border-border pl-6 sm:pl-8">
          {EXPERIENCE_LIST.map((exp) => (
            <div key={exp.id} data-exp-item className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-primary bg-background sm:-left-[39px]"
              />

              <Card className="border-border/90 bg-card/85 shadow-sm">
                <CardHeader className="flex flex-col gap-4 border-b border-border/70 pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/35 bg-primary/10 text-primary">
                      <Briefcase className="h-5 w-5" />
                    </span>
                    <div>
                      <CardTitle className="text-xl font-bold text-foreground">
                        {exp.title}
                      </CardTitle>
                      <p className="mt-0.5 text-sm font-semibold text-primary">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <Badge className="rounded-full bg-primary/15 text-primary hover:bg-primary/20">
                      {exp.status}
                    </Badge>
                    <Badge variant="outline" className="rounded-full">
                      {exp.employmentType}
                    </Badge>
                    <Badge
                      variant="outline"
                      className="gap-1 rounded-full text-muted-foreground"
                    >
                      <Globe className="h-3 w-3" />
                      <span>{exp.workArrangement}</span>
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4 pt-5">
                  <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5 text-primary" />
                    <span>{exp.duration}</span>
                  </div>

                  <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
                    {exp.description}
                  </p>

                  <p className="text-xs text-muted-foreground italic">
                    {exp.note}
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
