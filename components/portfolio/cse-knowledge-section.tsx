"use client"

import * as React from "react"
import { BookMarked } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CSE_KNOWLEDGE_AREAS } from "@/lib/data/portfolio"
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap"

export function CseKnowledgeSection() {
  const sectionRef = React.useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      gsap.from("[data-cse-card]", {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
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
      id="cse-knowledge"
      ref={sectionRef}
      className="border-b border-border/80 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              <BookMarked className="h-3.5 w-3.5" />
              <span>Theoretical &amp; Conceptual Foundation</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Core Computer Science &amp; Engineering Knowledge
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Academic foundations and ongoing areas of study across software
            engineering, algorithms, AI/ML, and computer systems.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CSE_KNOWLEDGE_AREAS.map((area) => (
            <Card
              key={area.id}
              data-cse-card
              className="border-border/80 bg-card/80"
            >
              <CardHeader className="space-y-1.5 pb-3">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base font-semibold text-foreground">
                    {area.title}
                  </CardTitle>
                </div>
                <p className="text-[11px] font-medium text-primary">
                  {area.note}
                </p>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-1.5">
                {area.topics.map((topic) => (
                  <Badge
                    key={topic}
                    variant="outline"
                    className="border-border/80 bg-background/60 px-2.5 py-0.5 text-[11px] font-normal text-muted-foreground"
                  >
                    {topic}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
