import { Navigation } from "@/components/navigation"
import { DashboardContent } from "@/components/dashboard-content"
import { Footer } from "@/components/footer"

export default function DashboardPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-8 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DashboardContent />
        </div>
      </div>
      <Footer />
    </main>
  )
}
