"use client"
/**
 * Home page: composes the landing hero and gallery sections.
 */
import Gallery from "@/components/Gallery"
import HeroHeader from "@/components/HeroHeader"

export default function Home() {
  return (
    <div>
      <HeroHeader />
      <Gallery />
    </div>
  )
}
