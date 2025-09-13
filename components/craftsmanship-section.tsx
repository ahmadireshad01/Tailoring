import { Card, CardContent } from "@/components/ui/card"
import { Scissors, Ruler, Shirt, Award } from "lucide-react"

const craftFeatures = [
  {
    icon: Scissors,
    title: "Master Craftsmanship",
    description:
      "Our skilled artisans bring decades of experience to every stitch, ensuring unparalleled quality and attention to detail.",
  },
  {
    icon: Ruler,
    title: "Perfect Measurements",
    description: "Precision fitting with over 40 measurement points to create a suit that fits like a second skin.",
  },
  {
    icon: Shirt,
    title: "Premium Fabrics",
    description:
      "Sourced from the finest mills in Italy and England, our fabrics represent the pinnacle of textile excellence.",
  },
  {
    icon: Award,
    title: "Lifetime Guarantee",
    description:
      "We stand behind our work with comprehensive alterations and maintenance services for the life of your garment.",
  },
]

export function CraftsmanshipSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              The Art of
              <span className="text-primary block">Traditional Tailoring</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed">
              Every garment we create is a testament to the timeless art of bespoke tailoring. From the initial
              consultation to the final fitting, we ensure that each piece reflects your personal style and meets our
              exacting standards of excellence.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {craftFeatures.map((feature, index) => (
                <Card key={index} className="border-border bg-card hover:shadow-md transition-shadow duration-300">
                  <CardContent className="p-6">
                    <feature.icon className="h-8 w-8 text-primary mb-4" />
                    <h3 className="font-semibold text-card-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground text-pretty">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-lg overflow-hidden">
              <img
                src="/master-tailor-working-on-suit-in-traditional-works.jpg"
                alt="Master tailor at work"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground p-6 rounded-lg shadow-lg">
              <div className="text-2xl font-bold">38+</div>
              <div className="text-sm">Years of Excellence</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
