"use client"

import * as React from "react"
import { ChevronDown, FileDown, Menu, Moon, Sun, X } from "lucide-react"
import { useTheme } from "next-themes"

import { BrandLogo } from "@/components/portfolio/brand-logo"
import { Button, buttonVariants } from "@/components/ui/button"
import { PORTFOLIO_PROFILE } from "@/lib/data/portfolio"
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

const PRIMARY_NAV = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "education", label: "Education", href: "#education" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
]

const MORE_NAV = [
  { id: "research", label: "Research", href: "#research" },
  { id: "achievements", label: "Achievements", href: "#achievements" },
  { id: "beyond-coding", label: "Beyond Coding", href: "#beyond-coding" },
]

const ALL_NAV = [
  ...PRIMARY_NAV,
  ...MORE_NAV,
  { id: "contact", label: "Contact", href: "#contact" },
]

const emptySubscribe = () => () => {}

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [moreOpen, setMoreOpen] = React.useState(false)
  const [activeId, setActiveId] = React.useState("home")
  const progressRef = React.useRef<HTMLDivElement>(null)
  const dropdownRef = React.useRef<HTMLDivElement>(null)

  const isDark = mounted ? resolvedTheme === "dark" : true

  useGSAP(() => {
    if (!progressRef.current || prefersReducedMotion()) return

    gsap.to(progressRef.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.2,
      },
    })
  })

  React.useEffect(() => {
    const ids = ALL_NAV.map((item) => item.id)
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setMoreOpen(false)
      }
    }
    document.addEventListener("mousedown", handleOutside)
    return () => document.removeEventListener("mousedown", handleOutside)
  }, [])

  const isMoreActive = MORE_NAV.some((item) => item.id === activeId)

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#home" className="group flex items-center gap-3">
          <BrandLogo className="h-9 w-9 transition-transform duration-300 group-hover:scale-105" />
          <div className="hidden flex-col sm:flex">
            <span className="text-sm font-semibold tracking-tight text-foreground">
              {PORTFOLIO_PROFILE.name}
            </span>
            <span className="text-[11px] font-medium text-muted-foreground">
              {PORTFOLIO_PROFILE.role}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-border/80 bg-card/70 px-2 py-1 lg:flex"
        >
          {PRIMARY_NAV.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                activeId === link.id
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {link.label}
            </a>
          ))}

          {/* Grouped More Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((prev) => !prev)}
              className={cn(
                "flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                isMoreActive
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span>More</span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform",
                  moreOpen && "rotate-180"
                )}
              />
            </button>

            {moreOpen && (
              <div className="absolute top-full right-0 mt-2 w-44 rounded-xl border border-border bg-card p-1.5 shadow-xl">
                {MORE_NAV.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMoreOpen(false)}
                    className={cn(
                      "block rounded-lg px-3 py-2 text-xs font-medium transition-colors",
                      activeId === item.id
                        ? "bg-primary/15 text-primary"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="#contact"
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
              activeId === "contact"
                ? "bg-primary/15 text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2">
          {PORTFOLIO_PROFILE.cvUrl && (
            <a
              href={PORTFOLIO_PROFILE.cvUrl}
              download
              className={cn(
                buttonVariants({ size: "sm" }),
                "hidden gap-1.5 rounded-full px-3.5 text-xs sm:inline-flex"
              )}
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>Download CV</span>
            </a>
          )}

          <Button
            variant="outline"
            size="icon"
            aria-label="Toggle color theme"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="h-9 w-9 rounded-full border-border bg-card/70"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-primary" />
            ) : (
              <Moon className="h-4 w-4 text-primary" />
            )}
          </Button>

          <Button
            variant="outline"
            size="icon"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="h-9 w-9 rounded-full border-border bg-card/70 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="h-[2px] w-full origin-left scale-x-0 bg-primary"
      />

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-border bg-background/95 px-4 py-4 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {ALL_NAV.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2 text-xs font-medium transition-colors",
                  activeId === link.id
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
