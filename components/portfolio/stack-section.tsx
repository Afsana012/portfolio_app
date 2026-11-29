"use client"

import * as React from "react"
import { Cloud, Code2, Database, Globe, Server } from "lucide-react"
import {
  SiDocker,
  SiExpress,
  SiGit,
  SiGraphql,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si"
import { FaAws } from "react-icons/fa6"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { STACK_CATEGORIES, type StackCategory } from "@/lib/data/portfolio"
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap"

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  frontend: <Code2 className="h-4 w-4 text-primary" />,
  backend: <Server className="h-4 w-4 text-primary" />,
  database: <Database className="h-4 w-4 text-primary" />,
  devops: <Cloud className="h-4 w-4 text-primary" />,
}

const TECH_ICONS: Record<StackCategory["items"][number]["iconKey"], React.ReactNode> = {
  nextjs: <SiNextdotjs className="h-4 w-4" />,
  react: <SiReact className="h-4 w-4" />,
  typescript: <SiTypescript className="h-4 w-4" />,
  tailwind: <SiTailwindcss className="h-4 w-4" />,
  nodejs: <SiNodedotjs className="h-4 w-4" />,
  express: <SiExpress className="h-4 w-4" />,
  graphql: <SiGraphql className="h-4 w-4" />,
  rest: <Globe className="h-4 w-4" />,
  postgresql: <SiPostgresql className="h-4 w-4" />,
  mongodb: <SiMongodb className="h-4 w-4" />,
  prisma: <SiPrisma className="h-4 w-4" />,
  redis: <SiRedis className="h-4 w-4" />,
  docker: <SiDocker className="h-4 w-4" />,
  aws: <FaAws className="h-4 w-4" />,
  git: <SiGit className="h-4 w-4" />,
  vercel: <SiVercel className="h-4 w-4" />,
}

export function StackSection() {
  const sectionRef = React.useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      gsap.from("[data-stack-card]", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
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
      id="stack"
      ref={sectionRef}
      className="border-b border-border/60 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">
              02 · Fullstack Capabilities
            </p>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Core Engineering Stack
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Production-proven technologies spanning interactive client layers,
            API architecture, persistent storage, and cloud delivery.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {STACK_CATEGORIES.map((category) => (
            <Card
              key={category.id}
              data-stack-card
              className="border-border/80 bg-card/70 backdrop-blur-sm transition-colors hover:border-primary/40"
            >
              <CardHeader className="space-y-2 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/30 bg-primary/10">
                    {CATEGORY_ICONS[category.id]}
                  </span>
                  <CardTitle className="font-serif text-2xl font-medium tracking-tight">
                    {category.title}
                  </CardTitle>
                </div>
                <p className="text-sm text-muted-foreground">
                  {category.subtitle}
                </p>
              </CardHeader>

              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-3 rounded-lg border border-border/70 bg-background/60 px-3.5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-background"
                    >
                      <span className="text-primary">
                        {TECH_ICONS[item.iconKey]}
                      </span>
                      <span>{item.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
