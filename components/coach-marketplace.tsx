import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, Award } from "lucide-react"

const coaches = [
  {
    name: "Marcus Johnson",
    specialty: "Strength & Conditioning",
    rating: 4.9,
    reviews: 127,
    sessions: 1500,
    image: "/professional-black-american-male-fitness-coach-por.jpg",
    tags: ["Powerlifting", "Olympic Lifting"],
  },
  {
    name: "Darius Williams",
    specialty: "Weight Loss & Nutrition",
    rating: 5.0,
    reviews: 203,
    sessions: 2100,
    image: "/professional-black-american-male-personal-trainer-.jpg",
    tags: ["Fat Loss", "Meal Planning"],
  },
  {
    name: "Terrell Jackson",
    specialty: "Muscle Gain & Hypertrophy",
    rating: 4.8,
    reviews: 156,
    sessions: 1800,
    image: "/professional-black-american-male-bodybuilding-coac.jpg",
    tags: ["Bodybuilding", "Mass Gain"],
  },
  {
    name: "Isaiah Thompson",
    specialty: "HIIT & Functional Training",
    rating: 4.9,
    reviews: 189,
    sessions: 1650,
    image: "/professional-black-american-male-crossfit-coach-po.jpg",
    tags: ["CrossFit", "Cardio"],
  },
]

export function CoachMarketplace() {
  return (
    <section id="coaches" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-[family-name:var(--font-orbitron)] text-4xl md:text-5xl font-bold">
            <span className="text-primary">Elite</span> Coaching Network
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Connect with certified trainers who specialize in your fitness goals
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {["All Coaches", "Weight Loss", "Muscle Gain", "Strength", "Cardio", "Nutrition"].map((filter) => (
            <Button
              key={filter}
              variant={filter === "All Coaches" ? "default" : "outline"}
              className={
                filter === "All Coaches"
                  ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                  : "border-border hover:border-primary hover:bg-primary/10"
              }
            >
              {filter}
            </Button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {coaches.map((coach, index) => (
            <Card
              key={index}
              className="group bg-card border-border hover:border-primary transition-all overflow-hidden"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={coach.image || "/placeholder.svg"}
                  alt={coach.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-[family-name:var(--font-orbitron)] text-xl font-bold text-foreground mb-1">
                    {coach.name}
                  </h3>
                  <p className="text-sm text-primary">{coach.specialty}</p>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(coach.rating)
                            ? "text-primary fill-primary group-hover:drop-shadow-[0_0_4px_rgba(239,68,68,0.8)]"
                            : "text-muted-foreground"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-bold text-foreground">{coach.rating}</span>
                  <span className="text-muted-foreground">({coach.reviews})</span>
                </div>

                <div className="flex items-center gap-1 text-sm text-foreground">
                  <Award className="h-4 w-4 text-primary group-hover:text-primary transition-colors" />
                  {coach.sessions}+ sessions
                </div>

                <div className="flex flex-wrap gap-2">
                  {coach.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground group-hover:glow-red-sm">
                  Book Now
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
