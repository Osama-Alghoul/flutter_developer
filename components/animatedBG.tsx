"use client";

import React, { useEffect, useState } from "react";

export default function AnimatedBG() {
  const [particles, setParticles] = useState<
    { width: number; height: number; top: number; left: number; duration: number; delay: number }[]
  >([]);

  useEffect(() => {
    const generated = Array.from({ length: 20 }, () => ({
      width: Math.random() * 5 + 1,
      height: Math.random() * 5 + 1,
      top: Math.random() * 100,
      left: Math.random() * 100,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 10,
    }));
    setParticles(generated);
  }, []);

  return (
    <div className="absolute inset-0 z-0">
      {/* Grid lines */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

      {/* Circles */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/20 rounded-full filter blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-blue-600/10 rounded-full filter blur-3xl animate-pulse"
        style={{ animationDelay: "2s" }}
      ></div>

      {/* SVG circuit */}
      <div className="absolute inset-0">
        <svg className="w-full h-full opacity-5" viewBox="0 0 100 100" preserveAspectRatio="none">
          {[20, 40, 60, 80].map((x, i) => (
            <path
              key={i}
              d={`M${x},0 L${x},100`}
              stroke="currentColor"
              strokeWidth="0.2"
              className={`text-purple-400 animate-circuit-${i + 1}`}
            />
          ))}
          {[25, 50, 75].map((y, i) => (
            <path
              key={i}
              d={`M0,${y} L100,${y}`}
              stroke="currentColor"
              strokeWidth="0.2"
              className={`text-purple-400 animate-circuit-${i + 5}`}
            />
          ))}
        </svg>
      </div>

      {/* Particles */}
      <div className="particles absolute inset-0">
        {particles.map((p, i) => (
          <div
            key={i}
            className="particle absolute bg-purple-400/30 rounded-full"
            style={{
              width: `${p.width}px`,
              height: `${p.height}px`,
              top: `${p.top}%`,
              left: `${p.left}%`,
              animation: `float ${p.duration}s linear infinite`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
