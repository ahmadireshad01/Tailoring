import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shirt, Crown, Briefcase, Heart, Scissors, Palette } from "lucide-react"

const services = [
  {
    icon: Briefcase,
    title: "Business Suits",
    description:
      "Professional attire crafted for the modern executive. From classic navy to contemporary cuts, we create suits that command respect in any boardroom.",
    features: ["Custom measurements", "Premium fabrics", "Multiple fittings", "Lifetime alterations"],
    price: "From $1,200",
    duration: "4-6 weeks",
  },
  {
    icon: Crown,
    title: "Formal Wear",
    description:
      "Elegant tuxedos and formal suits for black-tie events, galas, and special occasions. Impeccable craftsmanship for unforgettable moments.",
    features: ["White tie & black tie options", "Silk lapels", "Custom accessories", "Express service available"],
    price: "From $1,800",
    duration: "3-5 weeks",
  },
  {
    icon: Heart,
    title: "Wedding Attire",
    description:
      "Make your special day perfect with our wedding collection. From classic morning coats to modern wedding suits, designed for your most important day.",
    features: ["Groom & groomsmen packages", "Matching accessories", "Emergency alterations", "Complimentary pressing"],
    price: "From $1,500",
    duration: "6-8 weeks",
  },
  {
    icon: Shirt,
    title: "Casual Wear",
    description:
      "Sophisticated casual pieces including blazers, sport coats, and smart-casual ensembles for weekend elegance and relaxed sophistication.",
    features: ["Versatile styling", "Seasonal fabrics", "Mix & match options", "Casual accessories"],
    price: "From $800",
    duration: "3-4 weeks",
  },
  {
    icon: Scissors,
    title: "Alterations",
    description:
      "Expert alterations and repairs for all garments. Whether it's a vintage piece or a recent purchase, we ensure the perfect fit.",
    features: ["Same-day service", "All garment types", "Invisible repairs", "Fit adjustments"],
    price: "From $50",
    duration: "1-3 days",
  },
  {
    icon: Palette,
    title: "Personal Styling",
    description:
      "Complete wardrobe consultation and styling services. Our experts help you develop a signature style that reflects your personality.",
    features: ["Wardrobe audit", "Style consultation", "Color analysis", "Shopping assistance"],
    price: "From $300",
    duration: "2-3 hours",
  },
]

export function ServicesList() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Comprehensive tailoring solutions for every occasion and style preference
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border-border bg-card hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl text-card-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-pretty">{service.description}</p>

                <div className="space-y-2">
                  <h4 className="font-semibold text-card-foreground text-sm">Includes:</h4>
                  <ul className="space-y-1">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-muted-foreground flex items-center">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <div className="font-semibold text-primary">{service.price}</div>
                    <div className="text-xs text-muted-foreground">{service.duration}</div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                  >
                    Learn More
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
