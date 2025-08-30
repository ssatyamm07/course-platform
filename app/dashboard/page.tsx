"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/components/auth-provider"
import {
  Clock,
  Star,
  Users,
  Search,
  Filter,
  BookOpen,
  TrendingUp,
  Code,
  Briefcase,
  Palette,
  BarChart3,
} from "lucide-react"

// Sample course data
const courses = [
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
    category: "Development",
    image: "/react-development-coding.png",
    icon: Code,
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
    category: "Data Science",
    image: "/data-science-analytics-charts.png",
    icon: BarChart3,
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
    category: "Marketing",
    image: "/digital-marketing-strategy-social-media.png",
    icon: TrendingUp,
    tags: ["Marketing", "Social Media", "Strategy"],
  },
  {
    id: 4,
    title: "Project Management Mastery",
    description: "Learn agile methodologies and leadership skills to successfully manage complex projects.",
    instructor: "James Wilson",
    rating: 4.6,
    students: 9876,
    duration: "10 hours",
    price: 99.99,
    originalPrice: 149.99,
    level: "Intermediate",
    category: "Business",
    image: "/project-team-collaboration.png",
    icon: Briefcase,
    tags: ["Agile", "Leadership", "Management"],
  },
  {
    id: 5,
    title: "UX/UI Design Fundamentals",
    description: "Create user-centered designs that solve real problems and deliver exceptional experiences.",
    instructor: "Lisa Park",
    rating: 4.8,
    students: 11234,
    duration: "9 hours",
    price: 79.99,
    originalPrice: 119.99,
    level: "Beginner",
    category: "Design",
    image: "/ux-ui-design-wireframes-prototypes.png",
    icon: Palette,
    tags: ["Design", "UX", "Figma"],
  },
  {
    id: 6,
    title: "Machine Learning Essentials",
    description: "Build and deploy machine learning models using Python, scikit-learn, and TensorFlow.",
    instructor: "Dr. Alex Kumar",
    rating: 4.9,
    students: 7654,
    duration: "15 hours",
    price: 149.99,
    originalPrice: 199.99,
    level: "Advanced",
    category: "Data Science",
    image: "/machine-learning-ai-neural-networks.png",
    icon: BarChart3,
    tags: ["Python", "ML", "AI"],
  },
]

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedLevel, setSelectedLevel] = useState("all")
  const { user } = useAuth()

  const categories = ["all", "Development", "Data Science", "Marketing", "Business", "Design"]
  const levels = ["all", "Beginner", "Intermediate", "Advanced"]

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || course.category === selectedCategory
    const matchesLevel = selectedLevel === "all" || course.level === selectedLevel

    return matchesSearch && matchesCategory && matchesLevel
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 via-background to-accent/10 border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              {/* Personalize greeting */}
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Welcome back, {user?.name ? user.name : "Professional"}!
              </h1>
              <p className="text-lg text-muted-foreground">
                Continue your learning journey with our expert-led courses
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm px-3 py-1">
                <BookOpen className="w-4 h-4 mr-1" />3 Courses in Progress
              </Badge>
              <Badge variant="outline" className="text-sm px-3 py-1">
                <Star className="w-4 h-4 mr-1 fill-current text-accent" />
                4.8 Avg Rating
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-48 h-12">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category === "all" ? "All Categories" : category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedLevel} onValueChange={setSelectedLevel}>
            <SelectTrigger className="w-full md:w-48 h-12">
              <SelectValue placeholder="Level" />
            </SelectTrigger>
            <SelectContent>
              {levels.map((level) => (
                <SelectItem key={level} value={level}>
                  {level === "all" ? "All Levels" : level}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Course Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => {
            const IconComponent = course.icon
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
                  <div className="absolute top-4 right-4">
                    <div className="w-10 h-10 bg-primary/90 rounded-full flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-primary-foreground" />
                    </div>
                  </div>
                </div>

                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <CardTitle className="text-lg font-bold text-balance leading-tight mb-2">
                        {course.title}
                      </CardTitle>
                      <CardDescription className="text-sm text-pretty">{course.description}</CardDescription>
                    </div>
                  </div>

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
            <p className="text-muted-foreground">Try adjusting your search criteria or browse all courses</p>
          </div>
        )}
      </div>
    </div>
  )
}
