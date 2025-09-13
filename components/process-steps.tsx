import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle, Ruler, Scissors, Shirt, CheckCircle, Sparkles } from "lucide-react"

const steps = [
  {
    icon: MessageCircle,
    title: "Initial Consultation",
    description:
      "We begin with a detailed discussion about your style preferences, lifestyle, and the occasions you'll wear your garment.",
    duration: "45-60 minutes",
  },
  {
    icon: Ruler,
    title: "Precise Measurements",
    description:
      "Our master tailors take over 40 measurements to ensure a perfect fit, considering your posture and body shape.",
    duration: "30-45 minutes",
  },
  {
    icon: Sparkles,
    title: "Design & Fabric Selection",
    description:
      "Choose from our extensive collection of premium fabrics and customize every detail from buttons to lining.",
    duration: "30-60 minutes",
  },
  {
    icon: Scissors,
    title: "Expert Craftsmanship",
    description: "Our skilled artisans begin the meticulous process of cutting and constructing your garment by hand.",
    duration: "3-4 weeks",
  },
  {
    icon: Shirt,
    title: "First Fitting",
    description:
      "We conduct a basted fitting to check the fit and make any necessary adjustments before final construction.",
    duration: "30 minutes",
  },
  {
    icon: CheckCircle,
    title: "Final Delivery",
    description:
      "Your completed garment undergoes final quality checks before being pressed and prepared for collection.",
    duration: "1 week",
  },
]

export function ProcessSteps() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Our Process</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Six carefully orchestrated steps to create your perfect garment
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="border-border bg-card hover:shadow-lg transition-shadow duration-300 relative">
              <CardContent className="p-6">
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mt-2">
                  <step.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground mb-4 text-pretty">{step.description}</p>
                <div className="text-sm font-medium text-primary">{step.duration}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
