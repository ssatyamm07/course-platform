"use client"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function CertificatesPage() {
  return (
    <DashboardShell>
      <h1 className="text-2xl font-serif font-bold mb-4">Certificates</h1>
      <Card>
        <CardHeader>
          <CardTitle>Complete courses to earn certificates</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Your certificates will appear here after course completion.
        </CardContent>
      </Card>
    </DashboardShell>
  )
}
