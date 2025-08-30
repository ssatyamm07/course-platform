"use client"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

type Props = {
  title: string
  description: string
  duration: string
  price: string
  imageSrc: string
}

export function CourseCard({ title, description, duration, price, imageSrc }: Props) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
      <Card className="overflow-hidden">
        <div className="relative h-40 w-full">
          <Image src={imageSrc || "/placeholder.svg"} alt={title} fill className="object-cover" />
        </div>
        <CardHeader>
          <CardTitle className="text-lg">{title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
          <div className="flex items-center justify-between text-sm">
            <span className="text-accent font-medium">{duration}</span>
            <span className="font-semibold text-foreground">{price}</span>
          </div>
          <Button className="w-full">View details</Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}
