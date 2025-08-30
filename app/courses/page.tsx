"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Star, Users, BookOpen } from "lucide-react"

// Sample courses data (same as dashboard but organized for browsing)
const allCourses = [
  {
    id: 1,
    title: "Advanced React Development",
    description: "Master modern React patterns, hooks, and state management for professional web applications.",
    instructor: "Sarah Johnson",
    rating: 4.8,
    students: 12543,
    duration: "8 hours",
    price: 89.99,
    originalPrice: 129.99,
    level: "Advanced",
    category: "development",
    image: "/react-development-coding.png",
    tags: ["React", "JavaScript", "Frontend"],
  },
  {
    id: 2,
    title: "Data Science for Business",
    description: "Learn to analyze data and create insights that drive business decisions using Python and SQL.",
    instructor: "Dr. Michael Chen",
    rating: 4.9,
    students: 8932,
    duration: "12 hours",
    price: 119.99,
    originalPrice: 179.99,
    level: "Intermediate",
    category: "data science",
    image: "/data-science-analytics-charts.png",
    tags: ["Python", "SQL", "Analytics"],
  },
  {
    id: 3,
    title: "Digital Marketing Strategy",
    description: "Build comprehensive marketing campaigns that convert leads into customers across all channels.",
    instructor: "Emma Rodriguez",
    rating: 4.7,
    students: 15678,
    duration: "6 hours",
    price: 69.99,
    originalPrice: 99.99,
    level: "Beginner",
    category: "marketing",
    image: "/digital-marketing-strategy-social-media.png",
    tags: ["Marketing", "Social Media", "Strategy"],
  },
  // Add more courses as needed
]

function CoursesContent() {
  const searchParams = useSearchParams()
  const category = searchParams.get("category")

  const filteredCourses = category ? allCourses.filter((course) => course.category === category) : allCourses

  const categoryTitle = category
    ? category.charAt(0).toUpperCase() + category.slice(1).replace(/([A-Z])/g, " $1")
    : "All Courses"

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{categoryTitle}</h1>
          <p className="text-lg text-muted-foreground">
            {filteredCourses.length} courses available
            {category && ` in ${categoryTitle.toLowerCase()}`}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => {
            const discount = Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)

            return (
              <Card
                key={course.id}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={course.image || "/placeholder.svg"}
                    alt={course.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-accent text-accent-foreground">{discount}% OFF</Badge>
                  </div>
                </div>

                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-bold text-balance leading-tight mb-2">{course.title}</CardTitle>
                  <CardDescription className="text-sm text-pretty">{course.description}</CardDescription>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                    <span className="font-medium">{course.instructor}</span>
                    <span>•</span>
                    <Badge variant="outline" className="text-xs">
                      {course.level}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="flex items-center gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-current text-accent" />
                      <span className="font-medium">{course.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>{course.students.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {course.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-primary">${course.price}</span>
                      <span className="text-sm text-muted-foreground line-through">${course.originalPrice}</span>
                    </div>
                    <Button className="font-medium">Enroll Now</Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No courses found</h3>
            <p className="text-muted-foreground">Try browsing a different category</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default function CoursesPage() {
  return (
    <Suspense fallback={<div>Loading courses...</div>}>
      <CoursesContent />
    </Suspense>
  )
}
