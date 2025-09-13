import { Navigation } from "@/components/navigation"
import { AboutHero } from "@/components/about-hero"
import { TeamSection } from "@/components/team-section"
import { HistorySection } from "@/components/history-section"
import { ValuesSection } from "@/components/values-section"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <AboutHero />
      <HistorySection />
      <ValuesSection />
      <TeamSection />
      <Footer />
    </main>
  )
}
