import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function ProcessHero() {
  return (
    <section className="py-20 bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              The Art of
              <span className="text-primary block">Bespoke Tailoring</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed">
              Discover the meticulous process behind every garment we create. From the initial consultation to the final
              stitch, each step is carefully crafted to ensure perfection.
            </p>
            <Link href="/services">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
          <div className="relative">
            <img
              src="/luxury-tailor-workshop-with-suits-and-measuring-to.jpg"
              alt="Tailoring process"
              className="w-full h-[500px] object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
