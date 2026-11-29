"use client"

import * as React from "react"
import { ArrowRight, FlaskConical, UserCheck, Users } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RESEARCH_HIGHLIGHT } from "@/lib/data/portfolio"
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap"

export function ResearchSection() {
  const sectionRef = React.useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      gsap.from("[data-research-reveal]", {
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
      id="research"
      ref={sectionRef}
      className="border-b border-border/80 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div data-research-reveal className="mb-10 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            <FlaskConical className="h-3.5 w-3.5" />
            <span>Final Year Design Project</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {RESEARCH_HIGHLIGHT.sectionTitle}
          </h2>
        </div>

        <Card
          data-research-reveal
          className="border-primary/35 bg-card/90 shadow-lg shadow-primary/5"
        >
          <CardHeader className="space-y-4 border-b border-border/70 pb-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Badge className="rounded-full bg-accent-cyan/15 text-accent-cyan hover:bg-accent-cyan/20">
                {RESEARCH_HIGHLIGHT.status} · {RESEARCH_HIGHLIGHT.course}
              </Badge>
              <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-primary" />
                  <span>{RESEARCH_HIGHLIGHT.team}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <UserCheck className="h-3.5 w-3.5 text-primary" />
                  <span>Supervisor: {RESEARCH_HIGHLIGHT.supervisor}</span>
                </span>
              </div>
            </div>

            <CardTitle className="text-xl leading-snug font-bold text-foreground sm:text-2xl">
              {RESEARCH_HIGHLIGHT.title}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-8 pt-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <h3 className="text-xs font-semibold tracking-wider text-primary uppercase">
                  Research Overview
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {RESEARCH_HIGHLIGHT.overview}
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xs font-semibold tracking-wider text-primary uppercase">
                  Research Problem
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {RESEARCH_HIGHLIGHT.problem}
                </p>
              </div>
            </div>

            {/* Visual Workflow Diagram */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold tracking-wider text-primary uppercase">
                Proposed System Workflow
              </h3>
              <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border/80 bg-background/70 p-4">
                {RESEARCH_HIGHLIGHT.workflow.map((step, idx) => (
                  <React.Fragment key={step}>
                    <div className="rounded-lg border border-primary/35 bg-primary/10 px-3.5 py-2 text-xs font-semibold text-primary">
                      {step}
                    </div>
                    {idx < RESEARCH_HIGHLIGHT.workflow.length - 1 && (
                      <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold tracking-wider text-primary uppercase">
                  Research Objectives
                </h3>
                <ul className="space-y-2">
                  {RESEARCH_HIGHLIGHT.objectives.map((obj) => (
                    <li
                      key={obj}
                      className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground sm:text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold tracking-wider text-primary uppercase">
                  Research Skills Applied
                </h3>
                <div className="flex flex-wrap gap-2">
                  {RESEARCH_HIGHLIGHT.researchSkills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="border-border/80 bg-background/60 px-3 py-1 text-xs font-normal text-foreground"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
                <p className="pt-2 text-xs text-muted-foreground italic">
                  {RESEARCH_HIGHLIGHT.note}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
