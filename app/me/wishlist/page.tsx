"use client"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function WishlistPage() {
  return (
    <DashboardShell>
      <h1 className="text-2xl font-serif font-bold mb-4">Wishlist</h1>
      <Card>
        <CardHeader>
          <CardTitle>No items yet</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">Save courses to revisit later.</CardContent>
      </Card>
    </DashboardShell>
  )
}
