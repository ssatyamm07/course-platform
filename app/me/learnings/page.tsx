"use client"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function MyLearningsPage() {
  return (
    <DashboardShell>
      <h1 className="text-2xl font-serif font-bold mb-4">My Learnings</h1>
      <Card>
        <CardHeader>
          <CardTitle>Keep learning</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          You haven&apos;t started any courses yet. Browse the catalog to get started.
        </CardContent>
      </Card>
    </DashboardShell>
  )
}
