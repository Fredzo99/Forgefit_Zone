import { HeroSection } from "@/components/hero-section"
import { FeatureGrid } from "@/components/feature-grid"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <FeatureGrid />
    </main>
  )
}
