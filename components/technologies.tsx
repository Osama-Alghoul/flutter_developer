import Image from "next/image"
import { Badge } from "@/components/ui/badge"

// Technology data organized by categories
const technologies = [
  {
    category: "Programming Languages",
    items: [
      { name: "Dart", logo: "/placeholder.svg?height=80&width=80", experience: "4 years" },
      { name: "JavaScript", logo: "/placeholder.svg?height=80&width=80", experience: "2 years" },
      { name: "Java", logo: "/placeholder.svg?height=80&width=80", experience: "2 year" },
      { name: "PHP", logo: "/placeholder.svg?height=80&width=80", experience: "1 year" },
    ],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      { name: "Flutter", logo: "/placeholder.svg?height=80&width=80", experience: "5 years" },
      { name: "Firebase", logo: "/placeholder.svg?height=80&width=80", experience: "4 years" },
      { name: "RESTful APIs", logo: "/placeholder.svg?height=80&width=80", experience: "5 years" },
    ],
  },
  {
    category: "State Management",
    items: [
      { name: "BLoC", logo: "/placeholder.svg?height=80&width=80", experience: "4 years" },
      { name: "Cubit", logo: "/placeholder.svg?height=80&width=80", experience: "3 years" },
      { name: "GetX", logo: "/placeholder.svg?height=80&width=80", experience: "2 years" },
      { name: "Provider", logo: "/placeholder.svg?height=80&width=80", experience: "3 years" },
      { name: "Redux", logo: "/placeholder.svg?height=80&width=80", experience: "2 years" },
    ],
  },
  {
    category: "Tools & Platforms",
    items: [
      { name: "Git", logo: "/placeholder.svg?height=80&width=80", experience: "5 years" },
      { name: "Android Studio", logo: "/placeholder.svg?height=80&width=80", experience: "5 years" },
      { name: "VS Code", logo: "/placeholder.svg?height=80&width=80", experience: "5 years" },
      { name: "Xcode", logo: "/placeholder.svg?height=80&width=80", experience: "3 years" },
      { name: "Figma", logo: "/placeholder.svg?height=80&width=80", experience: "3 years" },
      { name: "Postman", logo: "/placeholder.svg?height=80&width=80", experience: "4 years" },
    ],
  },
  {
    category: "Databases & Storage",
    items: [
      { name: "SQLite", logo: "/placeholder.svg?height=80&width=80", experience: "4 years" },
      { name: "Hive", logo: "/placeholder.svg?height=80&width=80", experience: "3 years" },
      { name: "SharedPreferences", logo: "/placeholder.svg?height=80&width=80", experience: "5 years" },
      { name: "Firestore", logo: "/placeholder.svg?height=80&width=80", experience: "4 years" },
    ],
  },
]

export default function Technologies() {
  return (
    <section id="technologies" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Technologies</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            The programming languages, frameworks, and tools I specialize in for mobile development.
          </p>
        </div>

        <div className="space-y-16">
          {technologies.map((techCategory, categoryIndex) => (
            <div key={categoryIndex}>
              <div className="relative mb-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-700"></div>
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-gray-900 px-4 text-lg font-medium text-purple-400">{techCategory.category}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                {techCategory.items.map((tech, techIndex) => (
                  <div
                    key={techIndex}
                    className="bg-gray-800 border border-gray-700 hover:border-purple-500 rounded-lg p-4 transition-all duration-300 group"
                  >
                    <div className="flex flex-col items-center">
                      <div className="relative h-16 w-16 mb-4">
                        <Image
                          src={tech.logo || "/placeholder.svg"}
                          alt={tech.name}
                          fill
                          className="object-contain group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <h3 className="text-white font-medium text-center mb-2">{tech.name}</h3>
                      <Badge className="bg-purple-900/50 hover:bg-purple-900 text-white text-xs">
                        {tech.experience}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
