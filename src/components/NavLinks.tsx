"use client"
/**
 * NavLinks renders a small navigation list with entrance animation.
 * Supports horizontal or vertical layouts and navigation callback.
 */
import Link from "next/link"
import { useRef, useEffect } from "react"
import { gsap } from "@/lib/gsap"

export default function NavLinks({
  orientation = "horizontal",
  onNavigate
}: {
  orientation?: "horizontal" | "vertical"
  onNavigate?: () => void
}) {
  const navRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    const links = nav.querySelectorAll(".nav-link")
    gsap.from(links, {
      opacity: 0,
      y: 10,
      duration: 0.4,
      stagger: 0.08,
      ease: "power2.out",
      delay: 0.6,
    })
  }, [])

  const base = orientation === "horizontal"
    ? "flex items-center gap-8"
    : "grid gap-4 text-center"

  const handle = () => onNavigate?.()

  return (
    <nav ref={navRef} className={base}>
      <Link className="nav-link" href="/" onClick={handle}>Home</Link>
      <Link className="nav-link" href="/generator" onClick={handle}>Generator</Link>
      <Link className="nav-link c-orange" href="/login" onClick={handle}>Sign In</Link>
    </nav>
  )
}
