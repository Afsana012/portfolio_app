import { ArrowUp, Mail } from "lucide-react"
import { FaGithub, FaLinkedinIn } from "react-icons/fa6"

import { buttonVariants } from "@/components/ui/button"
import { PORTFOLIO_PROFILE } from "@/lib/data/portfolio"
import { cn } from "@/lib/utils"

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Contact", href: "#contact" },
]

export function Footer() {
  const { contact } = PORTFOLIO_PROFILE

  return (
    <footer className="border-t border-border/80 bg-surface-secondary/60 py-10">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-1">
            <p className="text-base font-bold text-foreground">
              {PORTFOLIO_PROFILE.name}
            </p>
            <p className="text-xs font-medium text-primary">
              Full-Stack Engineer | CSE Undergraduate
            </p>
            <p className="text-xs text-muted-foreground">
              {PORTFOLIO_PROFILE.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-2"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {contact.githubUrl && (
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon-sm" }),
                  "rounded-full border-border bg-card/80"
                )}
              >
                <FaGithub className="h-3.5 w-3.5" />
              </a>
            )}
            {contact.linkedinUrl && (
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon-sm" }),
                  "rounded-full border-border bg-card/80"
                )}
              >
                <FaLinkedinIn className="h-3.5 w-3.5" />
              </a>
            )}
            {contact.email && (
              <a
                href={`mailto:${contact.email}`}
                aria-label="Email"
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon-sm" }),
                  "rounded-full border-border bg-card/80"
                )}
              >
                <Mail className="h-3.5 w-3.5" />
              </a>
            )}
            <a
              href="#home"
              aria-label="Back to top"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "gap-1.5 rounded-full border-border bg-card/80 px-3 text-xs"
              )}
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {PORTFOLIO_PROFILE.name}. All
            rights reserved.
          </p>
          <p>Dhaka, Bangladesh</p>
        </div>
      </div>
    </footer>
  )
}
