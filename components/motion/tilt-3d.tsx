"use client"

import * as React from "react"

import { gsap, prefersReducedMotion } from "@/lib/gsap"
import { cn } from "@/lib/utils"

interface Tilt3DProps {
  children: React.ReactNode
  className?: string
  maxTilt?: number
}

export function Tilt3D({ children, className, maxTilt = 7 }: Tilt3DProps) {
  const cardRef = React.useRef<HTMLDivElement>(null)
  const glareRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const el = cardRef.current
    if (!el || prefersReducedMotion()) return

    const rotateXTo = gsap.quickTo(el, "rotateX", {
      duration: 0.45,
      ease: "power3.out",
    })
    const rotateYTo = gsap.quickTo(el, "rotateY", {
      duration: 0.45,
      ease: "power3.out",
    })

    function handleMove(e: PointerEvent) {
      if (!el) return
      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height

      const rx = (0.5 - py) * maxTilt * 2
      const ry = (px - 0.5) * maxTilt * 2

      rotateXTo(rx)
      rotateYTo(ry)

      if (glareRef.current) {
        glareRef.current.style.opacity = "1"
        glareRef.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, oklch(0.76 0.115 228 / 0.15), transparent 60%)`
      }
    }

    function handleLeave() {
      rotateXTo(0)
      rotateYTo(0)
      if (glareRef.current) {
        glareRef.current.style.opacity = "0"
      }
    }

    el.addEventListener("pointermove", handleMove)
    el.addEventListener("pointerleave", handleLeave)

    return () => {
      el.removeEventListener("pointermove", handleMove)
      el.removeEventListener("pointerleave", handleLeave)
    }
  }, [maxTilt])

  return (
    <div className={cn("perspective-1200", className)}>
      <div
        ref={cardRef}
        className="preserve-3d relative h-full w-full will-change-transform"
      >
        {children}
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
        />
      </div>
    </div>
  )
}
