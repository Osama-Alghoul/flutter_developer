import Header from "@/components/header"
import Hero from "@/components/hero"
import Experience from "@/components/experience"
import Technologies from "@/components/technologies"
import Portfolio from "@/components/portfolio"
import Footer from "@/components/footer"
import { ThemeProvider } from "@/components/theme-provider"
import styles from "./page.module.css"

export default function Home() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <div className={styles.main}>
        <div className="min-h-screen bg-gray-950 text-gray-200">
          <Header />
          <Hero />
          <Experience />
          <Technologies />
          <Portfolio />
          <Footer />
        </div>
      </div>

    </ThemeProvider>
  )
}
