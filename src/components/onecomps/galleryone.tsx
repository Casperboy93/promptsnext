"use client"
import Image from "next/image"
import { useEffect, useRef } from "react"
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
]

export default function GalleryOne() {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const tl = gsap.to(track, {
      xPercent: -60,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=1800",
        scrub: 1.2,
        pin: true,
      },
    })

    const cards = track.querySelectorAll(".g1-card")
    gsap.from(cards, {
      opacity: 0,
      y: 40,
      scale: 0.95,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: section,
        start: "top 90%",
        toggleActions: "play none none reverse",
      },
    })

    return () => tl.kill()
  }, [])

  const imgs = Array.from({ length: 16 }, (_, i) => sources[i % sources.length])

  return (
    <section id="one-gallery" ref={sectionRef} className="relative">
      <div className="o-container">
        <h2 className="display-hero c-green mb-10">Showcase</h2>
      </div>
      <div className="overflow-hidden">
        <div ref={trackRef} className="flex gap-6 px-[6vw] will-change-transform">
          {imgs.map((src, i) => (
            <div key={i} className="g1-card relative w-[42vw] sm:w-[28vw] lg:w-[22vw] aspect-2-3 rounded-2xl overflow-hidden img-card">
              <Image src={src} alt={`Gallery ${i + 1}`} fill className="object-cover" sizes="(min-width:1024px) 22vw, (min-width:768px) 28vw, 42vw" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

