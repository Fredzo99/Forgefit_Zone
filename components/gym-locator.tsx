"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, Search, Star, Navigation } from "lucide-react"

const gyms = [
  {
    name: "Bamenda Fitness Hub",
    distance: "0.3 km",
    rating: 4.8,
    members: 850,
    price: "15,000 XAF/mo",
    lat: 5.9631,
    lng: 10.1591,
  },
  {
    name: "Nkwen Power Gym",
    distance: "1.5 km",
    rating: 4.9,
    members: 620,
    price: "12,000 XAF/mo",
    lat: 5.9831,
    lng: 10.1691,
  },
  {
    name: "Mankon Elite Training",
    distance: "2.8 km",
    rating: 4.7,
    members: 1100,
    price: "18,000 XAF/mo",
    lat: 5.9931,
    lng: 10.1491,
  },
  {
    name: "Bambili Strength Lab",
    distance: "5.2 km",
    rating: 4.6,
    members: 450,
    price: "10,000 XAF/mo",
    lat: 6.0031,
    lng: 10.2391,
  },
]

export function GymLocator() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <section id="gyms" className="py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-[family-name:var(--font-orbitron)] text-4xl md:text-5xl font-bold">
            <span className="text-primary">Find</span> Your Perfect Gym
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover and subscribe to premium fitness facilities near you
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Search Bar */}
          <div className="mb-8 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Enter your location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background border-border focus:border-primary h-12"
              />
            </div>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-8">
              <Navigation className="mr-2 h-5 w-5" />
              Use My Location
            </Button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Gym List */}
            {gyms.map((gym, index) => (
              <Card key={index} className="p-6 bg-card border-border hover:border-primary transition-all group">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-[family-name:var(--font-orbitron)] text-lg font-bold text-foreground mb-2">
                      {gym.name}
                    </h3>
                    <div className="flex items-center gap-2 text-sm mb-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="text-foreground">{gym.distance}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(gym.rating) ? "text-primary fill-primary" : "text-muted-foreground"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-foreground font-bold">{gym.rating}</span>
                    </div>
                    <div className="text-sm text-foreground">{gym.members} members</div>
                  </div>
                  <div className="font-[family-name:var(--font-orbitron)] text-2xl font-bold text-primary">
                    {gym.price}
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground group-hover:glow-red-sm">
                    Subscribe Now
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Map Section */}
          <Card className="mt-8 p-4 bg-card border-border h-[400px] relative overflow-hidden">
            <div className="absolute inset-0 bg-background">
              <img
                src="/dark-map-of-cameroon-northwest-region-bamenda.jpg"
                alt="Cameroon Northwest Region - Gym locations"
                className="w-full h-full object-cover opacity-40 grayscale"
              />
              <div className="absolute top-[45%] left-[48%] animate-pulse">
                <MapPin className="h-8 w-8 text-primary fill-primary drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
              </div>
              <div className="absolute top-[40%] left-[52%] animate-pulse delay-200">
                <MapPin className="h-8 w-8 text-primary fill-primary drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
              </div>
              <div className="absolute top-[50%] left-[45%] animate-pulse delay-500">
                <MapPin className="h-8 w-8 text-primary fill-primary drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
              </div>
              <div className="absolute top-[35%] left-[55%] animate-pulse delay-700">
                <MapPin className="h-8 w-8 text-primary fill-primary drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
            </div>
            <div className="relative z-10 p-4">
              <div className="bg-card/90 backdrop-blur-sm border border-primary/20 rounded-lg p-3 inline-block">
                <p className="text-sm font-[family-name:var(--font-orbitron)] text-primary">
                  📍 Northwest Region, Cameroon
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
