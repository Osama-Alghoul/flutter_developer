"use client";

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import SoicalLinks from "./soical-links"
import AnimatedBG from "./animatedBG"
import AnimatedLogos from "./animatedLogos"

export default function Hero() {

  return (
    <section id="about" className="relative py-20 md:py-32 overflow-hidden">
      <AnimatedBG />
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
              <Button variant="outline" className="border-gray-700 text-black hover:text-white hover:bg-gray-800">
                Download Resume
              </Button>
            </div>
            <SoicalLinks />
          </div>
          <AnimatedLogos />
        </div>
      </div>
    </section>
  )
}
