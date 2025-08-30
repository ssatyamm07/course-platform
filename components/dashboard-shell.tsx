"use client"
import type React from "react"
import { Sidebar } from "./sidebar"

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex">
      <Sidebar />
      <div className="flex-1">
        <div className="md:hidden border-b bg-muted/50">
          <div className="px-4 py-2 text-sm text-muted-foreground">Use the desktop sidebar for quick navigation</div>
        </div>
        <div className="container mx-auto px-4 py-6">{children}</div>
      </div>
    </div>
  )
}
