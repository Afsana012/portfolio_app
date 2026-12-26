"use client"

import * as React from "react"
import { Dialog } from "@base-ui/react/dialog"
import Image from "next/image"
import { ArrowUpRight, Eye, FolderGit2, Layers, Users, X } from "lucide-react"

import { Tilt3D } from "@/components/motion/tilt-3d"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import {
  PROJECT_CATEGORIES,
  PROJECTS_LIST,
  type ProjectCategoryFilter,
  type ProjectItem,
} from "@/lib/data/portfolio"
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

export function ProjectsSection() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const [activeCategory, setActiveCategory] =
    React.useState<ProjectCategoryFilter>("All Projects")
  const [selectedProject, setSelectedProject] =
    React.useState<ProjectItem | null>(null)

  const filteredProjects =
    activeCategory === "All Projects"
      ? PROJECTS_LIST
      : PROJECTS_LIST.filter((p) => p.filterCategories.includes(activeCategory))

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      gsap.from("[data-project-card]", {
        y: 24,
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
      id="projects"
      ref={sectionRef}
      className="border-b border-border/80 bg-surface-secondary/40 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Engineering &amp; Academic Works
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Featured &amp; Academic Projects
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {PROJECTS_LIST.length} documented projects spanning full-stack web
            systems, databases, AI/ML research, robotics, and workflow design.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((category) => (
            <Button
              key={category}
              type="button"
              size="sm"
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "rounded-full text-xs",
                activeCategory !== category && "border-border bg-card/70"
              )}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => {
            const isPrimaryFeatured =
              activeCategory === "All Projects" && project.id === "bachnest"

            return (
              <div
                key={project.id}
                data-project-card
                className={cn(isPrimaryFeatured && "md:col-span-2")}
              >
                <Tilt3D
                  maxTilt={isPrimaryFeatured ? 2.5 : 4}
                  className="h-full"
                >
                  <Card
                    className={cn(
                      "group flex h-full flex-col overflow-hidden border-border/90 bg-card/90 transition-colors hover:border-primary/50",
                      isPrimaryFeatured && "md:grid md:grid-cols-12"
                    )}
                  >
                    {/* Visual / Conceptual Banner */}
                    <div
                      className={cn(
                        "relative aspect-[16/9] w-full overflow-hidden border-b border-border/70 bg-background/80",
                        isPrimaryFeatured &&
                          "md:col-span-5 md:aspect-auto md:h-full md:border-r md:border-b-0"
                      )}
                    >
                      {project.screenshot ? (
                        <Image
                          src={project.screenshot}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 520px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="architectural-grid flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/35 bg-card shadow-sm">
                            <Layers className="h-5 w-5 text-primary" />
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs font-semibold text-primary">
                              {project.category}
                            </p>
                            {project.tagline ? (
                              <p className="text-xs text-muted-foreground italic">
                                &ldquo;{project.tagline}&rdquo;
                              </p>
                            ) : (
                              <p className="text-xs text-muted-foreground">
                                {project.course || project.projectType}
                              </p>
                            )}
                          </div>
                        </div>
                      )}

                      <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                        <Badge
                          variant="secondary"
                          className="border border-border bg-background/90 font-mono text-[11px]"
                        >
                          {project.index}
                        </Badge>
                        {isPrimaryFeatured && (
                          <Badge className="text-[11px]">
                            Featured Full-Stack Project
                          </Badge>
                        )}
                      </div>

                      <div className="absolute top-3 right-3 flex items-center gap-1.5">
                        {project.academicGrade && (
                          <Badge
                            variant="outline"
                            className="border-primary/40 bg-background/90 text-[11px] text-primary"
                          >
                            Grade: {project.academicGrade}
                          </Badge>
                        )}
                        <Badge
                          variant="outline"
                          className={cn(
                            "bg-background/90 text-[11px]",
                            project.status === "Ongoing"
                              ? "border-accent-cyan/50 text-accent-cyan"
                              : "border-primary/40 text-primary"
                          )}
                        >
                          {project.status}
                        </Badge>
                      </div>
                    </div>

                    <div
                      className={cn(
                        "flex flex-1 flex-col",
                        isPrimaryFeatured && "md:col-span-7"
                      )}
                    >
                      <CardHeader className="space-y-1.5 pb-3">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <span>{project.projectType}</span>
                          {project.team && (
                            <>
                              <span>·</span>
                              <span className="inline-flex items-center gap-1">
                                <Users className="h-3 w-3 text-primary" />
                                {project.team} ({project.teamSize})
                              </span>
                            </>
                          )}
                        </div>
                        <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                          {project.title}
                        </h3>
                        {project.subtitle && (
                          <p className="text-xs font-medium text-primary">
                            {project.subtitle}
                          </p>
                        )}
                      </CardHeader>

                      <CardContent className="flex-1 space-y-4">
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {project.summary}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 6).map((tech) => (
                            <Badge
                              key={tech}
                              variant="outline"
                              className="border-border/80 bg-background/60 px-2.5 py-0.5 text-[11px] font-normal text-muted-foreground"
                            >
                              {tech}
                            </Badge>
                          ))}
                          {project.stack.length > 6 && (
                            <Badge
                              variant="outline"
                              className="border-border/80 bg-background/60 px-2.5 py-0.5 text-[11px] font-normal text-primary"
                            >
                              +{project.stack.length - 6} more
                            </Badge>
                          )}
                        </div>
                      </CardContent>

                      <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-4">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedProject(project)}
                          className="gap-1.5 px-2.5 text-xs font-medium text-primary hover:bg-primary/10 hover:text-primary"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>View Details</span>
                        </Button>

                        <div className="flex items-center gap-3 text-xs">
                          {project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-primary"
                            >
                              <FolderGit2 className="h-3.5 w-3.5" />
                              <span>GitHub</span>
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-primary"
                            >
                              <span>Live Demo</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </CardFooter>
                    </div>
                  </Card>
                </Tilt3D>
              </div>
            )
          })}
        </div>
      </div>

      {/* Accessible Project Case Study Modal */}
      <Dialog.Root
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null)
        }}
      >
        {selectedProject && (
          <Dialog.Portal>
            <Dialog.Backdrop className="fixed inset-0 z-50 bg-background/85 backdrop-blur-md" />
            <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[88vh] w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain rounded-2xl border border-border bg-card p-6 shadow-2xl sm:p-8">
              <div className="mb-6 flex items-start justify-between gap-4 border-b border-border/80 pb-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-primary">
                    <span className="font-semibold">
                      {selectedProject.category}
                    </span>
                    <span>·</span>
                    <span>{selectedProject.status}</span>
                  </div>
                  <Dialog.Title className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {selectedProject.title}
                  </Dialog.Title>
                  {selectedProject.subtitle && (
                    <p className="text-sm text-muted-foreground">
                      {selectedProject.subtitle}
                    </p>
                  )}
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Close project details"
                  onClick={() => setSelectedProject(null)}
                  className="shrink-0 rounded-full"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-6 text-sm">
                {/* Metadata Row */}
                <div className="grid gap-3 rounded-xl border border-border/80 bg-background/60 p-4 sm:grid-cols-2">
                  {selectedProject.course && (
                    <div>
                      <p className="text-[11px] font-semibold text-muted-foreground uppercase">
                        Course / Context
                      </p>
                      <p className="mt-0.5 text-xs text-foreground">
                        {selectedProject.course}
                      </p>
                    </div>
                  )}
                  {selectedProject.myRole && (
                    <div>
                      <p className="text-[11px] font-semibold text-muted-foreground uppercase">
                        My Role
                      </p>
                      <p className="mt-0.5 text-xs text-foreground">
                        {selectedProject.myRole}
                      </p>
                    </div>
                  )}
                  {selectedProject.team && (
                    <div>
                      <p className="text-[11px] font-semibold text-muted-foreground uppercase">
                        Team
                      </p>
                      <p className="mt-0.5 text-xs text-foreground">
                        {selectedProject.team} ({selectedProject.teamSize})
                      </p>
                    </div>
                  )}
                  {selectedProject.supervisor && (
                    <div>
                      <p className="text-[11px] font-semibold text-muted-foreground uppercase">
                        Supervisor
                      </p>
                      <p className="mt-0.5 text-xs text-foreground">
                        {selectedProject.supervisor}
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-semibold tracking-wider text-primary uppercase">
                    Overview
                  </h4>
                  <p className="leading-relaxed text-muted-foreground">
                    {selectedProject.summary}
                  </p>
                </div>

                {selectedProject.problemStatement && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold tracking-wider text-primary uppercase">
                      Problem Statement
                    </h4>
                    <p className="leading-relaxed text-muted-foreground">
                      {selectedProject.problemStatement}
                    </p>
                  </div>
                )}

                {selectedProject.workflow && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold tracking-wider text-primary uppercase">
                      Proposed System Workflow
                    </h4>
                    <p className="rounded-xl border border-primary/30 bg-primary/10 px-4 py-2.5 text-xs font-medium text-primary">
                      {selectedProject.workflow.join(" → ")}
                    </p>
                  </div>
                )}

                {selectedProject.features && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold tracking-wider text-primary uppercase">
                      {selectedProject.status === "Ongoing"
                        ? "Proposed Features"
                        : "Documented Features"}
                    </h4>
                    <ul className="grid gap-1.5 sm:grid-cols-2">
                      {selectedProject.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-muted-foreground"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedProject.stackGroups ? (
                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold tracking-wider text-primary uppercase">
                      Team Project Technology Stack
                    </h4>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {selectedProject.stackGroups.map((grp) => (
                        <div
                          key={grp.label}
                          className="rounded-xl border border-border/80 bg-background/60 p-3"
                        >
                          <p className="mb-2 text-[11px] font-semibold text-foreground">
                            {grp.label}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {grp.items.map((item) => (
                              <Badge
                                key={item}
                                variant="outline"
                                className="text-[11px] font-normal"
                              >
                                {item}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold tracking-wider text-primary uppercase">
                      Confirmed Focus &amp; Technologies
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.stack.map((item) => (
                        <Badge
                          key={item}
                          variant="secondary"
                          className="text-xs"
                        >
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {selectedProject.contributionNote && (
                  <p className="rounded-xl border border-border/80 bg-background/60 p-3.5 text-xs text-muted-foreground">
                    <strong className="text-foreground">Contribution: </strong>
                    {selectedProject.contributionNote}
                  </p>
                )}

                {selectedProject.disclaimer && (
                  <p className="text-xs text-muted-foreground italic">
                    {selectedProject.disclaimer}
                  </p>
                )}
              </div>
            </Dialog.Popup>
          </Dialog.Portal>
        )}
      </Dialog.Root>
    </section>
  )
}
