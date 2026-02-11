"use client"
/**
 * Gallery renders a parallax masonry grid with staggered reveals and a lightbox.
 * Uses GSAP ScrollTrigger for parallax and item animations.
 */
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { gsap } from "@/lib/gsap"

const sources = [
  "https://ik.imagekit.io/palladium/index-page/c-1-910w.webp",
  "https://ik.imagekit.io/palladium/index-page/c-2-1273w.webp",
  "https://ik.imagekit.io/palladium/index-page/c-3-1273w.webp",
  "https://ik.imagekit.io/palladium/index-page/c-4-910w.webp",
  "https://ik.imagekit.io/palladium/index-page/c-5-910w.webp",
  "https://ik.imagekit.io/palladium/index-page/c-6-1273w.webp",
  "https://ik.imagekit.io/palladium/index-page/c-7-1273w.webp",
  "https://ik.imagekit.io/palladium/index-page/c-8-910w.webp",
  "https://ik.imagekit.io/palladium/index-page/c-9-910w.webp",
  "https://ik.imagekit.io/palladium/index-page/c-10-1273w.webp",
  "https://ik.imagekit.io/palladium/index-page/c-11-1273w.webp",
  "https://ik.imagekit.io/palladium/index-page/c-12-910w.webp",
]

export default function Gallery() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const titleRef = useRef<HTMLHeadingElement | null>(null)
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null)

  useEffect(() => {
    const container = containerRef.current
    const section = sectionRef.current
    const title = titleRef.current
    if (!container || !section) return

    const triggers: gsap.core.Tween[] = []

    // Section title animation
    if (title) {
      const titleAnim = gsap.from(title, {
        yPercent: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      })
      triggers.push(titleAnim)
    }

    // Parallax columns with varied speeds
    const cols = Array.from(container.querySelectorAll<HTMLDivElement>(".parallax-col"))
    cols.forEach((col) => {
      const speed = Number(col.dataset.speed || "-12")
      const tween = gsap.to(col, {
        yPercent: speed,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      })
      triggers.push(tween)
    })

    // Staggered reveal with 3D effect
    const items = Array.from(container.querySelectorAll<HTMLElement>(".img-unit"))
    items.forEach((el, index) => {
      // Initial hidden state
      gsap.set(el, { autoAlpha: 0, y: 60, scale: 0.95, rotationX: 8 })

      const reveal = gsap.to(el, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        rotationX: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
        delay: (index % 4) * 0.08, // Stagger within each row
      })
      triggers.push(reveal)

      // Dynamic gap expansion as items enter
      const gapTween = gsap.to(el, {
        marginBottom: 32,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          end: "top 20%",
          scrub: 0.4,
        },
      })
      triggers.push(gapTween)
    })

    return () => {
      triggers.forEach(t => t.kill())
    }
  }, [])

  // Handle body overflow when lightbox is open
  useEffect(() => {
    if (lightboxSrc) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [lightboxSrc])

  const openLightbox = (src: string) => {
    setLightboxSrc(src)
  }

  const closeLightbox = () => {
    setLightboxSrc(null)
  }

  return (
    <>
      <div id="galeriesection" ref={sectionRef} className="py-[12vw] lg:py-[8vh] relative">
        {/* Section header */}
        <div className="o-container mb-12 lg:mb-20">
          <h2
            ref={titleRef}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center"
          >
            <span className="c-orange">Featured</span> Gallery
          </h2>
          <p className="text-center mt-4 opacity-60 max-w-xl mx-auto">
            Explore our curated collection of stunning visual prompts
          </p>
        </div>

        {/* Decorative gradient line */}
        <div className="divider-gradient w-1/2 mx-auto mb-12 lg:mb-20" />

        <div
          ref={containerRef}
          className="relative m-auto max-w-[2400px] grid grid-cols-1 gap-x-5 px-[4vw] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:px-[6vw]"
          style={{ perspective: "1200px" }}
        >
          {(() => {
            const images = Array.from({ length: 28 }, (_, i) => sources[i % sources.length])
            const columns: string[][] = [[], [], [], []]
            images.forEach((src, i) => { columns[i % 4].push(src) })
            const speeds = [-18, -5, -12, -25]

            return columns.map((col, idx) => (
              <div
                key={idx}
                className="parallax-col flex flex-col"
                data-speed={String(speeds[idx])}
                style={{ transformStyle: "preserve-3d" }}
              >
                {col.map((src, jdx) => (
                  <div
                    key={`${idx}-${jdx}`}
                    className="img-unit aspect-2-3 cursor-pointer group"
                    onClick={() => openLightbox(src)}
                  >
                    <Image
                      src={src}
                      alt={`Gallery image ${idx * 7 + jdx + 1}`}
                      fill
                      className="object-cover"
                      sizes="(min-width:1024px) 22vw, (min-width:768px) 32vw, 90vw"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 z-10 flex items-end p-4">
                      <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
                        <span className="text-white text-sm font-medium opacity-90">
                          View Full
                        </span>
                      </div>
                    </div>
                    {/* Corner accent */}
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm grid place-items-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 transform scale-75 group-hover:scale-100">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                ))}
              </div>
            ))
          })()}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxSrc && (
        <div
          className="overlay"
          onClick={closeLightbox}
        >
          <div className="overlay-bg" />
          <div
            className="relative max-w-[90vw] max-h-[85vh] z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute -top-12 right-0 text-white/80 hover:text-white transition-colors"
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
              </svg>
            </button>
            <Image
              src={lightboxSrc}
              alt="Full size image"
              width={1200}
              height={1600}
              className="rounded-2xl object-contain max-h-[85vh] w-auto"
              priority
            />
          </div>
        </div>
      )}
    </>
  )
}
