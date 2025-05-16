"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { CalendarIcon, MapPinIcon, ChevronDown, ChevronUp } from "lucide-react"
import { motion } from "framer-motion"

// Experience data
const experiences = [
  {
    id: 1,
    company: "TAQAT",
    title: "Flutter Developer",
    location: "Palestine",
    period: "March 2025 – Present",
    type: "Full-time",
    projects: [
      {
        name: "Zajil App",
        description:
          "Developed a mobile solution for managing drivers, trips, routes, expenses, and delivery workflows.",
        technologies: ["Flutter", "Dart", "Firebase", "Google Maps API"],
      },
      {
        name: "DentaManager App",
        description:
          "Built a comprehensive dental clinic management system handling patients, appointments, finances, and lab operations.",
        details: [
          "Multi-screen navigation and state management",
          "Backend API integration",
          "Optimized user experience for medical professionals",
        ],
        technologies: ["Flutter", "Dart", "RESTful APIs", "BLoC"],
      },
      {
        name: "Market Management App",
        description:
          "Designed and developed an app to manage market inventory, including tracking income, outcome, and transactions.",
        details: [
          "Integrated local storage solutions for offline-first functionality",
          "Built responsive UI tailored for small business vendors with real-time performance tracking",
        ],
        technologies: ["Flutter", "Dart", "SQLite", "Provider"],
      },
    ],
  },
  {
    id: 2,
    company: "Freelance",
    title: "Mobile Developer",
    location: "Remote",
    period: "2023 – Present",
    type: "Self-employed",
    description: [
      "Delivered multiple custom Flutter applications for clients on freelance platforms such as Upwork and Freelancer.",
      "Projects varied in scope including e-commerce, educational platforms, business management systems, and more.",
      "Involved in the full development lifecycle from requirement gathering to deployment and maintenance.",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "RESTful APIs", "SQLite"],
  },
  {
    id: 3,
    company: "Hexa Company for IT Solutions",
    title: "Intern Mobile Developer",
    location: "Palestine",
    period: "June 2022 – September 2022",
    type: "Internship",
    projects: [
      {
        name: "Sallah App",
        description: "Developed an e-commerce mobile app for fruit & food products using Flutter and Laravel API.",
        technologies: ["Flutter", "Dart", "Laravel API"],
      },
      {
        name: "Fitness App",
        description:
          "Designed and built a Fitness App with a focus on high-quality UI/UX for health tracking and workout plans.",
        technologies: ["Flutter", "Dart", "Firebase"],
      },
    ],
    description: ["Collaborated with a backend team to integrate and test RESTful APIs efficiently."],
  },
]

export default function Experience() {
  const [expandedItems, setExpandedItems] = useState({})

  const toggleExpand = (id) => {
    setExpandedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  return (
    <section id="experience" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Professional Experience</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            My journey as a mobile developer, from internships to professional roles.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline center line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-purple-800/50"></div>

          {experiences.map((exp, index) => (
            <div key={exp.id} className="mb-12 relative">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col"
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-8 w-4 h-4 bg-purple-600 rounded-full transform translate-x-[-50%] z-10 mt-6"></div>

                {/* Content card */}
                <div className="ml-16 md:ml-20">
                  <Card className="bg-gray-800 border-gray-700 hover:border-purple-500 transition-all duration-300 overflow-hidden">
                    <div className="p-6">
                      {/* Header */}
                      <div className="flex flex-col mb-4">
                        <div className="flex justify-between items-start">
                          <h3 className="text-xl font-bold text-white">{exp.company}</h3>
                          <Badge className="bg-purple-900/70 text-white">{exp.type}</Badge>
                        </div>
                        <h4 className="text-lg text-purple-400 font-medium">{exp.title}</h4>
                        <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-400">
                          <div className="flex items-center">
                            <MapPinIcon className="h-4 w-4 mr-1" />
                            <span>{exp.location}</span>
                          </div>
                          <div className="flex items-center">
                            <CalendarIcon className="h-4 w-4 mr-1" />
                            <span>{exp.period}</span>
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      {exp.description && (
                        <div className="mt-4 space-y-2">
                          {exp.description.map((desc, i) => (
                            <p key={i} className="text-gray-300">
                              {desc}
                            </p>
                          ))}
                        </div>
                      )}

                      {/* Projects */}
                      {exp.projects && (
                        <div className="mt-4">
                          <div
                            className="flex items-center justify-between cursor-pointer text-purple-400 hover:text-purple-300 transition-colors"
                            onClick={() => toggleExpand(exp.id)}
                          >
                            <h5 className="font-semibold">Projects</h5>
                            {expandedItems[exp.id] ? (
                              <ChevronUp className="h-5 w-5" />
                            ) : (
                              <ChevronDown className="h-5 w-5" />
                            )}
                          </div>

                          {expandedItems[exp.id] && (
                            <div className="mt-3 space-y-4 pl-2 border-l-2 border-purple-800/30">
                              {exp.projects.map((project, i) => (
                                <div key={i} className="pt-2">
                                  <h6 className="text-white font-medium">{project.name}</h6>
                                  <p className="text-gray-300 mt-1">{project.description}</p>

                                  {project.details && (
                                    <ul className="list-disc list-inside text-gray-400 mt-2 ml-2 space-y-1">
                                      {project.details.map((detail, j) => (
                                        <li key={j}>{detail}</li>
                                      ))}
                                    </ul>
                                  )}

                                  <div className="flex flex-wrap gap-1 mt-2">
                                    {project.technologies.map((tech, j) => (
                                      <Badge
                                        key={j}
                                        variant="outline"
                                        className="bg-gray-700/50 text-gray-300 border-gray-600 text-xs"
                                      >
                                        {tech}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Technologies */}
                      {exp.technologies && (
                        <div className="mt-4">
                          <h5 className="text-sm font-medium text-gray-400 mb-2">Technologies</h5>
                          <div className="flex flex-wrap gap-1">
                            {exp.technologies.map((tech, i) => (
                              <Badge
                                key={i}
                                variant="outline"
                                className="bg-gray-700/50 text-gray-300 border-gray-600 text-xs"
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </Card>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
