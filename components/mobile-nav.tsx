"use client"

import { Home, MapPin, Target, ShoppingBag, User } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: MapPin, label: "Gyms", href: "/gyms" },
  { icon: Target, label: "Track", href: "/track" },
  { icon: ShoppingBag, label: "Shop", href: "/shop" },
  { icon: User, label: "Profile", href: "/profile" },
]

export function MobileNav() {
  const pathname = usePathname()

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border backdrop-blur-lg">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col items-center justify-center gap-1 flex-1 h-full group relative"
            >
              <Icon
                className={`h-6 w-6 transition-all ${
                  isActive ? "text-primary scale-110" : "text-foreground group-hover:text-primary"
                }`}
              />
              <span
                className={`text-xs transition-colors ${isActive ? "text-primary font-medium" : "text-foreground"}`}
              >
                {item.label}
              </span>
              {isActive && <div className="absolute bottom-0 w-12 h-1 bg-primary rounded-t-full glow-red-sm" />}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
