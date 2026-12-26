"use client"

import * as React from "react"
import {
  ChevronDown,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  FileText,
  Globe,
  Layers,
  Network,
  Palette,
  Presentation,
  Server,
  Terminal,
  Wrench,
} from "lucide-react"
import { FaJava } from "react-icons/fa6"
import {
  SiArduino,
  SiBootstrap,
  SiC,
  SiCisco,
  SiCplusplus,
  SiCss,
  SiDjango,
  SiDocker,
  SiFastapi,
  SiFigma,
  SiFirebase,
  SiFlask,
  SiGit,
  SiGithub,
  SiGooglesheets,
  SiHtml5,
  SiIntellijidea,
  SiJavascript,
  SiJira,
  SiJupyter,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNotion,
  SiNumpy,
  SiOpencv,
  SiPandas,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiRaspberrypi,
  SiReact,
  SiSqlite,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiWireshark,
  SiXampp,
} from "react-icons/si"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SKILL_GROUPS, type SkillIconKey } from "@/lib/data/portfolio"
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

const SKILL_ICONS: Record<SkillIconKey, React.ReactNode> = {
  c: <SiC className="h-4 w-4" />,
  cpp: <SiCplusplus className="h-4 w-4" />,
  java: <FaJava className="h-4 w-4" />,
  python: <SiPython className="h-4 w-4" />,
  javascript: <SiJavascript className="h-4 w-4" />,
  typescript: <SiTypescript className="h-4 w-4" />,
  php: <SiPhp className="h-4 w-4" />,
  sql: <Database className="h-4 w-4" />,
  html: <SiHtml5 className="h-4 w-4" />,
  css: <SiCss className="h-4 w-4" />,
  react: <SiReact className="h-4 w-4" />,
  nextjs: <SiNextdotjs className="h-4 w-4" />,
  tailwind: <SiTailwindcss className="h-4 w-4" />,
  bootstrap: <SiBootstrap className="h-4 w-4" />,
  nodejs: <SiNodedotjs className="h-4 w-4" />,
  fastapi: <SiFastapi className="h-4 w-4" />,
  django: <SiDjango className="h-4 w-4" />,
  flask: <SiFlask className="h-4 w-4" />,
  mysql: <SiMysql className="h-4 w-4" />,
  postgresql: <SiPostgresql className="h-4 w-4" />,
  sqlite: <SiSqlite className="h-4 w-4" />,
  mongodb: <SiMongodb className="h-4 w-4" />,
  firebase: <SiFirebase className="h-4 w-4" />,
  numpy: <SiNumpy className="h-4 w-4" />,
  pandas: <SiPandas className="h-4 w-4" />,
  opencv: <SiOpencv className="h-4 w-4" />,
  jupyter: <SiJupyter className="h-4 w-4" />,
  git: <SiGit className="h-4 w-4" />,
  github: <SiGithub className="h-4 w-4" />,
  docker: <SiDocker className="h-4 w-4" />,
  vercel: <SiVercel className="h-4 w-4" />,
  postman: <SiPostman className="h-4 w-4" />,
  swagger: <SiSwagger className="h-4 w-4" />,
  figma: <SiFigma className="h-4 w-4" />,
  jira: <SiJira className="h-4 w-4" />,
  canva: <Palette className="h-4 w-4" />,
  notion: <SiNotion className="h-4 w-4" />,
  vscode: <Code2 className="h-4 w-4" />,
  intellij: <SiIntellijidea className="h-4 w-4" />,
  codeblocks: <Terminal className="h-4 w-4" />,
  xampp: <SiXampp className="h-4 w-4" />,
  wireshark: <SiWireshark className="h-4 w-4" />,
  cisco: <SiCisco className="h-4 w-4" />,
  raspberrypi: <SiRaspberrypi className="h-4 w-4" />,
  arduino: <SiArduino className="h-4 w-4" />,
  proteus: <Cpu className="h-4 w-4" />,
  logisim: <Cpu className="h-4 w-4" />,
  word: <FileText className="h-4 w-4" />,
  excel: <FileSpreadsheet className="h-4 w-4" />,
  powerpoint: <Presentation className="h-4 w-4" />,
  sheets: <SiGooglesheets className="h-4 w-4" />,
}

const GROUP_ICONS: Record<string, React.ReactNode> = {
  languages: <Code2 className="h-4 w-4 text-primary" />,
  frontend: <Globe className="h-4 w-4 text-primary" />,
  backend: <Server className="h-4 w-4 text-primary" />,
  databases: <Database className="h-4 w-4 text-primary" />,
  "ai-data": <Layers className="h-4 w-4 text-primary" />,
  "vcs-deploy": <Wrench className="h-4 w-4 text-primary" />,
  "api-testing": <Terminal className="h-4 w-4 text-primary" />,
  "design-pm": <Layers className="h-4 w-4 text-primary" />,
  "dev-tools": <Code2 className="h-4 w-4 text-primary" />,
  "networking-tools": <Network className="h-4 w-4 text-primary" />,
  "hardware-embedded": <Cpu className="h-4 w-4 text-primary" />,
  productivity: <FileSpreadsheet className="h-4 w-4 text-primary" />,
}

export function StackSection() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const [showAdditional, setShowAdditional] = React.useState(false)

  const mainGroups = SKILL_GROUPS.filter((g) => !g.additional)
  const additionalGroups = SKILL_GROUPS.filter((g) => g.additional)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      gsap.from("[data-skill-card]", {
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
      id="skills"
      ref={sectionRef}
      className="border-b border-border/80 bg-surface-secondary/40 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Capabilities &amp; Stack
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Technical Skills
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Technologies and tools personally used across academic, research,
            and engineering work.
          </p>
        </div>

        {/* Main Engineering, Full-Stack, Database & AI Groups */}
        <div className="grid gap-5 md:grid-cols-2">
          {mainGroups.map((group) => (
            <Card
              key={group.id}
              data-skill-card
              className={cn(
                "border-border/80 bg-card/85 transition-colors hover:border-primary/45",
                group.prominent && "shadow-sm"
              )}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/35 bg-primary/10">
                    {GROUP_ICONS[group.id]}
                  </span>
                  <CardTitle className="text-base font-semibold text-foreground">
                    {group.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-background/70 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50"
                    >
                      <span className="text-primary">
                        {SKILL_ICONS[item.iconKey]}
                      </span>
                      <span>{item.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Expandable Additional Tools */}
        <div className="mt-8">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setShowAdditional((prev) => !prev)}
            className="h-auto min-h-7 max-w-full shrink gap-2 rounded-full border-border bg-card/80 py-1.5 text-xs whitespace-normal"
          >
            <span>
              {showAdditional
                ? "Hide Additional Tools"
                : "Show Additional Tools (IDEs, Networking, Hardware & Productivity)"}
            </span>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 transition-transform",
                showAdditional && "rotate-180"
              )}
            />
          </Button>

          {showAdditional && (
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {additionalGroups.map((group) => (
                <Card key={group.id} className="border-border/75 bg-card/70">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/30 bg-primary/10">
                        {GROUP_ICONS[group.id]}
                      </span>
                      <CardTitle className="text-base font-semibold text-foreground">
                        {group.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <div
                          key={item.name}
                          className="inline-flex items-center gap-2 rounded-lg border border-border/70 bg-background/60 px-3 py-1.5 text-xs font-medium text-foreground"
                        >
                          <span className="text-primary">
                            {SKILL_ICONS[item.iconKey]}
                          </span>
                          <span>{item.name}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
