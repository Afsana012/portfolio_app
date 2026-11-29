"use client"

import * as React from "react"
import {
  CakeSlice,
  Camera,
  ChefHat,
  Compass,
  Languages as LanguagesIcon,
  Mic,
  Palette,
  Plane,
  Sprout,
  Store,
  Users,
  Video,
} from "lucide-react"
import { FaFacebookF } from "react-icons/fa6"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  CLUBS_AND_ACTIVITIES,
  CONTENT_CREATION_DATA,
  ENTREPRENEURSHIP_DATA,
  HOBBIES,
  LANGUAGES,
  PORTFOLIO_PROFILE,
  SOFT_SKILLS,
} from "@/lib/data/portfolio"
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap"

const HOBBY_ICONS: Record<string, React.ReactNode> = {
  traveling: <Plane className="h-5 w-5 text-primary" />,
  cooking: <ChefHat className="h-5 w-5 text-primary" />,
  baking: <CakeSlice className="h-5 w-5 text-primary" />,
  gardening: <Sprout className="h-5 w-5 text-primary" />,
  art: <Palette className="h-5 w-5 text-primary" />,
  "content-creation": <Camera className="h-5 w-5 text-primary" />,
}

export function LifestyleSection() {
  const sectionRef = React.useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      gsap.from("[data-life-reveal]", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      })
    },
    { scope: sectionRef }
  )

  return (
    <div ref={sectionRef}>
      {/* 15 & 16 · Entrepreneurship & Content Creation */}
      <section className="border-b border-border/80 py-20 md:py-24">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
          <div data-life-reveal className="space-y-2">
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Leadership &amp; Creative Ventures
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Entrepreneurship &amp; Personal Branding
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Afsana's Bakeshop */}
            <Card
              data-life-reveal
              className="border-border/85 bg-card/85"
            >
              <CardHeader className="space-y-2 border-b border-border/70 pb-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/35 bg-primary/10 text-primary">
                      <Store className="h-5 w-5" />
                    </span>
                    <div>
                      <CardTitle className="text-xl font-bold text-foreground">
                        {ENTREPRENEURSHIP_DATA.name}
                      </CardTitle>
                      <p className="text-xs font-medium text-primary">
                        {ENTREPRENEURSHIP_DATA.role} ·{" "}
                        {ENTREPRENEURSHIP_DATA.type}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[11px]">
                    {ENTREPRENEURSHIP_DATA.status}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 pt-5">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {ENTREPRENEURSHIP_DATA.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {ENTREPRENEURSHIP_DATA.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="border-border/80 bg-background/60 text-[11px] font-normal"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* All About Afsana */}
            <Card
              data-life-reveal
              className="border-border/85 bg-card/85"
            >
              <CardHeader className="space-y-2 border-b border-border/70 pb-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-cyan/35 bg-accent-cyan/10 text-accent-cyan">
                      <Video className="h-5 w-5" />
                    </span>
                    <div>
                      <CardTitle className="text-xl font-bold text-foreground">
                        {CONTENT_CREATION_DATA.name}
                      </CardTitle>
                      <p className="text-xs font-medium text-accent-cyan">
                        {CONTENT_CREATION_DATA.role} ·{" "}
                        {CONTENT_CREATION_DATA.platform}
                      </p>
                    </div>
                  </div>
                  <Badge className="rounded-full bg-accent-cyan/15 text-accent-cyan hover:bg-accent-cyan/20">
                    {CONTENT_CREATION_DATA.status}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 pt-5">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {CONTENT_CREATION_DATA.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {CONTENT_CREATION_DATA.responsibilities.map((resp) => (
                    <Badge
                      key={resp}
                      variant="outline"
                      className="border-border/80 bg-background/60 text-[11px] font-normal"
                    >
                      {resp}
                    </Badge>
                  ))}
                </div>
                {PORTFOLIO_PROFILE.contact.facebookPageUrl && (
                  <a
                    href={PORTFOLIO_PROFILE.contact.facebookPageUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-medium text-primary hover:underline"
                  >
                    <FaFacebookF className="h-3.5 w-3.5" />
                    <span>Visit All About Afsana on Facebook</span>
                  </a>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 17 & 18 · University Clubs, Extracurricular Activities & Soft Skills */}
      <section className="border-b border-border/80 bg-surface-secondary/40 py-20 md:py-24">
        <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6">
          {/* University Clubs & Activities */}
          <div className="space-y-8">
            <div data-life-reveal className="space-y-2">
              <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                Campus &amp; Community
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                University Clubs &amp; Extracurricular Activities
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {CLUBS_AND_ACTIVITIES.clubs.map((club) => (
                <Card
                  key={club.name}
                  data-life-reveal
                  className="border-border/85 bg-card/85"
                >
                  <CardContent className="space-y-2 p-5">
                    <div className="flex items-center justify-between">
                      <Users className="h-4 w-4 text-primary" />
                      <Badge variant="outline" className="text-[11px]">
                        {club.role}
                      </Badge>
                    </div>
                    <h3 className="text-base font-semibold text-foreground">
                      {club.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {club.institution}
                    </p>
                    <p className="text-[11px] font-medium text-primary">
                      {club.category}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {CLUBS_AND_ACTIVITIES.activities.map((act) => (
                <Card
                  key={act.title}
                  data-life-reveal
                  className="border-border/80 bg-card/75"
                >
                  <CardContent className="space-y-2 p-5">
                    <div className="flex items-center justify-between">
                      <Mic className="h-4 w-4 text-accent-cyan" />
                      <Badge variant="outline" className="text-[11px]">
                        {act.period}
                      </Badge>
                    </div>
                    <h3 className="text-base font-semibold text-foreground">
                      {act.title}
                    </h3>
                    <p className="text-xs font-medium text-primary">
                      {act.role}
                    </p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {act.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* 18 · Soft Skills */}
          <div className="space-y-6">
            <div data-life-reveal className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                <Compass className="h-3.5 w-3.5" />
                <span>Interpersonal &amp; Professional Strengths</span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-foreground">
                Soft Skills
              </h3>
            </div>

            <div
              data-life-reveal
              className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
            >
              {SOFT_SKILLS.map((skill) => (
                <div
                  key={skill.name}
                  className="rounded-xl border border-border/80 bg-card/75 px-4 py-3"
                >
                  <p className="text-sm font-semibold text-foreground">
                    {skill.name}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {skill.context}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 19 & 20 · Beyond Coding & Languages */}
      <section
        id="beyond-coding"
        className="border-b border-border/80 py-20 md:py-24"
      >
        <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6">
          <div className="space-y-8">
            <div data-life-reveal className="space-y-2">
              <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                Personal Interests
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Beyond Coding
              </h2>
              <p className="text-sm text-muted-foreground">
                Life beyond technology — exploring creativity, nature, and new
                experiences.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {HOBBIES.map((hobby) => (
                <Card
                  key={hobby.id}
                  data-life-reveal
                  className="border-border/80 bg-card/80 transition-colors hover:border-primary/45"
                >
                  <CardContent className="space-y-3 p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/30 bg-primary/10">
                      {HOBBY_ICONS[hobby.id]}
                    </span>
                    <h3 className="text-base font-semibold text-foreground">
                      {hobby.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {hobby.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* 20 · Languages */}
          <div data-life-reveal className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
              <LanguagesIcon className="h-3.5 w-3.5" />
              <span>Languages</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {LANGUAGES.map((lang) => (
                <Card key={lang.name} className="border-border/80 bg-card/75">
                  <CardContent className="flex items-center justify-between py-4">
                    <span className="text-base font-semibold text-foreground">
                      {lang.name}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {lang.level}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
