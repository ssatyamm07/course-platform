"use client"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function PurchaseHistoryPage() {
  return (
    <DashboardShell>
      <h1 className="text-2xl font-serif font-bold mb-4">Purchase History</h1>
      <Card>
        <CardHeader>
          <CardTitle>No purchases yet</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          When you enroll, your receipts will appear here.
        </CardContent>
      </Card>
    </DashboardShell>
  )
}
