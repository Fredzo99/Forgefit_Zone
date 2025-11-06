import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { AnimatedCounter } from "@/components/animated-counter"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image src="/fitness-background.jpg" alt="Fitness athletes" fill className="object-cover opacity-40" priority />
        <div className="absolute inset-0 matrix-bg" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl space-y-8">
          <h1 className="font-[family-name:var(--font-orbitron)] text-4xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight">
            <span className="text-primary">A Forging Zone</span>
            <span className="text-foreground"> - For Absolute Fitness</span>
          </h1>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-foreground max-w-xl leading-relaxed">
            The all-in-one fitness ecosystem: gyms, coaches, goals & gear. Transform your body and mind with
            cutting-edge technology.
          </p>

          {/* Buttons with Link wrappers */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link href="/register">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 group"
              >
                Join The Movement
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="#demo">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-foreground text-foreground hover:bg-foreground hover:text-background text-lg px-8 py-6 bg-transparent"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </Link>
          </div>

          <div className="flex justify-center pt-12">
            <div className="grid grid-cols-3 gap-8 md:gap-12 max-w-3xl">
              <div className="space-y-2 text-center">
                <AnimatedCounter end={10000} suffix="+" />
                <div className="text-sm text-foreground">Active Members</div>
              </div>
              <div className="space-y-2 text-center">
                <AnimatedCounter end={500} suffix="+" />
                <div className="text-sm text-foreground">Partner Gyms</div>
              </div>
              <div className="space-y-2 text-center">
                <AnimatedCounter end={200} suffix="+" />
                <div className="text-sm text-foreground">Expert Coaches</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
