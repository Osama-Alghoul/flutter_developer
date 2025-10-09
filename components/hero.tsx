'use client'

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import AnimatedBG from "./animatedBG";
import AnimatedLogos from "./animatedLogos";
import SoicalLinks from "./soical-links";

export default function Hero() {

  return (
    <section id="about" className="relative py-20 md:py-32 overflow-hidden">
      <AnimatedBG />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              Hello, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-purple-300 px-1">
                Abdullah Abo-Sido
              </span>
            </h1>
            <p className="text-lg text-gray-300 max-w-md">
              Crafting beautiful, intuitive mobile experiences that users love. Specialized in Flutter and Dart
              development.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#portfolio"
                className="inline-flex items-center bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md"
              >
                Portfolio <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <Button
                variant="outline"
                className="border-gray-700 text-black hover:text-white hover:bg-gray-800 bg-white"
              >
                Download Resume
              </Button>
            </div>
            <SoicalLinks />
          </div>
          <AnimatedLogos />
        </div>
      </div>
    </section>
  );
}
