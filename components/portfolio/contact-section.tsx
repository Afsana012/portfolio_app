"use client"

import * as React from "react"
import { ArrowUpRight, Check, Copy, Mail, MapPin } from "lucide-react"
import { FaGithub, FaLinkedinIn } from "react-icons/fa6"

import { Button, buttonVariants } from "@/components/ui/button"
import { PORTFOLIO_PROFILE } from "@/lib/data/portfolio"
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

export function ContactSection() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const [copied, setCopied] = React.useState(false)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      gsap.from("[data-contact-reveal]", {
        y: 24,
        opacity: 0,
        duration: 0.8,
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

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/70 p-8 backdrop-blur-sm sm:p-12 md:p-16">
          <div
            aria-hidden="true"
            className="architectural-grid pointer-events-none absolute inset-0 opacity-20"
          />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="space-y-5 lg:col-span-8">
              <p
                data-contact-reveal
                className="font-mono text-xs tracking-[0.2em] text-primary uppercase"
              >
                04 · Inquiries &amp; Collaboration
              </p>
              <h2
                data-contact-reveal
                className="font-serif text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-5xl"
              >
                Let&apos;s architect something enduring together.
              </h2>
              <p
                data-contact-reveal
                className="max-w-xl text-base leading-relaxed text-muted-foreground"
              >
                Open to fullstack engineering roles, product builds, and
                technical collaborations.
              </p>

              <div
                data-contact-reveal
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.contact.email}`}
                  className={cn(buttonVariants({ size: "lg" }), "gap-2 px-6")}
                >
                  <Mail className="h-4 w-4" />
                  <span>{PORTFOLIO_PROFILE.contact.email}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  onClick={handleCopyEmail}
                  className="gap-2 border-border/80 bg-background/60 px-5"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-primary" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Email</span>
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div
              data-contact-reveal
              className="flex flex-col gap-4 border-t border-border/70 pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
            >
              <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                <span>{PORTFOLIO_PROFILE.contact.location}</span>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <a
                  href={PORTFOLIO_PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "icon-lg" }),
                    "border-border/80 bg-background/60 hover:border-primary/50"
                  )}
                >
                  <FaGithub className="h-4 w-4" />
                </a>
                <a
                  href={PORTFOLIO_PROFILE.contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "icon-lg" }),
                    "border-border/80 bg-background/60 hover:border-primary/50"
                  )}
                >
                  <FaLinkedinIn className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
