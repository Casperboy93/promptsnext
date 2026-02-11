"use client"
/**
 * SocialLinks lists external social profiles with subtle entrance animation.
 */
import { useRef, useEffect } from "react"
import { gsap } from "@/lib/gsap"

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/benjamin_oddou/",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="6" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="18" cy="6" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@benjaminoddou",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.6 7.2c.9.3 1.6 1 1.9 1.9.5 1.9.5 5.9 0 7.8-.3.9-1 1.6-1.9 1.9-1.9.5-7.6.5-9.5 0-.9-.3-1.6-1-1.9-1.9-.5-1.9-.5-5.9 0-7.8.3-.9 1-1.6 1.9-1.9 1.9-.5 7.6-.5 9.5 0ZM10 9l6 3-6 3V9Z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/BenjaminOddou/portfolio",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.3-1.8-1.3-1.8-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1 2.1-.7 2.7-1.1-.3-.7-.4-1.5-.4-2.3-2.6-.3-5.4-1.3-5.4-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.6-1.6.1-3.4 0 0 1-.3 3.4 1.2a11.7 11.7 0 0 1 6.2 0c2.3-1.5 3.4-1.2 3.4-1.2.7 1.8.2 3.1.1 3.4.8.8 1.2 1.9 1.2 3.2 0 4.7-2.8 5.7-5.5 6 .4.3.8 1 .8 2v3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
      </svg>
    ),
  },
  {
    name: "Email",
    href: "mailto:benjaminoddou@hotmail.fr",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
]

export default function SocialLinks() {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const links = container.querySelectorAll("a")
    gsap.from(links, {
      opacity: 0,
      scale: 0.8,
      y: 10,
      duration: 0.4,
      stagger: 0.1,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: container,
        start: "top 90%",
        toggleActions: "play none none reverse",
      },
    })
  }, [])

  return (
    <div ref={containerRef} className="flex items-center gap-4 flex-wrap">
      {socials.map((social) => (
        <a
          key={social.name}
          className="group flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all duration-300"
          href={social.href}
          target="_blank"
          rel="noreferrer"
          aria-label={social.name}
        >
          <span className="text-white/70 group-hover:text-[#ff7a1a] transition-colors duration-300">
            {social.icon}
          </span>
          <span className="text-sm opacity-70 group-hover:opacity-100 transition-opacity">
            {social.name}
          </span>
        </a>
      ))}
    </div>
  )
}
