import { AboutSection } from "@/components/portfolio/about-section"
import { AchievementsSection } from "@/components/portfolio/achievements-section"
import { ContactSection } from "@/components/portfolio/contact-section"
import { CseKnowledgeSection } from "@/components/portfolio/cse-knowledge-section"
import { EducationSection } from "@/components/portfolio/education-section"
import { ExperienceSection } from "@/components/portfolio/experience-section"
import { Footer } from "@/components/portfolio/footer"
import { HeroSection } from "@/components/portfolio/hero-section"
import { LifestyleSection } from "@/components/portfolio/lifestyle-section"
import { Navbar } from "@/components/portfolio/navbar"
import { ProjectsSection } from "@/components/portfolio/projects-section"
import { ResearchSection } from "@/components/portfolio/research-section"
import { StackSection } from "@/components/portfolio/stack-section"
import { StatsSection } from "@/components/portfolio/stats-section"

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <AboutSection />
        <ExperienceSection />
        <EducationSection />
        <StackSection />
        <CseKnowledgeSection />
        <ProjectsSection />
        <ResearchSection />
        <AchievementsSection />
        <LifestyleSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
