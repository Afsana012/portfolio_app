"use client"

import * as React from "react"
import { ArrowUpRight, FolderGit2, Layers } from "lucide-react"

import { Tilt3D } from "@/components/motion/tilt-3d"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { PLACEHOLDER_PROJECTS } from "@/lib/data/portfolio"
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap"

export function ProjectsSection() {
  const sectionRef = React.useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      gsap.from("[data-project-card]", {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="work"
      ref={sectionRef}
      className="border-b border-border/60 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">
              03 · Selected Works
            </p>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Project Portfolio
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Structured case-study placeholders ready for your live fullstack
            projects, screenshots, and repository links.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {PLACEHOLDER_PROJECTS.map((project) => (
            <div key={project.id} data-project-card>
              <Tilt3D maxTilt={5} className="h-full">
                <Card className="flex h-full flex-col overflow-hidden border-border/80 bg-card/75 backdrop-blur-sm transition-colors hover:border-primary/45">
                  {/* Visual Preview / Placeholder Canvas */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border/70 bg-background/70">
                    {project.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="architectural-grid flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/35 bg-card/90 shadow-sm">
                          <Layers className="h-5 w-5 text-primary" />
                        </div>
                        <div className="space-y-1">
                          <p className="font-mono text-[11px] tracking-[0.16em] text-primary uppercase">
                            Project {project.index} · Media Placeholder
                          </p>
                          <p className="font-mono text-[11px] text-muted-foreground">
                            {project.architectureNote}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="absolute top-3 left-3">
                      <Badge
                        variant="secondary"
                        className="border border-border/70 bg-background/85 font-mono text-[11px] backdrop-blur-sm"
                      >
                        {project.index}
                      </Badge>
                    </div>

                    <div className="absolute top-3 right-3">
                      <Badge
                        variant="outline"
                        className="border-primary/35 bg-background/85 font-mono text-[10px] tracking-wider text-primary uppercase backdrop-blur-sm"
                      >
                        {project.year}
                      </Badge>
                    </div>
                  </div>

                  <CardHeader className="space-y-1.5 pb-3">
                    <p className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                      {project.category}
                    </p>
                    <h3 className="font-serif text-2xl font-medium tracking-tight text-foreground">
                      {project.title}
                    </h3>
                  </CardHeader>

                  <CardContent className="flex-1 space-y-4">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="border-border/80 bg-background/50 font-mono text-[11px] font-normal text-muted-foreground"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>

                  <CardFooter className="flex items-center justify-between border-t border-border/60 pt-4 font-mono text-xs text-muted-foreground">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-primary"
                      >
                        <span>Live Preview</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 opacity-70">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                        <span>Live URL Placeholder</span>
                      </span>
                    )}

                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-primary"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        <span>Source</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 opacity-70">
                        <FolderGit2 className="h-3.5 w-3.5" />
                        <span>Repo Placeholder</span>
                      </span>
                    )}
                  </CardFooter>
                </Card>
              </Tilt3D>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
