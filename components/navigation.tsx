"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Flame } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/gyms", label: "Gyms" },
    { href: "/coaches", label: "Coaches" },
    { href: "/track", label: "Track" },
    { href: "/shop", label: "Shop" },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b-2 border-primary">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Flame className="h-8 w-8 text-primary transition-all" />
            <span className="font-[family-name:var(--font-orbitron)] text-xl font-bold text-foreground">
              FORGEFIT<span className="text-primary">.ZONE</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-foreground hover:text-primary transition-colors font-medium ${
                  pathname === link.href ? "text-primary font-semibold" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/register">
              <Button
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all bg-transparent"
              >
                Register Now
              </Button>
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-border animate-in slide-in-from-top">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block text-foreground hover:text-primary transition-colors py-2 ${
                  pathname === link.href ? "text-primary font-semibold" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/register" onClick={() => setIsOpen(false)}>
              <Button
                variant="outline"
                className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-background bg-transparent"
              >
                Register Now
              </Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
