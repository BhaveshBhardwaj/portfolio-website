import { Navbar } from "@/components/portfolio/navbar"
import { Marquee } from "@/components/portfolio/marquee"
import { Hero } from "@/components/portfolio/hero"
import { About } from "@/components/portfolio/about"
import { Skills } from "@/components/portfolio/skills"
import { Projects } from "@/components/portfolio/projects"
import { GithubSection } from "@/components/portfolio/github-section"
import { Experience } from "@/components/portfolio/experience"
import { Education } from "@/components/portfolio/education"
import { Achievements } from "@/components/portfolio/achievements"
import { Contact } from "@/components/portfolio/contact"
import { Footer } from "@/components/portfolio/footer"
import { FloatingShapes } from "@/components/portfolio/floating-shapes"

export default function Page() {
  return (
    <main className="relative min-h-screen">
      <FloatingShapes />
      <Navbar />
      <Marquee />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <GithubSection />
      <Experience />
      <Education />
      <Achievements />
      <Contact />
      <Footer />
    </main>
  )
}
