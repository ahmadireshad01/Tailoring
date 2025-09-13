import { Card, CardContent } from "@/components/ui/card"

const milestones = [
  {
    year: "1985",
    title: "The Beginning",
    description:
      "Founded by Master Tailor Giovanni Rossi in a small workshop in downtown, with a vision to bring authentic Italian craftsmanship to discerning gentlemen.",
  },
  {
    year: "1992",
    title: "Expansion",
    description:
      "Opened our flagship store and expanded our team of skilled artisans, establishing partnerships with premium fabric mills in Italy and England.",
  },
  {
    year: "2005",
    title: "Recognition",
    description:
      "Awarded 'Best Bespoke Tailor' by the International Tailoring Guild, cementing our reputation for excellence in the industry.",
  },
  {
    year: "2018",
    title: "Innovation",
    description:
      "Introduced modern fitting technologies while maintaining traditional hand-crafting techniques, bridging heritage with contemporary precision.",
  },
  {
    year: "2024",
    title: "Legacy Continues",
    description:
      "Today, we continue to serve over 1000 satisfied clients, with each suit representing our unwavering commitment to quality and craftsmanship.",
  },
]

export function HistorySection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Our Journey</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            From humble beginnings to becoming a renowned name in bespoke tailoring
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-border hidden lg:block" />

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div
                key={milestone.year}
                className={`flex items-center ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}
              >
                <div className="flex-1 lg:pr-8">
                  {index % 2 === 0 ? (
                    <Card className="border-border bg-card ml-auto lg:max-w-md">
                      <CardContent className="p-6">
                        <div className="text-2xl font-bold text-primary mb-2">{milestone.year}</div>
                        <h3 className="text-xl font-semibold text-card-foreground mb-3">{milestone.title}</h3>
                        <p className="text-muted-foreground text-pretty">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  ) : null}
                </div>

                {/* Timeline dot */}
                <div className="hidden lg:flex w-4 h-4 bg-primary rounded-full border-4 border-background z-10" />

                <div className="flex-1 lg:pl-8">
                  {index % 2 !== 0 ? (
                    <Card className="border-border bg-card lg:max-w-md">
                      <CardContent className="p-6">
                        <div className="text-2xl font-bold text-primary mb-2">{milestone.year}</div>
                        <h3 className="text-xl font-semibold text-card-foreground mb-3">{milestone.title}</h3>
                        <p className="text-muted-foreground text-pretty">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  ) : null}
                </div>

                {/* Mobile layout */}
                <div className="lg:hidden w-full">
                  <Card className="border-border bg-card">
                    <CardContent className="p-6">
                      <div className="text-2xl font-bold text-primary mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-card-foreground mb-3">{milestone.title}</h3>
                      <p className="text-muted-foreground text-pretty">{milestone.description}</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
