"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function CommunityPage() {
  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-serif font-bold mb-6">Professional Community</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Join Topic Channels</CardTitle>
          </CardHeader>
          <CardContent>
            Connect with peers by discipline and seniority. Share resources, ask questions, and grow together.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Weekly AMAs</CardTitle>
          </CardHeader>
          <CardContent>
            Live sessions with industry leaders covering career growth, system design, and more.
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
