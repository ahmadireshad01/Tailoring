import { Card, CardContent } from "@/components/ui/card"
import { Award, Heart, Users, Zap } from "lucide-react"

const values = [
  {
    icon: Award,
    title: "Excellence",
    description:
      "We pursue perfection in every stitch, ensuring each garment meets the highest standards of quality and craftsmanship.",
  },
  {
    icon: Heart,
    title: "Passion",
    description:
      "Our love for the art of tailoring drives us to continuously innovate while respecting traditional techniques.",
  },
  {
    icon: Users,
    title: "Partnership",
    description:
      "We build lasting relationships with our clients, understanding their unique style and preferences to create truly personal pieces.",
  },
  {
    icon: Zap,
    title: "Innovation",
    description:
      "We embrace modern technologies and techniques while preserving the timeless art of bespoke tailoring.",
  },
]

export function ValuesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Our Values</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            The principles that guide everything we do
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <Card
              key={index}
              className="border-border bg-card text-center hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-4">{value.title}</h3>
                <p className="text-muted-foreground text-pretty">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
