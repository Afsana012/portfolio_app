"use client"

import * as React from "react"
import {
  Award,
  BookOpen,
  Calendar,
  ChevronDown,
  GraduationCap,
  MapPin,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { COURSEWORK_CATEGORIES, EDUCATION_DATA } from "@/lib/data/portfolio"
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

export function EducationSection() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const [showEarlier, setShowEarlier] = React.useState(false)
  const [activeCourseTab, setActiveCourseTab] = React.useState(
    COURSEWORK_CATEGORIES[0].id
  )

  const { university, publicExams, earlierJourney } = EDUCATION_DATA
  const selectedCategory =
    COURSEWORK_CATEGORIES.find((c) => c.id === activeCourseTab) ||
    COURSEWORK_CATEGORIES[0]

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      gsap.from("[data-edu-reveal]", {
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
      id="education"
      ref={sectionRef}
      className="border-b border-border/80 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6">
        {/* 8. Educational Background */}
        <div>
          <div data-edu-reveal className="mb-10 space-y-2">
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Academic Foundation
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Educational Background
            </h2>
          </div>

          <div className="space-y-6">
            {/* Prominent University Card */}
            <Card
              data-edu-reveal
              className="border-primary/35 bg-card/90 shadow-lg shadow-primary/5"
            >
              <CardHeader className="flex flex-col gap-4 border-b border-border/70 pb-6 md:flex-row md:items-start md:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/40 bg-primary/15 text-primary">
                    <GraduationCap className="h-6 w-6" />
                  </span>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className="rounded-full bg-primary/15 text-primary hover:bg-primary/20">
                        {university.academicStatus}
                      </Badge>
                      <Badge variant="outline" className="rounded-full">
                        {university.curriculum}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl font-bold text-foreground sm:text-2xl">
                      {university.degree}
                    </CardTitle>
                    <p className="text-sm font-semibold text-primary">
                      {university.institution}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Specialization: {university.specialization}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 text-xs">
                  <Badge
                    variant="outline"
                    className="gap-1.5 border-primary/40 bg-primary/10 px-3 py-1 text-primary"
                  >
                    <Award className="h-3.5 w-3.5" />
                    <span>Current CGPA: {university.cgpa}</span>
                  </Badge>
                  <Badge
                    variant="outline"
                    className="gap-1.5 border-accent-cyan/40 bg-accent-cyan/10 px-3 py-1 text-accent-cyan"
                  >
                    <span>
                      Highest Trimester GPA: {university.highestTrimesterGpa}
                    </span>
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="flex flex-wrap items-center justify-between gap-4 pt-5 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  <span>{university.location}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-primary" />
                  <span>{university.duration}</span>
                </span>
              </CardContent>
            </Card>

            {/* HSC & SSC */}
            <div className="grid gap-4 md:grid-cols-2">
              {publicExams.map((exam) => (
                <Card
                  key={exam.level}
                  data-edu-reveal
                  className="border-border/80 bg-card/75"
                >
                  <CardContent className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center">
                    <div className="space-y-1">
                      <p className="text-base font-semibold text-foreground">
                        {exam.level}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {exam.institution}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Group: {exam.group} · Passing Year: {exam.year}
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className="w-fit shrink-0 border-primary/40 bg-primary/10 text-primary"
                    >
                      GPA {exam.gpa}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Expandable Earlier Academic Journey (JSC & PSC) */}
            <div data-edu-reveal>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowEarlier((prev) => !prev)}
                className="gap-2 rounded-full border-border bg-card/70 text-xs"
              >
                <span>
                  {showEarlier
                    ? "Hide Earlier Academic Journey"
                    : "View Earlier Academic Journey (JSC & PSC)"}
                </span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform",
                    showEarlier && "rotate-180"
                  )}
                />
              </Button>

              {showEarlier && (
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {earlierJourney.map((item) => (
                    <Card
                      key={item.level}
                      className="border-border/70 bg-card/60"
                    >
                      <CardContent className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center">
                        <div className="space-y-0.5">
                          <p className="text-sm font-semibold text-foreground">
                            {item.level}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {item.institution}
                            {item.year ? ` · ${item.year}` : ""}
                          </p>
                        </div>
                        <Badge
                          variant="outline"
                          className="w-fit shrink-0 border-primary/35 text-primary"
                        >
                          GPA {item.gpa}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 9. Relevant Academic Coursework */}
        <div id="coursework" data-edu-reveal className="space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Relevant Academic Coursework</span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-foreground">
                Structured CSE Curriculum
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span>Core Highlight</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-accent-cyan" />
                <span>Currently Studying</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-muted-foreground/60" />
                <span>Upcoming</span>
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {COURSEWORK_CATEGORIES.map((category) => (
              <Button
                key={category.id}
                type="button"
                size="sm"
                variant={activeCourseTab === category.id ? "default" : "outline"}
                onClick={() => setActiveCourseTab(category.id)}
                className={cn(
                  "rounded-full text-xs",
                  activeCourseTab !== category.id && "border-border bg-card/60"
                )}
              >
                {category.title}
              </Button>
            ))}
          </div>

          <Card className="border-border/80 bg-card/75">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold text-foreground">
                {selectedCategory.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2.5">
              {selectedCategory.courses.map((course) => (
                <Badge
                  key={course.name}
                  variant="outline"
                  className={cn(
                    "px-3 py-1.5 text-xs font-medium",
                    course.highlighted &&
                      "border-primary/50 bg-primary/10 text-primary",
                    course.status === "ongoing" &&
                      "border-accent-cyan/50 bg-accent-cyan/10 text-accent-cyan",
                    course.status === "upcoming" &&
                      "border-dashed border-border text-muted-foreground"
                  )}
                >
                  {course.name}
                  {course.status === "ongoing" && " · Currently Studying"}
                  {course.status === "upcoming" && " · Upcoming"}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
