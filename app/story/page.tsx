import { Navigation } from "@/components/navigation"
import { StoryHero } from "@/components/story-hero"
import { CraftStory } from "@/components/craft-story"
import { LegacySection } from "@/components/legacy-section"
import { Footer } from "@/components/footer"

export default function StoryPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <StoryHero />
      <CraftStory />
      <LegacySection />
      <Footer />
    </main>
  )
}
