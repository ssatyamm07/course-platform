import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Users, Award, TrendingUp } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <Image src="/images/hero-bg.png" alt="" fill className="object-cover opacity-20" priority aria-hidden />
        <div className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="container mx-auto px-4 py-20">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance font-serif">
                Advance Your Career with
                <span className="text-primary"> Professional Courses</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
                Join thousands of working professionals who are enhancing their skills and accelerating their careers
                through our expert-led courses.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="text-lg px-8">
                  <Link href="/auth">Get Started Today</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                  <Link href="/courses">Browse Courses</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Our Platform?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Designed specifically for working professionals who want to learn efficiently and effectively.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link href="/expert-led-courses" className="block">
              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>Expert-Led Courses</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Learn from industry experts with real-world experience and proven track records.
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link href="/professional-community" className="block">
              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Users className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle>Professional Community</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Connect with like-minded professionals and expand your network while learning.
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link href="/me/certificates" className="block">
              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>Certificates</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Earn recognized certificates to showcase your new skills to employers and clients.
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link href="/dashboard" className="block">
              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle>Career Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Advance your career with skills that are in high demand in today&apos;s job market.
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Career?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join over 50,000 professionals who have already advanced their careers with our courses.
          </p>
          <Button asChild size="lg" variant="secondary" className="text-lg px-8">
            <Link href="/auth">Start Learning Now</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
