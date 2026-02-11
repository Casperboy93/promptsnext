"use client"
/**
 * Header provides a fixed brand bar and a fullscreen animated menu.
 * Includes a text scramble effect on hover using GSAP.
 */
import { useEffect, useRef, useState, useCallback } from "react"
import Link from "next/link"
import { gsap } from "@/lib/gsap"
import { usePathname } from "next/navigation"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/register", label: "Sign Up" },
  { href: "/login", label: "Login" },
]

// Text scramble effect
function useTextScramble() {
  const chars = "!<>-_\\/[]{}—=+*^?#________"

  const scramble = useCallback((element: HTMLElement, finalText: string) => {
    let iteration = 0
    const originalText = finalText

    const interval = setInterval(() => {
      element.innerText = originalText
        .split("")
        .map((letter, index) => {
          if (index < iteration) {
            return originalText[index]
          }
          return chars[Math.floor(Math.random() * chars.length)]
        })
        .join("")

      if (iteration >= originalText.length) {
        clearInterval(interval)
      }

      iteration += 1 / 2
    }, 30)

    return () => clearInterval(interval)
  }, [])

  return scramble
}

export default function Header() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([])
  const brandRef = useRef<HTMLAnchorElement | null>(null)
  const scramble = useTextScramble()

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  // Animate menu open/close
  useEffect(() => {
    const menu = menuRef.current
    if (!menu) return

    if (isOpen) {
      gsap.to(menu, {
        clipPath: "circle(150% at calc(100% - 3rem) 2.25rem)",
        duration: 0.6,
        ease: "power3.inOut",
      })
      // Stagger animate links
      gsap.fromTo(
        linksRef.current.filter(Boolean),
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, delay: 0.2, ease: "power3.out" }
      )
    } else {
      gsap.to(menu, {
        clipPath: "circle(0% at calc(100% - 3rem) 2.25rem)",
        duration: 0.5,
        ease: "power3.inOut",
      })
    }
  }, [isOpen])

  const handleLinkHover = (e: React.MouseEvent<HTMLAnchorElement>, label: string) => {
    scramble(e.currentTarget, label)
  }

  const closeMenu = () => setIsOpen(false)

  return (
    <>
      {pathname?.startsWith("/designOne") ? null : (
      <header className="header-fixed">
        <Link
          ref={brandRef}
          href="/"
          className="brand c-orange flex items-center gap-2"
        >
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#ff8a36] to-[#ff5500] grid place-items-center text-white text-sm font-bold">
            P
          </span>
          <span>Prompts</span>
        </Link>

        <button
          className="burger-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          <div className={`burger-lines ${isOpen ? "is-open" : ""}`}>
            <span />
            <span />
            <span />
          </div>
        </button>
      </header>
      )}
      {pathname?.startsWith("/designOne") ? null : (
        <div
          ref={menuRef}
          className="fullscreen-menu glass-strong"
          aria-hidden={!isOpen}
        >
          <nav className="fullscreen-nav">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                ref={(el) => { linksRef.current[i] = el }}
                href={link.href}
                className="fullscreen-link"
                onClick={closeMenu}
                onMouseEnter={(e) => handleLinkHover(e, link.label)}
              >
                <span className="link-number">0{i + 1}</span>
                <span className="link-text">{link.label}</span>
                <span className="link-arrow">→</span>
              </Link>
            ))}
          </nav>

          <div className="menu-footer">
            <p className="menu-tagline">Craft your prompts</p>
          </div>
        </div>
      )}
    </>
  )
}
