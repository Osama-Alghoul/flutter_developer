"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import AnimatedBG from "./animatedBG";
import AnimatedLogos from "./animatedLogos";
import SoicalLinks from "./soical-links";

export default function Hero() {
  const phrases = [
    "Abdullah Abo-Sido",
    "Flutter Developer",
    "Cross Platform Mobile Expert",
    "Lover of Clean Code",
  ];

  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [pause, setPause] = useState(false);

  useEffect(() => {
    if (pause) return;

    const currentPhrase = phrases[phraseIndex];
    const typingSpeed = isDeleting ? 100 : 150;

    const timeout = setTimeout(() => {
      if (!isDeleting && charIndex < currentPhrase.length) {
        setText(currentPhrase.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      } else if (isDeleting && charIndex > 0) {
        setText(currentPhrase.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
      } else if (!isDeleting && charIndex === currentPhrase.length) {
        setPause(true);
        setTimeout(() => setIsDeleting(true), 1500); // pause before deleting
        setTimeout(() => setPause(false), 1500);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, phraseIndex, pause]);

  return (
    <section id="about" className="relative py-20 md:py-32 overflow-hidden">
      <AnimatedBG />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              Hello, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-purple-300 px-1">
                {text}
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
                className="border-gray-700 text-black hover:text-white hover:bg-gray-800"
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
