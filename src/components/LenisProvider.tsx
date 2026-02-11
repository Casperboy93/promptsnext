"use client"
/**
 * LenisProvider initializes Lenis smooth scrolling and exposes an accessor via context.
 * Bridges Lenis scroll events to GSAP ScrollTrigger.
 */
import { createContext, useContext, useEffect, useRef } from "react"
import Lenis from "lenis"
import { ScrollTrigger } from "@/lib/gsap"

const LenisContext = createContext<() => Lenis | null>(() => null)
export function useLenis() {
  return useContext(LenisContext)
}

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis()
    ref.current = lenis

    const raf = (time: number) => {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    const onScroll = () => ScrollTrigger.update()
    lenis.on("scroll", onScroll)

    return () => {
      lenis.off("scroll", onScroll)
      lenis.destroy()
      ref.current = null
    }
  }, [])

  return <LenisContext.Provider value={() => ref.current}>{children}</LenisContext.Provider>
}
