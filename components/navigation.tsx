"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown, User, LogOut, Award, Settings, BookOpen, Star, Clock } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { useAuth } from "@/components/auth-provider"
import Image from "next/image"
import { useState } from "react"

const categories = [
  { href: "/courses?cat=development", label: "Development" },
  { href: "/courses?cat=design", label: "Design" },
  { href: "/courses?cat=management", label: "Management" },
  { href: "/courses?cat=data", label: "Data" },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const { user, signOut } = useAuth()

  const userMenuItems = [
    { name: "My Learnings", icon: BookOpen, href: "/me/learnings" },
    { name: "Wishlist", icon: Star, href: "/me/wishlist" },
    { name: "Purchase History", icon: Clock, href: "/me/purchase-history" },
    { name: "Certificates", icon: Award, href: "/me/certificates" },
    { name: "Settings", icon: Settings, href: "/me/settings" },
  ]

  return (
    <nav
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm" : "bg-background/80 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-gradient-to-br from-primary to-secondary" aria-hidden />
            <span className="font-serif text-lg font-semibold">LearnPro</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-1">
                  Categories <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                {categories.map((c) => (
                  <DropdownMenuItem asChild key={c.href}>
                    <Link href={c.href}>{c.label}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant={pathname === "/courses" ? "secondary" : "ghost"} asChild>
              <Link href="/courses">Courses</Link>
            </Button>
            <Button variant={pathname === "/expert-led-courses" ? "secondary" : "ghost"} asChild>
              <Link href="/expert-led-courses">Expert-led</Link>
            </Button>
            <Button variant={pathname === "/professional-community" ? "secondary" : "ghost"} asChild>
              <Link href="/professional-community">Community</Link>
            </Button>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Search Button */}

            {/* Theme toggle */}
            <ThemeToggle />

            {/* Notifications (show only when logged in) */}
            {user && <DropdownMenu></DropdownMenu>}

            {/* User Menu or Auth CTAs */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2">
                    <div className="relative h-8 w-8 rounded-full overflow-hidden bg-muted">
                      {user.avatarUrl ? (
                        <Image
                          src={user.avatarUrl || "/placeholder.svg"}
                          alt={user.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <User className="w-5 h-5 m-1 text-muted-foreground" />
                      )}
                    </div>
                    <span className="hidden sm:inline text-sm">{user.name}</span>
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-64" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.name}</p>
                      <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {userMenuItems.map((item) => {
                    const IconComponent = item.icon
                    return (
                      <DropdownMenuItem key={item.name} asChild>
                        <Link href={item.href} className="flex items-center gap-2 w-full">
                          <IconComponent className="w-4 h-4" />
                          {item.name}
                        </Link>
                      </DropdownMenuItem>
                    )
                  })}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="text-destructive focus:text-destructive"
                    onClick={async () => {
                      await signOut()
                    }}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Button asChild variant="ghost" size="sm">
                  <Link href="/auth?mode=login">Login</Link>
                </Button>
                <Button asChild size="sm" className="bg-primary text-primary-foreground">
                  <Link href="/auth?mode=signup">Sign up</Link>
                </Button>
              </div>
            )}

            {/* Mobile Menu */}
          </div>
        </div>
      </div>
    </nav>
  )
}
