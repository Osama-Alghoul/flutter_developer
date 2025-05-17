import Image from "next/image";
import { useState, useEffect } from "react";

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
export default function AnimatedLogos() {
    const [mounted, setMounted] = useState(false)
    
      // Only show animations after component is mounted to prevent hydration issues
      useEffect(() => {
        setMounted(true)
      }, [])
    return (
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
    )
}