"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

// Sample portfolio data
const portfolioProjects = [
  {
    id: 1,
    title: "Zajil App",
    description:
      "A mobile solution designed to manage logistics operations, including drivers, trips, routes, expenses, and delivery workflows.",
    coverImage: "/zajil-mouckup.png?height=1080&width=1080",
    category: "Logistics",
    slides: [
      "/zajil/Splash Screen.jpg?height=800&width=400",
      "/zajil/Home.png?height=800&width=400",
      "/zajil/Top 10 Drivers.png?height=800&width=400",
      "/zajil/Daily report.jpg?height=800&width=400",
      "/zajil/My Reports.jpg?height=800&width=400",
      "/zajil/s.jpg?height=800&width=400",
      "/zajil/Order history.png?height=800&width=400",
      "/zajil/Notifications.jpg?height=800&width=400",
      "/zajil/Profile.jpg?height=800&width=400&background=white",
      "/zajil/Report a problem.png?height=800&width=400",
      "/zajil/Company discounts.png?height=800&width=400",
      "/zajil/language.png?height=800&width=400&background=white",
    ],
  },
  {
    id: 2,
    title: "DentaManager App",
    description:
      "A full-featured dental clinic management system covering patients, appointments, finance, and lab tasks tailored for medical professionals",
    coverImage: "/images/denta-manage/denta-manage-mockup.png?height=600&width=400",
    category: "Dental",
    slides: [
      "/images/denta-manage/d6.jpg?height=800&width=400",
      "/images/denta-manage/d3.jpg?height=800&width=400",
      "/images/denta-manage/d7.jpg?height=800&width=400",
      "/images/denta-manage/d8.jpg?height=800&width=400",
      "/images/denta-manage/d2.jpg?height=800&width=400",
      "/images/denta-manage/d5.jpg?height=800&width=400",
      "/images/denta-manage/d1.jpg?height=800&width=400",
      "/images/denta-manage/d4.jpg?height=800&width=400",
      "/images/denta-manage/d9.jpg?height=800&width=400",

    ],
  },
  {
    id: 3,
    title: "Social Media Platform",
    description: "A next-generation social platform focused on privacy and meaningful connections.",
    coverImage: "/placeholder.svg?height=600&width=400",
    category: "Social",
    slides: [
      "/placeholder.svg?height=800&width=400",
      "/placeholder.svg?height=800&width=400",
      "/placeholder.svg?height=800&width=400",
      "/placeholder.svg?height=800&width=400",
    ],
  },
  {
    id: 4,
    title: "Travel Companion App",
    description: "An all-in-one travel application with itinerary planning, booking, and local recommendations.",
    coverImage: "/images/travel.png?height=600&width=400",
    category: "Travel",
    slides: [
      "/placeholder.svg?height=800&width=400",
      "/placeholder.svg?height=800&width=400",
      "/placeholder.svg?height=800&width=400",
      "/placeholder.svg?height=800&width=400",
    ],
  },
  {
    id: 5,
    title: "Finance Management Tool",
    description: "A personal finance application with budgeting tools, expense tracking, and investment insights.",
    coverImage: "/images/finnce.png?height=600&width=400",
    category: "Finance",
    slides: [
      "/placeholder.svg?height=800&width=400",
      "/placeholder.svg?height=800&width=400",
      "/placeholder.svg?height=800&width=400",
      "/placeholder.svg?height=800&width=400",
    ],
  },
  {
    id: 6,
    title: "Food Delivery Service",
    description: "A streamlined food ordering and delivery application with real-time tracking and ratings.",
    coverImage: "/images/food.jpg?height=600&width=400",
    category: "Food & Beverage",
    slides: [
      "/placeholder.svg?height=800&width=400",
      "/placeholder.svg?height=800&width=400",
      "/placeholder.svg?height=800&width=400",
      "/placeholder.svg?height=800&width=400",
    ],
  },
]

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [currentSlide, setCurrentSlide] = useState(0)

  const openSlideshow = (project) => {
    setSelectedProject(project)
    setCurrentSlide(0)
  }

  const closeSlideshow = () => {
    setSelectedProject(null)
  }

  const nextSlide = () => {
    if (selectedProject) {
      setCurrentSlide((prev) => (prev === selectedProject.slides.length - 1 ? 0 : prev + 1))
    }
  }

  const prevSlide = () => {
    if (selectedProject) {
      setCurrentSlide((prev) => (prev === 0 ? selectedProject.slides.length - 1 : prev - 1))
    }
  }

  return (
    <section id="portfolio" className="py-20 container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Portfolio</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          A showcase of my mobile development projects. Click on any project to see detailed UI screens.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {portfolioProjects.map((project) => (
          <Card
            key={project.id}
            className="overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 border-gray-800 bg-gray-800 hover:border-purple-500"
            onClick={() => openSlideshow(project)}
          >
            <div className="relative h-64 w-full">
              <Image src={project.coverImage || "/placeholder.svg"} alt={project.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <p className="text-sm text-gray-300 mt-1">{project.category}</p>
                </div>
              </div>
            </div>
            <CardContent className="p-6 bg-gray-800">
              <p className="text-gray-300 line-clamp-2">{project.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Slideshow Modal */}
      <Dialog open={selectedProject !== null} onOpenChange={closeSlideshow}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black border-gray-800">
          <div className="relative">
            <DialogHeader className="absolute top-0 left-0 right-0 z-10 p-4 bg-gradient-to-b from-black/70 to-transparent">
              <div className="flex justify-between items-center">
                <DialogTitle className="text-white">{selectedProject?.title}</DialogTitle>
                <Button variant="ghost" size="icon" onClick={closeSlideshow} className="text-white hover:bg-white/20">
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </DialogHeader>

            {selectedProject && (
              <div className="relative h-[80vh] w-full">
                <Image
                  src={selectedProject.slides[currentSlide] || "/placeholder.svg"}
                  alt={`${selectedProject.title} - Screen ${currentSlide + 1}`}
                  fill
                  className="object-contain"
                />

                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full h-10 w-10"
                  onClick={prevSlide}
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full h-10 w-10"
                  onClick={nextSlide}
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>

                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                  {selectedProject.slides.map((_, index) => (
                    <button
                      key={index}
                      className={`h-2 w-2 rounded-full ${index === currentSlide ? "bg-purple-500" : "bg-white/30"}`}
                      onClick={() => setCurrentSlide(index)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
