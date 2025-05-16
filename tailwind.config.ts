import type { Config } from "tailwindcss"

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        purple: {
          50: "#f5f3ff",
          100: "#ede9fe",
          200: "#ddd6fe",
          300: "#c4b5fd",
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
          700: "#6d28d9",
          800: "#5b21b6",
          900: "#4c1d95",
          950: "#2e1065",
        },
        gray: {
          50: "#f9fafb",
          100: "#f3f4f6",
          200: "#e5e7eb",
          300: "#d1d5db",
          400: "#9ca3af",
          500: "#6b7280",
          600: "#4b5563",
          700: "#374151",
          800: "#1f2937",
          900: "#111827",
          950: "#030712",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "circuit-glow": {
          "0%, 100%": { opacity: "0.1" },
          "50%": { opacity: "0.5" },
        },
        float: {
          "0%": { transform: "translateY(0) translateX(0)" },
          "25%": { transform: "translateY(-10px) translateX(10px)" },
          "50%": { transform: "translateY(0) translateX(20px)" },
          "75%": { transform: "translateY(10px) translateX(10px)" },
          "100%": { transform: "translateY(0) translateX(0)" },
        },
        "float-slow": {
          "0%": { transform: "translateY(0) translateX(0) rotate(0deg)" },
          "25%": { transform: "translateY(-15px) translateX(10px) rotate(5deg)" },
          "50%": { transform: "translateY(0) translateX(20px) rotate(0deg)" },
          "75%": { transform: "translateY(15px) translateX(10px) rotate(-5deg)" },
          "100%": { transform: "translateY(0) translateX(0) rotate(0deg)" },
        },
        "float-medium": {
          "0%": { transform: "translateY(0) translateX(0) rotate(0deg)" },
          "25%": { transform: "translateY(-10px) translateX(15px) rotate(8deg)" },
          "50%": { transform: "translateY(5px) translateX(25px) rotate(0deg)" },
          "75%": { transform: "translateY(10px) translateX(15px) rotate(-8deg)" },
          "100%": { transform: "translateY(0) translateX(0) rotate(0deg)" },
        },
        "float-fast": {
          "0%": { transform: "translateY(0) translateX(0) rotate(0deg)" },
          "25%": { transform: "translateY(-8px) translateX(8px) rotate(12deg)" },
          "50%": { transform: "translateY(3px) translateX(16px) rotate(0deg)" },
          "75%": { transform: "translateY(8px) translateX(8px) rotate(-12deg)" },
          "100%": { transform: "translateY(0) translateX(0) rotate(0deg)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "circuit-1": "circuit-glow 4s ease-in-out infinite",
        "circuit-2": "circuit-glow 6s ease-in-out infinite 0.5s",
        "circuit-3": "circuit-glow 5s ease-in-out infinite 1s",
        "circuit-4": "circuit-glow 7s ease-in-out infinite 1.5s",
        "circuit-5": "circuit-glow 4s ease-in-out infinite 2s",
        "circuit-6": "circuit-glow 6s ease-in-out infinite 2.5s",
        "circuit-7": "circuit-glow 5s ease-in-out infinite 3s",
        "float-slow": "float-slow 20s ease-in-out infinite",
        "float-medium": "float-medium 15s ease-in-out infinite",
        "float-fast": "float-fast 12s ease-in-out infinite",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid-size": "20px 20px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
