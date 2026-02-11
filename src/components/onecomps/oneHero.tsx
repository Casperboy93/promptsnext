"use client"
import { useEffect, useRef } from "react"
import { gsap } from "@/lib/gsap"
import Link from "next/link"

export default function OneHero() {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const titleRef = useRef<HTMLDivElement | null>(null)
  const subRef = useRef<HTMLDivElement | null>(null)
  const imgRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const t = titleRef.current
    const s = subRef.current
    const i = imgRef.current
    if (!t || !s || !i) return

    gsap.set([t, s, i], { willChange: "transform, opacity" })
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
    tl.fromTo(i, { scale: 1.12, opacity: 0 }, { scale: 1, opacity: 1, duration: 1 })
      .fromTo(t, { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9 }, 0.2)
      .fromTo(s, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 0.8, duration: 0.8 }, 0.4)

    return () => tl.kill()
  }, [])

  return (
    <section ref={rootRef} className="relative min-h-[92vh] pt-20 overflow-hidden">
      <div className="absolute -top-20 -left-20 w-[520px] h-[520px] rounded-full blur-[80px] bg-gradient-to-br from-[#3b82f6]/30 to-[#6ee7b7]/20" />
      <div className="absolute -bottom-24 -right-24 w-[560px] h-[560px] rounded-full blur-[90px] bg-gradient-to-br from-[#f59e0b]/25 to-[#ef4444]/30" />

      <div className="o-container relative z-10 grid gap-10 lg:grid-cols-2 items-center">
        <div className="grid gap-6">
          <div ref={titleRef} className="baron overflow-hidden text-[9vw] sm:text-[6vw] leading-none font-extrabold tracking-tight">
            PROMPTS ONE
          </div>
          <div ref={subRef} className="overflow-hidden text-[5vw] sm:text-[2.6vw] font-light text-[#6ee7b7]">
            Fresh design experiment
          </div>
          <div className="grid grid-cols-2 gap-3 max-w-md">
            <a href="#one-gallery" className="btn">Explore</a>
            <Link href="/" className="btn bg-orange">Back Home</Link>
          </div>
        </div>

        <div ref={imgRef} className="h-[60vh] sm:h-[70vh] px-[4vw]">
          <div
            className="m-auto h-full max-w-[680px] rounded-[4rem] bg-cover bg-center bg-no-repeat animate-pulse-glow"
            style={{ backgroundImage: "url('https://ik.imagekit.io/palladium/index-page/Hero_img_light.webp')" }}
          />
        </div>
      </div>
    </section>
  )
}
