"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const items = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/me/learnings", label: "My Learnings" },
  { href: "/me/wishlist", label: "Wishlist" },
  { href: "/me/purchase-history", label: "Purchase History" },
  { href: "/me/certificates", label: "Certificates" },
  { href: "/me/settings", label: "Settings" },
]

export function Sidebar() {
  const pathname = usePathname()
  return (
    <aside className="hidden md:block w-64 shrink-0 border-r bg-sidebar">
      <nav className="p-4 space-y-1">
        {items.map((it) => {
          const active = pathname === it.href
          return (
            <Link
              key={it.href}
              href={it.href}
              className={cn(
                "block rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              )}
            >
              {it.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
