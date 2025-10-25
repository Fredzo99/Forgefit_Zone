"use client"

import { Card } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Alex Rivera",
    role: "Lost 45 lbs in 6 months",
    content:
      "ForgeFit.Zone completely transformed my approach to fitness. The coach matching system connected me with the perfect trainer, and the goal tracking kept me accountable every single day.",
    rating: 5,
    image: "/fitness-transformation-male-portrait.jpg",
  },
  {
    name: "Jessica Chen",
    role: "Gained 15 lbs muscle",
    content:
      "The combination of gym access, expert coaching, and quality supplements all in one platform made my muscle-building journey so much easier. Best investment in my fitness.",
    rating: 5,
    image: "/athletic-female-fitness-portrait.jpg",
  },
  {
    name: "Marcus Thompson",
    role: "Marathon Runner",
    content:
      "As an endurance athlete, having everything I need in one ecosystem is game-changing. The nutrition tracking and coach support helped me PR my marathon time.",
    rating: 5,
    image: "/male-runner-athlete-portrait.jpg",
  },
]

export function Testimonials() {
  return (
    <section className="py-24 bg-card/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-[family-name:var(--font-orbitron)] text-4xl md:text-5xl font-bold">
            <span className="text-primary">Forged</span> By The Community
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Real transformations from real members</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="group bg-card border-border hover:border-primary transition-all p-8 relative">
              <Quote className="absolute top-6 right-6 h-12 w-12 text-primary/20" />

              <div className="relative space-y-6">
                {/* Rating */}
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-primary fill-primary" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-muted-foreground leading-relaxed">"{testimonial.content}"</p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-4 border-t border-border">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-primary"
                  />
                  <div>
                    <div className="font-[family-name:var(--font-orbitron)] font-bold text-foreground">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-primary">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
