"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Github, Linkedin, Twitter, Mail, Phone } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"

// Tech logo data with proper URLs and 3D effects
const techLogos = [
  {
    name: "Flutter",
    image: "/images/tech/flutter.png",
    size: { width: 148, height: 148 },
    position: { top: "50%", left: "50%" },
    transform: "translate(-50%, -50%)",
    animation: "animate-float-slow",
    delay: "0s",
    rotation: "0deg",
  },
  {
    name: "Dart",
    image: "/images/tech/dart.png",
    size: { width: 84, height: 84 },
    position: { top: "20%", left: "25%" },
    transform: "translate(-50%, -50%)",
    animation: "animate-float-medium",
    delay: "0.5s",
    rotation: "15deg",
  },
  {
    name: "Firebase",
    image: "/images/tech/firebase.png",
    size: { width: 90, height: 90 },
    position: { top: "75%", left: "75%" },
    transform: "translate(-50%, -50%)",
    animation: "animate-float-medium",
    delay: "1s",
    rotation: "-10deg",
  },
  {
    name: "VSCode",
    image: "/images/tech/visual-studio.png",
    size: { width: 76, height: 76 },
    position: { top: "70%", left: "25%" },
    transform: "translate(-50%, -50%)",
    animation: "animate-float-fast",
    delay: "1.5s",
    rotation: "5deg",
  },
  {
    name: "GitHub",
    image: "/images/tech/github.png",
    size: { width: 70, height: 70 },
    position: { top: "50%", left: "15%" },
    transform: "translate(-50%, -50%)",
    animation: "animate-float-medium",
    delay: "2s",
    rotation: "-5deg",
  },
  {
    name: "Android",
    image: "/images/tech/android.png",
    size: { width: 80, height: 80 },
    position: { top: "50%", left: "85%" },
    transform: "translate(-50%, -50%)",
    animation: "animate-float-slow",
    delay: "2.5s",
    rotation: "8deg",
  },
  {
    name: "git",
    image: "/images/tech/git.png",
    size: { width: 70, height: 70 },
    position: { top: "25%", left: "50%" },
    transform: "translate(-50%, -50%)",
    animation: "animate-float-fast",
    delay: "3s",
    rotation: "-8deg",
  },
  {
    name: "google",
    image: "/images/tech/google.png",
    size: { width: 75, height: 75 },
    position: { top: "30%", left: "80%" },
    transform: "translate(-50%, -50%)",
    animation: "animate-float-medium",
    delay: "3.5s",
    rotation: "12deg",
  },
]

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  // Only show animations after component is mounted to prevent hydration issues
  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section id="about" className="relative py-20 md:py-32 overflow-hidden">
      {/* Animated electronic background */}
      <div className="absolute inset-0 z-0">
        {/* Grid lines */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

        {/* Animated circles */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/20 rounded-full filter blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-blue-600/10 rounded-full filter blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>

        {/* Electronic circuit lines */}
        <div className="absolute inset-0">
          <svg className="w-full h-full opacity-5" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path
              d="M0,50 L100,50"
              stroke="currentColor"
              strokeWidth="0.2"
              className="text-purple-400 animate-circuit-1"
            ></path>
            <path
              d="M20,0 L20,100"
              stroke="currentColor"
              strokeWidth="0.2"
              className="text-purple-400 animate-circuit-2"
            ></path>
            <path
              d="M40,0 L40,100"
              stroke="currentColor"
              strokeWidth="0.2"
              className="text-purple-400 animate-circuit-3"
            ></path>
            <path
              d="M60,0 L60,100"
              stroke="currentColor"
              strokeWidth="0.2"
              className="text-purple-400 animate-circuit-4"
            ></path>
            <path
              d="M80,0 L80,100"
              stroke="currentColor"
              strokeWidth="0.2"
              className="text-purple-400 animate-circuit-5"
            ></path>
            <path
              d="M0,25 L100,25"
              stroke="currentColor"
              strokeWidth="0.2"
              className="text-purple-400 animate-circuit-6"
            ></path>
            <path
              d="M0,75 L100,75"
              stroke="currentColor"
              strokeWidth="0.2"
              className="text-purple-400 animate-circuit-7"
            ></path>
          </svg>
        </div>

        {/* Particles */}
        <div className="particles absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="particle absolute bg-purple-400/30 rounded-full"
              style={{
                width: `${Math.random() * 5 + 1}px`,
                height: `${Math.random() * 5 + 1}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `float ${Math.random() * 10 + 10}s linear infinite`,
                animationDelay: `${Math.random() * 10}s`,
              }}
            ></div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              Hello, I&apos;m <br /> <span className="text-purple-400">Abdullah Abo-Sido</span>
            </h1>
            <p className="text-lg text-gray-300 max-w-md">
              Crafting beautiful, intuitive mobile experiences that users love. Specialized in Flutter and Dart
              development.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                Portfolio <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800">
                Download Resume
              </Button>
            </div>
            <div className="flex gap-4 pt-4">
              <Link href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <Github className="h-6 w-6" />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <Linkedin className="h-6 w-6" />
                <span className="sr-only">LinkedIn</span>
              </Link>
              <Link href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <Twitter className="h-6 w-6" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="mailto:example@gmail.com" className="text-gray-400 hover:text-purple-400 transition-colors">
                <Mail className="h-6 w-6" />
                <span className="sr-only">Email</span>
              </Link>
              <Link href="https://wa.me/1234567890" className="text-gray-400 hover:text-purple-400 transition-colors">
                <Phone className="h-6 w-6" />
                <span className="sr-only">WhatsApp</span>
              </Link>
            </div>
          </div>
          <div className="relative h-80 md:h-96 flex items-center justify-center">
            {/* 3D Tech Logos */}
            <div className="absolute inset-0">
              {mounted &&
                techLogos.map((logo, index) => (
                  <div
                    key={index}
                    className="absolute transform-gpu transition-all duration-500 hover:scale-110"
                    style={{
                      top: logo.position.top,
                      left: logo.position.left,
                      transform: `${logo.transform} rotate(${logo.rotation})`,
                      animationDelay: logo.delay,
                      zIndex: 10 + index,
                    }}
                  >
                    <div
                      className={`relative ${logo.animation} will-change-transform`}
                      style={{
                        width: logo.size.width,
                        height: logo.size.height,
                        filter: "drop-shadow(0 10px 15px rgba(0, 0, 0, 0.4))",
                        transformStyle: "preserve-3d",
                        perspective: "1000px",
                      }}
                    >
                      <div className="tech-logo-3d">
                        <Image
                          src={logo.image || "/placeholder.svg"}
                          alt={logo.name}
                          width={logo.size.width}
                          height={logo.size.height}
                          className="object-contain tech-logo-image"
                        />
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
