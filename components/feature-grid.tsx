import { Card } from "@/components/ui/card"
import { MapPin, Users, Target, ShoppingBag, Dumbbell, TrendingUp } from "lucide-react"

const features = [
  {
    icon: MapPin,
    title: "Locate Gyms Near You",
    description:
      "Find and subscribe to premium gyms in your area with real-time availability and exclusive member perks.",
  },
  {
    icon: Users,
    title: "Connect with Coaches",
    description: "Book sessions with certified trainers who specialize in your fitness goals and training style.",
  },
  {
    icon: Target,
    title: "Set & Track Fitness Goals",
    description: "Create personalized workout plans and track your progress with AI-powered insights and analytics.",
  },
  {
    icon: ShoppingBag,
    title: "Shop Gear & Supplements",
    description: "Access premium fitness equipment, apparel, and supplements curated by industry experts.",
  },
  {
    icon: Dumbbell,
    title: "Custom Workout Plans",
    description: "Get AI-generated workout routines tailored to your fitness level, goals, and available equipment.",
  },
  {
    icon: TrendingUp,
    title: "Progress Analytics",
    description: "Visualize your fitness journey with detailed charts, insights, and performance metrics.",
  },
]

export function FeatureGrid() {
  return (
    <section id="features" className="py-24 relative bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-[family-name:var(--font-orbitron)] text-4xl md:text-5xl font-bold">
            <span className="text-primary">Complete</span> Fitness Ecosystem
          </h2>
          <p className="text-foreground text-lg max-w-2xl mx-auto">
            Everything you need to achieve your fitness goals in one powerful platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="group relative bg-card border-border hover:border-primary transition-all duration-300 p-8 cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300">
                    <Icon className="h-7 w-7 text-foreground group-hover:text-primary group-hover:scale-110 transition-all duration-300" />
                  </div>
                  <h3 className="font-[family-name:var(--font-orbitron)] text-xl font-bold text-primary">
                    {feature.title}
                  </h3>
                  <p className="text-foreground leading-relaxed">{feature.description}</p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
