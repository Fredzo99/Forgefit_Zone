import { Flame, Instagram, Twitter, Facebook, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Flame className="h-8 w-8 text-primary" />
              <span className="font-[family-name:var(--font-orbitron)] text-xl font-bold text-foreground">
                FORGEFIT<span className="text-primary">.ZONE</span>
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              The all-in-one fitness ecosystem for achieving your goals.
            </p>
            <div className="flex gap-3">
              <Button
                size="icon"
                variant="outline"
                className="border-border hover:border-primary hover:bg-primary/10 bg-transparent"
              >
                <Instagram className="h-5 w-5" />
              </Button>
              <Button
                size="icon"
                variant="outline"
                className="border-border hover:border-primary hover:bg-primary/10 bg-transparent"
              >
                <Twitter className="h-5 w-5" />
              </Button>
              <Button
                size="icon"
                variant="outline"
                className="border-border hover:border-primary hover:bg-primary/10 bg-transparent"
              >
                <Facebook className="h-5 w-5" />
              </Button>
              <Button
                size="icon"
                variant="outline"
                className="border-border hover:border-primary hover:bg-primary/10 bg-transparent"
              >
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-[family-name:var(--font-orbitron)] font-bold text-foreground mb-4">Platform</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Find Gyms
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Browse Coaches
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Track Goals
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Shop Gear
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-[family-name:var(--font-orbitron)] font-bold text-foreground mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Press
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-[family-name:var(--font-orbitron)] font-bold text-foreground mb-4">Stay Updated</h3>
            <p className="text-muted-foreground mb-4 text-sm">Get fitness tips and exclusive offers</p>
            <div className="flex gap-2">
              <Input placeholder="Your email" className="bg-background border-border focus:border-primary" />
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Join</Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">© 2025 ForgeFit.Zone. All rights reserved.</p>
          <div className="flex gap-6 text-sm">
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
