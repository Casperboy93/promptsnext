"use client"
/**
 * Footer displays brand, quick links, and social section.
 * Reveals on scroll with GSAP animations.
 */
import { useEffect, useRef } from "react"
import Link from "next/link"
import { gsap } from "@/lib/gsap"
import SocialLinks from "./SocialLinks"

export default function Footer() {
  const footerRef = useRef<HTMLElement | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const footer = footerRef.current
    const content = contentRef.current
    if (!footer || !content) return

    // Reveal animation on scroll
    gsap.from(content, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: footer,
        start: "top 90%",
        toggleActions: "play none none reverse",
      },
    })
  }, [])

  return (
    <footer ref={footerRef} className="footer-section mt-32 py-16 text-sm">
      <div ref={contentRef} className="o-container">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 items-start">
          {/* Brand column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff8a36] to-[#ff5500] grid place-items-center text-white font-bold text-lg">
                P
              </span>
              <span className="brand text-xl">Prompts</span>
            </div>
            <p className="opacity-60 leading-relaxed max-w-xs">
              Creative prompts and visual inspiration for photographers and artists.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider opacity-50">
              Quick Links
            </h4>
            <nav className="grid gap-2">
              <Link href="/" className="nav-link w-fit opacity-70 hover:opacity-100">Home</Link>
              <Link href="/gallery" className="nav-link w-fit opacity-70 hover:opacity-100">Gallery</Link>
              <Link href="/login" className="nav-link w-fit opacity-70 hover:opacity-100">Login</Link>
            </nav>
          </div>

          {/* Social column */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <h4 className="text-sm font-semibold uppercase tracking-wider opacity-50">
              Connect
            </h4>
            <SocialLinks />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="divider-gradient mt-12 mb-8" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs opacity-50">
          <div>© {new Date().getFullYear()} Oddou Studio. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:opacity-100 transition-opacity">Privacy</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
