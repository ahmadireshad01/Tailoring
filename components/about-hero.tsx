import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function AboutHero() {
  return (
    <section className="py-20 bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Crafting Excellence for
              <span className="text-primary block">Over Three Decades</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed">
              Since 1985, Gentleman's Cut has been synonymous with exceptional craftsmanship and timeless elegance. Our
              journey began with a simple vision: to create the finest bespoke suits that reflect the unique personality
              and style of every gentleman who walks through our doors.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/services">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Our Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/process">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                >
                  Our Process
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="/master-tailor-working-on-suit-in-traditional-works.jpg"
              alt="Master tailor at work"
              className="w-full h-[500px] object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
