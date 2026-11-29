"use client"

import * as React from "react"
import Image from "next/image"
import {
  ArrowDownRight,
  Briefcase,
  FileDown,
  GraduationCap,
  Mail,
  MapPin,
} from "lucide-react"
import { FaGithub, FaLinkedinIn } from "react-icons/fa6"

import { Tilt3D } from "@/components/motion/tilt-3d"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { PORTFOLIO_PROFILE } from "@/lib/data/portfolio"
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

export function HeroSection() {
  const containerRef = React.useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
      tl.from("[data-hero-reveal]", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
      }).from(
        "[data-hero-photo]",
        {
          scale: 0.96,
          opacity: 0,
          duration: 0.85,
        },
        "-=0.45"
      )
    },
    { scope: containerRef }
  )

  const { contact, cvUrl, portrait } = PORTFOLIO_PROFILE
  const hasSocials = Boolean(contact.githubUrl || contact.linkedinUrl || contact.email)

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative overflow-hidden border-b border-border/80 bg-gradient-to-b from-background via-background to-surface-secondary/50"
    >
      {/* Subtle atmospheric sky glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[440px] w-[440px] rounded-full bg-primary/10 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-12 lg:py-28">
        <div className="flex flex-col items-start gap-5 lg:col-span-7">
          <div data-hero-reveal className="flex flex-wrap items-center gap-2.5">
            <Badge
              variant="outline"
              className="rounded-full border-primary/35 bg-primary/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-primary uppercase"
            >
              {PORTFOLIO_PROFILE.greeting}
            </Badge>
            <span className="text-xs font-medium text-muted-foreground">
              {PORTFOLIO_PROFILE.tagline}
            </span>
          </div>

          <div className="space-y-2" data-hero-reveal>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {PORTFOLIO_PROFILE.name}
            </h1>
            <p className="text-xl font-semibold text-primary sm:text-2xl">
              {PORTFOLIO_PROFILE.role}
            </p>
            <p className="text-sm font-medium text-muted-foreground sm:text-base">
              {PORTFOLIO_PROFILE.supportingText}
            </p>
          </div>

          <p
            data-hero-reveal
            className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            {PORTFOLIO_PROFILE.heroIntro}
          </p>

          {/* Compact Professional Info Strip */}
          <div
            data-hero-reveal
            className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-xs text-muted-foreground"
          >
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="h-3.5 w-3.5 text-primary" />
              <span>
                {PORTFOLIO_PROFILE.role} at{" "}
                <strong className="font-medium text-foreground">
                  {PORTFOLIO_PROFILE.company}
                </strong>
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              <span>Based in {PORTFOLIO_PROFILE.location}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-3.5 w-3.5 text-primary" />
              <span>Studying at {PORTFOLIO_PROFILE.university}</span>
            </span>
          </div>

          {/* CTAs */}
          <div
            data-hero-reveal
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <a
              href="#projects"
              className={cn(
                buttonVariants({ size: "lg" }),
                "gap-2 rounded-full px-6 shadow-lg shadow-primary/15"
              )}
            >
              <span>Explore My Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "rounded-full border-border bg-card/70 px-6"
              )}
            >
              Contact Me
            </a>

            {cvUrl && (
              <a
                href={cvUrl}
                download
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "gap-2 rounded-full border-primary/40 bg-primary/10 px-6 text-primary"
                )}
              >
                <FileDown className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            )}
          </div>

          {/* Verified Social Icons (only rendered when configured) */}
          {hasSocials && (
            <div data-hero-reveal className="flex items-center gap-2.5 pt-1">
              {contact.githubUrl && (
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "icon" }),
                    "rounded-full border-border bg-card/70 hover:border-primary/50"
                  )}
                >
                  <FaGithub className="h-4 w-4" />
                </a>
              )}
              {contact.linkedinUrl && (
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "icon" }),
                    "rounded-full border-border bg-card/70 hover:border-primary/50"
                  )}
                >
                  <FaLinkedinIn className="h-4 w-4" />
                </a>
              )}
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  aria-label="Email Dil Afsana Swarna"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "icon" }),
                    "rounded-full border-border bg-card/70 hover:border-primary/50"
                  )}
                >
                  <Mail className="h-4 w-4" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Professional Photograph */}
        <div data-hero-photo className="lg:col-span-5">
          <Tilt3D maxTilt={5} className="mx-auto w-full max-w-[380px]">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-2.5 shadow-2xl shadow-primary/10">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border/70">
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between px-2 pb-1 text-xs">
                <span className="font-medium text-foreground">
                  {PORTFOLIO_PROFILE.name}
                </span>
                <span className="inline-flex items-center gap-1.5 text-primary">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  <span>{PORTFOLIO_PROFILE.company}</span>
                </span>
              </div>
            </div>
          </Tilt3D>
        </div>
      </div>
    </section>
  )
}
