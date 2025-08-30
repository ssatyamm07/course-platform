"use client"
import { CourseCard } from "@/components/course-card"

const expert = [
  {
    title: "Leadership Essentials",
    description: "Lead teams with clarity, empathy, and strategic thinking.",
    duration: "6h 10m",
    price: "$27.99",
    imageSrc: "/images/course-9.png",
  },
  {
    title: "System Design Masterclass",
    description: "Design scalable systems with real-world case studies.",
    duration: "10h 40m",
    price: "$44.99",
    imageSrc: "/images/course-10.png",
  },
]

export default function ExpertLedPage() {
  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-serif font-bold mb-6">Expert-led Courses</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {expert.map((c) => (
          <CourseCard key={c.title} {...c} />
        ))}
      </div>
    </div>
  )
}
