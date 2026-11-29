"use client"

import * as React from "react"
import * as THREE from "three"
import { useTheme } from "next-themes"

import { prefersReducedMotion } from "@/lib/gsap"
import { cn } from "@/lib/utils"

interface HeroMonolithProps {
  className?: string
}

export function HeroMonolith({ className }: HeroMonolithProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const { resolvedTheme } = useTheme()

  React.useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const isDark = resolvedTheme !== "light"
    const reduced = prefersReducedMotion()

    const scene = new THREE.Scene()

    const width = container.clientWidth || 420
    const height = container.clientHeight || 420
    const aspect = width / height
    const camera = new THREE.PerspectiveCamera(42, aspect, 0.1, 100)
    const baseZ = 6.0
    camera.position.set(0, 0, aspect < 1 ? baseZ / aspect : baseZ)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    container.innerHTML = ""
    container.appendChild(renderer.domElement)

    // Lighting tailored for Oxford slate-navy + sky blue or mist pearl + cerulean
    const ambientLight = new THREE.AmbientLight(
      isDark ? 0xe0f2fe : 0xffffff,
      isDark ? 0.65 : 0.95
    )
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(
      isDark ? 0x38bdf8 : 0x0284c7,
      isDark ? 2.5 : 2.0
    )
    keyLight.position.set(4, 5, 6)
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(
      isDark ? 0xbae6fd : 0x334155,
      isDark ? 1.2 : 0.85
    )
    rimLight.position.set(-5, -3, -4)
    scene.add(rimLight)

    const group = new THREE.Group()
    scene.add(group)

    // 1. Faceted inner monolith
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 0)
    const coreMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x0f172a : 0xdbeafe,
      metalness: isDark ? 0.82 : 0.35,
      roughness: isDark ? 0.22 : 0.35,
      flatShading: true,
    })
    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    group.add(coreMesh)

    // 2. Architectural metallic wireframe cage
    const cageGeo = new THREE.IcosahedronGeometry(1.48, 0)
    const cageEdges = new THREE.EdgesGeometry(cageGeo)
    const cageMat = new THREE.LineBasicMaterial({
      color: isDark ? 0x38bdf8 : 0x0284c7,
      transparent: true,
      opacity: isDark ? 0.72 : 0.75,
    })
    const cageLines = new THREE.LineSegments(cageEdges, cageMat)
    group.add(cageLines)

    // 3. Precision orbital ring
    const ringGeo = new THREE.TorusGeometry(1.78, 0.012, 16, 120)
    const ringMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x7dd3fc : 0x0369a1,
      metalness: 0.9,
      roughness: 0.2,
    })
    const ringMesh = new THREE.Mesh(ringGeo, ringMat)
    ringMesh.rotation.x = Math.PI / 2.6
    ringMesh.rotation.y = Math.PI / 7
    group.add(ringMesh)

    const pointer = { x: 0, y: 0 }
    const target = { x: 0, y: 0 }

    function onPointerMove(e: PointerEvent) {
      const rect = container?.getBoundingClientRect()
      if (!rect) return
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
      pointer.x = Math.max(-1, Math.min(1, nx))
      pointer.y = Math.max(-1, Math.min(1, ny))
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true })

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width
        const h = entry.contentRect.height
        if (w > 0 && h > 0) {
          const nextAspect = w / h
          camera.aspect = nextAspect
          camera.position.z = nextAspect < 1 ? baseZ / nextAspect : baseZ
          camera.updateProjectionMatrix()
          renderer.setSize(w, h)
        }
      }
    })
    resizeObserver.observe(container)

    let rafId = 0
    const clock = new THREE.Clock()

    function animate() {
      const elapsed = clock.getElapsedTime()

      target.x += (pointer.x * 0.42 - target.x) * 0.045
      target.y += (pointer.y * 0.32 - target.y) * 0.045

      if (!reduced) {
        coreMesh.rotation.y = elapsed * 0.18 + target.x * 0.6
        coreMesh.rotation.x = Math.sin(elapsed * 0.25) * 0.15 - target.y * 0.5

        cageLines.rotation.y = -elapsed * 0.12 + target.x * 0.4
        cageLines.rotation.z = elapsed * 0.08

        ringMesh.rotation.z = elapsed * 0.1
        group.position.y = Math.sin(elapsed * 0.9) * 0.08
      }

      group.rotation.y = target.x * 0.35
      group.rotation.x = -target.y * 0.25

      renderer.render(scene, camera)
      if (!reduced) {
        rafId = requestAnimationFrame(animate)
      }
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("pointermove", onPointerMove)
      resizeObserver.disconnect()
      coreGeo.dispose()
      coreMat.dispose()
      cageGeo.dispose()
      cageEdges.dispose()
      cageMat.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [resolvedTheme])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        "relative h-[320px] w-full select-none sm:h-[420px] lg:h-[460px]",
        className
      )}
    />
  )
}
