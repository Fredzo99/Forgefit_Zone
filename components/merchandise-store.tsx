import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Star } from "lucide-react"

const products = [
  {
    name: "ForgeFit Pro Resistance Bands",
    price: "$29.99",
    image: "/premium-resistance-bands-fitness-equipment.jpg",
    category: "Equipment",
    rating: 4.8,
    reviews: 124,
  },
  {
    name: "Elite Performance Hoodie",
    price: "$59.99",
    image: "/black-athletic-hoodie-fitness-apparel.jpg",
    category: "Apparel",
    rating: 4.9,
    reviews: 203,
  },
  {
    name: "Forge Protein Powder - Chocolate",
    price: "$49.99",
    image: "/protein-powder-supplement-container.jpg",
    category: "Supplements",
    rating: 5.0,
    reviews: 456,
  },
  {
    name: "Premium Lifting Gloves",
    price: "$24.99",
    image: "/black-weightlifting-gloves.jpg",
    category: "Equipment",
    rating: 4.7,
    reviews: 89,
  },
  {
    name: "ForgeFit Training Shorts",
    price: "$39.99",
    image: "/athletic-training-shorts-black.jpg",
    category: "Apparel",
    rating: 4.8,
    reviews: 167,
  },
  {
    name: "Pre-Workout Energy Formula",
    price: "$34.99",
    image: "/pre-workout-supplement-red-container.jpg",
    category: "Supplements",
    rating: 4.9,
    reviews: 312,
  },
]

export function MerchandiseStore() {
  return (
    <section id="shop" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-[family-name:var(--font-orbitron)] text-4xl md:text-5xl font-bold">
            <span className="text-primary">Gear</span> & Supplements
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Premium equipment and nutrition curated by fitness experts
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {["All Products", "Equipment", "Apparel", "Supplements"].map((category) => (
            <Button
              key={category}
              variant={category === "All Products" ? "default" : "outline"}
              className={
                category === "All Products"
                  ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                  : "border-border hover:border-primary hover:bg-primary/10"
              }
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {products.map((product, index) => (
            <Card
              key={index}
              className="group bg-card border-border hover:border-primary transition-all overflow-hidden hover:scale-105 duration-300"
            >
              <div className="relative h-64 overflow-hidden bg-secondary">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3">
                  <span className="px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-medium">
                    {product.category}
                  </span>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-[family-name:var(--font-orbitron)] text-lg font-bold text-foreground mb-2 line-clamp-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${
                            i < Math.floor(product.rating) ? "text-primary fill-primary" : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-foreground font-bold">{product.rating}</span>
                    <span className="text-sm text-muted-foreground">({product.reviews})</span>
                  </div>
                  <div className="font-[family-name:var(--font-orbitron)] text-2xl font-bold text-primary">
                    {product.price}
                  </div>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground group-hover:glow-red-sm">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Add to Cart
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
