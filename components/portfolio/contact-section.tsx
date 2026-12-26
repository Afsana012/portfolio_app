"use client"

import * as React from "react"
import {
  AlertCircle,
  ExternalLink,
  FileDown,
  FileText,
  Mail,
  MapPin,
  Send,
} from "lucide-react"
import { FaGithub, FaLinkedinIn } from "react-icons/fa6"

import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PORTFOLIO_PROFILE } from "@/lib/data/portfolio"
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

const RESUME_SECTIONS = [
  "Professional Experience (Zephlo)",
  "Technical Skills",
  "Educational Background (UIU · HSC · SSC)",
  "Selected Projects (BachNest & FYDP)",
  "Scholarships & Achievements",
]

export function ContactSection() {
  const sectionRef = React.useRef<HTMLDivElement>(null)
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [status, setStatus] = React.useState<{
    type: "idle" | "error" | "success"
    text: string
  }>({ type: "idle", text: "" })
  const [submitting, setSubmitting] = React.useState(false)

  const { contact, cvUrl } = PORTFOLIO_PROFILE
  const canSend = Boolean(contact.formEndpoint || contact.email)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      gsap.from("[data-contact-reveal]", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      setStatus({
        type: "error",
        text: "Please complete all fields before submitting.",
      })
      return
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    if (!emailValid) {
      setStatus({
        type: "error",
        text: "Please enter a valid email address.",
      })
      return
    }

    if (!contact.formEndpoint) {
      if (contact.email) {
        const body = `${formData.message}\n\n${formData.name} (${formData.email})`
        window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`
      }
      return
    }

    setSubmitting(true)
    setStatus({ type: "idle", text: "" })

    try {
      const res = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      if (!res.ok) {
        throw new Error("Request failed")
      }
      setStatus({
        type: "success",
        text: "Your message has been sent successfully.",
      })
      setFormData({ name: "", email: "", subject: "", message: "" })
    } catch {
      setStatus({
        type: "error",
        text: "Unable to send message right now. Please try again later.",
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div ref={sectionRef}>
      {/* 21 · Resume and CV Section */}
      <section
        id="resume"
        className="border-b border-border/80 bg-surface-secondary/40 py-16 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Card
            data-contact-reveal
            className="border-border/85 bg-card/85 shadow-sm"
          >
            <CardContent className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-center">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  <FileText className="h-3.5 w-3.5" />
                  <span>Resume &amp; Curriculum Vitae</span>
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Curriculum Vitae Overview
                </h2>
                <div className="flex flex-wrap gap-2 pt-1">
                  {RESUME_SECTIONS.map((item) => (
                    <Badge
                      key={item}
                      variant="outline"
                      className="border-border/80 bg-background/60 text-xs font-normal text-muted-foreground"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                {cvUrl ? (
                  <>
                    <a
                      href={cvUrl}
                      download
                      className={cn(
                        buttonVariants({ size: "lg" }),
                        "gap-2 rounded-full px-6"
                      )}
                    >
                      <FileDown className="h-4 w-4" />
                      <span>Download Resume</span>
                    </a>
                    <a
                      href={cvUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={cn(
                        buttonVariants({ size: "lg", variant: "outline" }),
                        "gap-2 rounded-full px-6"
                      )}
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>View Resume</span>
                    </a>
                  </>
                ) : (
                  <p className="rounded-xl border border-dashed border-border bg-background/60 px-4 py-2.5 text-xs text-muted-foreground">
                    Resume PDF will appear here once uploaded.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 22 · Contact Section */}
      <section id="contact" className="py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info Column */}
            <div data-contact-reveal className="space-y-6 lg:col-span-5">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                  Contact
                </p>
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Let&apos;s Connect
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  I am always interested in connecting with technology
                  enthusiasts, exploring meaningful opportunities, and
                  collaborating on innovative projects. Feel free to reach out
                  to discuss software development, research, creative ideas, or
                  professional opportunities.
                </p>
              </div>

              <div className="space-y-3 rounded-2xl border border-border/80 bg-card/75 p-5 text-sm">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0 text-primary" />
                  <span>{contact.location}</span>
                </div>

                {contact.email && (
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-center gap-3 text-foreground transition-colors hover:text-primary"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-primary" />
                    <span>{contact.email}</span>
                  </a>
                )}

                {(contact.linkedinUrl || contact.githubUrl) && (
                  <div className="flex items-center gap-2.5 pt-2">
                    {contact.githubUrl && (
                      <a
                        href={contact.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                        className={cn(
                          buttonVariants({ variant: "outline", size: "icon" }),
                          "rounded-full border-border bg-background/70 hover:border-primary/50"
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
                        aria-label="LinkedIn"
                        className={cn(
                          buttonVariants({ variant: "outline", size: "icon" }),
                          "rounded-full border-border bg-background/70 hover:border-primary/50"
                        )}
                      >
                        <FaLinkedinIn className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right Accessible Contact Form */}
            <div data-contact-reveal className="lg:col-span-7">
              <Card className="border-border/85 bg-card/85 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-foreground">
                    Send a Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="text-xs font-medium text-foreground"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              name: e.target.value,
                            }))
                          }
                          placeholder="Your name"
                          className="w-full rounded-xl border border-input bg-background/70 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="text-xs font-medium text-foreground"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }))
                          }
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-input bg-background/70 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-subject"
                        className="text-xs font-medium text-foreground"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            subject: e.target.value,
                          }))
                        }
                        placeholder="Software engineering, research, or collaboration"
                        className="w-full rounded-xl border border-input bg-background/70 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="text-xs font-medium text-foreground"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            message: e.target.value,
                          }))
                        }
                        placeholder="Write your message..."
                        className="w-full rounded-xl border border-input bg-background/70 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                      />
                    </div>

                    {status.type !== "idle" && (
                      <div
                        role="status"
                        className={cn(
                          "flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs",
                          status.type === "error"
                            ? "border-destructive/40 bg-destructive/10 text-destructive"
                            : "border-primary/40 bg-primary/10 text-primary"
                        )}
                      >
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>{status.text}</span>
                      </div>
                    )}

                    {!canSend && (
                      <p className="text-xs text-muted-foreground">
                        The contact form isn&apos;t available yet.
                      </p>
                    )}

                    <Button
                      type="submit"
                      size="lg"
                      disabled={submitting || !canSend}
                      className="gap-2 rounded-full px-6"
                    >
                      <Send className="h-4 w-4" />
                      <span>{submitting ? "Sending..." : "Send Message"}</span>
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
