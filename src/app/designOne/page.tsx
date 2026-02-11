import OneHeader from "@/components/onecomps/oneHeader"
import OneHero from "@/components/onecomps/oneHero"
import GalleryOne from "@/components/onecomps/galleryone"

export default function DesignOnePage() {
  return (
    <main className="min-h-screen">
      <OneHeader />
      <OneHero />
      <GalleryOne />
    </main>
  )
}

