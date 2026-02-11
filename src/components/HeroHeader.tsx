"use client"
/**
 * HeroHeader renders the landing hero with GSAP-powered entrance and scroll parallax.
 * Integrates Lenis smooth scrolling and decorative orb animations.
 */
import { useEffect, useRef } from "react"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { splitText } from "@/lib/splitText"
import { useLenis } from "@/components/LenisProvider"

export default function HeroHeader() {
  const titleRef = useRef<HTMLDivElement | null>(null)
  const subtitleRef = useRef<HTMLDivElement | null>(null)
  const heroRef = useRef<HTMLDivElement | null>(null)
  const imgWrapRef = useRef<HTMLDivElement | null>(null)
  const callTextRef = useRef<HTMLDivElement | null>(null)
  const orb1Ref = useRef<HTMLDivElement | null>(null)
  const orb2Ref = useRef<HTMLDivElement | null>(null)
  const orb3Ref = useRef<HTMLDivElement | null>(null)
  const getLenis = useLenis()

  useEffect(() => {
    const title = titleRef.current
    const subtitle = subtitleRef.current
    const hero = heroRef.current
    const imgWrap = imgWrapRef.current
    const callText = callTextRef.current
    const orb1 = orb1Ref.current
    const orb2 = orb2Ref.current
    const orb3 = orb3Ref.current
    if (!title || !subtitle || !hero || !imgWrap) return

    // Wait for next frame to ensure DOM is ready
    const rafId = requestAnimationFrame(() => {
      const tChars = splitText(title, "both").chars
      const sChars = splitText(subtitle, "both").chars

      // Set will-change for better performance
      gsap.set(imgWrap, { willChange: "transform, opacity" })

      // Enhanced entrance timeline
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } })

      // Set initial states with immediateRender false to prevent conflicts
      gsap.set(tChars, { yPercent: 120, opacity: 0, rotationX: -45 })
      gsap.set(sChars, { yPercent: 100, opacity: 0 })
      gsap.set(imgWrap, { scale: 1.1, opacity: 0 })
      gsap.set(callText, { opacity: 0, y: 60, scale: 0.9 })

      tl.to(imgWrap, { scale: 1, opacity: 1, duration: 1.2, ease: "power3.out" }, 0)
        .to(tChars, {
          yPercent: 0,
          opacity: 1,
          rotationX: 0,
          stagger: 0.04,
          duration: 1
        }, 0.3)
        .to(sChars, {
          yPercent: 0,
          opacity: 1,
          stagger: 0.03,
          duration: 0.8
        }, 0.7)
        .to(callText, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8
        }, 1)

      // Animate decorative orbs
      if (orb1 && orb2 && orb3) {
        gsap.set([orb1, orb2, orb3], { opacity: 0 })
        tl.to([orb1, orb2, orb3], { opacity: 1, duration: 1.5, stagger: 0.2 }, 0.5)

        // Floating animation for orbs
        gsap.to(orb1, { y: -30, x: 20, duration: 4, repeat: -1, yoyo: true, ease: "sine.inOut" })
        gsap.to(orb2, { y: 25, x: -15, duration: 5, repeat: -1, yoyo: true, ease: "sine.inOut" })
        gsap.to(orb3, { y: -20, x: -25, duration: 6, repeat: -1, yoyo: true, ease: "sine.inOut" })
      }

      // Scroll-driven parallax - start only after entrance animation completes
      // Use a small delay and start trigger below viewport top to prevent immediate triggering
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 1.5, // Smoother scrub
          invalidateOnRefresh: true,
        },
      })

      scrollTl
        .to("#titleHero", { yPercent: -150, opacity: 0.3, scale: 0.95 }, 0)
        .to("#subtitleHero", { yPercent: -200, opacity: 0.2 }, 0)
        .to(imgWrap, { scale: 1.15, rotate: 2, ease: "none" }, 0) // Smaller scale, no easing conflicts
        .to(callText, { xPercent: 60, opacity: 0 }, 0)

      // Parallax orbs on scroll
      if (orb1 && orb2 && orb3) {
        scrollTl.to(orb1, { yPercent: -80 }, 0)
        scrollTl.to(orb2, { yPercent: -50 }, 0)
        scrollTl.to(orb3, { yPercent: -120 }, 0)
      }

      // Reveal images when in view
      document.querySelectorAll<HTMLImageElement>(".img-unit").forEach((el) => {
        gsap.to(el, {
          autoAlpha: 1,
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            end: "top 75%",
            toggleActions: "play none none reverse",
          },
        })
      })
    })

    function cleanup() {
      cancelAnimationFrame(rafId)
      ScrollTrigger.getAll().forEach(s => s.kill())
      gsap.killTweensOf([imgWrap, title, subtitle, callText, orb1, orb2, orb3])
    }
    return cleanup
  }, [])

  const onScrollToForm = () => {
    const target = document.querySelector("#formsection") as HTMLElement | null
    const lenis = getLenis?.()
    if (lenis && target) lenis.scrollTo(target)
    else target?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div id="homesection" className="relative h-[115vh] min-h-[500px] overflow-hidden" ref={heroRef}>
      {/* Decorative floating orbs */}
      <div ref={orb1Ref} className="orb orb-orange w-[400px] h-[400px] top-[10%] left-[-5%]" />
      <div ref={orb2Ref} className="orb orb-purple w-[300px] h-[300px] top-[60%] right-[-8%]" />
      <div ref={orb3Ref} className="orb orb-green w-[250px] h-[250px] bottom-[5%] left-[20%]" />

      <div className="o-container relative z-10">
        <div id="c-header" className="relative h-[95vh] min-h-[400px] sm:h-screen">
          <div id="container-title" className="absolute top-0 grid h-3/5 w-full justify-center">
            <div
              id="titleHero"
              ref={titleRef}
              className="baron z-[1] cursor-text self-end overflow-hidden text-center text-[9vw] leading-tight font-extrabold tracking-tight sm:text-[7.5vw] xl:text-[calc((7.5px_*_1200)_/_100)]"
              style={{ perspective: "1000px" }}
            >
              PROMPTSAPP
            </div>
            <div
              id="subtitleHero"
              ref={subtitleRef}
              className="z-[1] cursor-text self-start overflow-hidden text-center text-[5.5vw] font-light leading-none text-[#ff9a4a] sm:text-[4vw] xl:text-[calc((4px_*_1200)_/_100)]"
            >
              PHOTOGRAPHE
            </div>
          </div>

          <div id="img-wrap" ref={imgWrapRef} className="z-0 h-full w-full px-[8vw] py-[8vh] sm:px-[18vw]">
            <div
              id="main-img"
              className="m-auto h-full max-h-[853px] w-[60vw] max-w-[60vw] rounded-[6rem] bg-cover bg-center bg-no-repeat transition-all duration-700 sm:max-h-full sm:w-full sm:max-w-[480px] lg:rounded-[8rem] animate-pulse-glow"
              style={{
                backgroundImage: "url('https://ik.imagekit.io/palladium/index-page/Hero_img_light.webp')",
              }}
            />
          </div>

          <div id="call-text" ref={callTextRef} className="absolute left-[68%] top-2/3 z-20 hidden w-1/5 max-w-[14rem] gap-3 sm:grid md:left-[72%] lg:top-1/2">
            <p className="text-sm opacity-70 leading-relaxed">
              Discover creative prompts and visual inspiration
            </p>
            <button
              aria-label="Try the experience"
              className="btn group"
              onClick={onScrollToForm}
            >
              <span>Explore</span>
              <svg className="btn-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h12M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="scroll-hint hidden sm:flex">
        <span className="text-xs uppercase tracking-widest opacity-60">Scroll</span>
        <div className="scroll-hint-line" />
      </div>
    </div>
  )
}
