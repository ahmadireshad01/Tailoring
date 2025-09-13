import { Navigation } from "@/components/navigation"
import { ProcessHero } from "@/components/process-hero"
import { ProcessSteps } from "@/components/process-steps"
import { ProcessTimeline } from "@/components/process-timeline"
import { Footer } from "@/components/footer"

export default function ProcessPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <ProcessHero />
      <ProcessSteps />
      <ProcessTimeline />
      <Footer />
    </main>
  )
}
