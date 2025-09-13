import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Calendar } from "lucide-react"

export function ServicesHero() {
  return (
    <section className="py-20 bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
          Bespoke Tailoring
          <span className="text-primary block">Services</span>
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty leading-relaxed">
          From initial consultation to final fitting, we offer comprehensive tailoring services designed to create the
          perfect garment for every occasion.
        </p>
        <Link href="/login">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Calendar className="mr-2 h-5 w-5" />
            Book Consultation
          </Button>
        </Link>
      </div>
    </section>
  )
}
