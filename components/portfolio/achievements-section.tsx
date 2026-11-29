"use client"

import * as React from "react"
import { Award, ChevronDown, Images, Medal, Trophy } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ACHIEVEMENTS_DATA } from "@/lib/data/portfolio"
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

export function AchievementsSection() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const [showGallery, setShowGallery] = React.useState(false)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      gsap.from("[data-ach-reveal]", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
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
      id="achievements"
      ref={sectionRef}
      className="border-b border-border/80 bg-surface-secondary/40 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
        <div data-ach-reveal className="space-y-2">
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            Recognition
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Scholarships, Awards &amp; Achievements
          </h2>
        </div>

        {/* Academic Achievements */}
        <div className="space-y-5">
          <div
            data-ach-reveal
            className="flex items-center gap-2 text-sm font-semibold text-foreground"
          >
            <Trophy className="h-4 w-4 text-primary" />
            <span>Academic Achievements</span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {ACHIEVEMENTS_DATA.academic.map((item) => (
              <Card
                key={item.title}
                data-ach-reveal
                className="border-border/85 bg-card/85"
              >
                <CardHeader className="flex flex-row items-start justify-between gap-3 pb-2">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/35 bg-primary/10 text-primary">
                      <Award className="h-4 w-4" />
                    </span>
                    <div>
                      <CardTitle className="text-base font-semibold text-foreground">
                        {item.title}
                      </CardTitle>
                      <p className="text-xs font-medium text-primary">
                        {item.institution}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className="shrink-0 text-[11px]">
                    {item.period}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Creative & Extracurricular Achievements */}
        <div className="space-y-5">
          <div
            data-ach-reveal
            className="flex items-center gap-2 text-sm font-semibold text-foreground"
          >
            <Medal className="h-4 w-4 text-accent-cyan" />
            <span>Creative &amp; Extracurricular Achievements</span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {ACHIEVEMENTS_DATA.creative.map((item) => (
              <Card
                key={item.title}
                data-ach-reveal
                className="border-border/80 bg-card/75"
              >
                <CardHeader className="flex flex-row items-start justify-between gap-3 pb-2">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent-cyan/35 bg-accent-cyan/10 text-accent-cyan">
                      <Medal className="h-4 w-4" />
                    </span>
                    <div>
                      <CardTitle className="text-base font-semibold text-foreground">
                        {item.title}
                      </CardTitle>
                      <p className="text-xs text-muted-foreground">
                        {item.organizer}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className="shrink-0 text-[11px]">
                    {item.period}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Expandable Certificate Gallery Container */}
        <div data-ach-reveal>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setShowGallery((prev) => !prev)}
            className="gap-2 rounded-full border-border bg-card/80 text-xs"
          >
            <Images className="h-3.5 w-3.5 text-primary" />
            <span>
              {showGallery
                ? "Hide Certificate Gallery"
                : "Open Certificate Gallery"}
            </span>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 transition-transform",
                showGallery && "rotate-180"
              )}
            />
          </Button>

          {showGallery && (
            <Card className="mt-4 border-dashed border-border bg-card/60">
              <CardContent className="py-8 text-center">
                <p className="text-sm font-medium text-foreground">
                  Certificate Gallery Ready
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Verified scholarship letters and competition certificates can
                  be added to this gallery once uploaded.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  )
}
