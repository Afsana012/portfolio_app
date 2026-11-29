import { AboutSection } from "@/components/portfolio/about-section"
import { ContactSection } from "@/components/portfolio/contact-section"
import { Footer } from "@/components/portfolio/footer"
import { HeroSection } from "@/components/portfolio/hero-section"
import { Navbar } from "@/components/portfolio/navbar"
import { ProjectsSection } from "@/components/portfolio/projects-section"
import { StackSection } from "@/components/portfolio/stack-section"

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <StackSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
