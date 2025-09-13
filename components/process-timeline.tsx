import { Card, CardContent } from "@/components/ui/card"

const timelineEvents = [
  {
    week: "Week 1",
    title: "Consultation & Design",
    description: "Initial meeting, measurements, and design finalization",
    status: "consultation",
  },
  {
    week: "Week 2-3",
    title: "Pattern Creation",
    description: "Custom pattern development and fabric preparation",
    status: "development",
  },
  {
    week: "Week 4",
    title: "First Fitting",
    description: "Basted fitting and adjustments",
    status: "fitting",
  },
  {
    week: "Week 5-6",
    title: "Final Construction",
    description: "Completion of garment with hand-finished details",
    status: "construction",
  },
  {
    week: "Week 7",
    title: "Quality Check & Delivery",
    description: "Final inspection, pressing, and handover",
    status: "delivery",
  },
]

export function ProcessTimeline() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Timeline</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Your journey from consultation to completion
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-border hidden lg:block" />

          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <div
                key={event.week}
                className={`flex items-center ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}
              >
                <div className="flex-1 lg:pr-8">
                  {index % 2 === 0 ? (
                    <Card className="border-border bg-card ml-auto lg:max-w-md">
                      <CardContent className="p-6">
                        <div className="text-lg font-bold text-primary mb-2">{event.week}</div>
                        <h3 className="text-xl font-semibold text-card-foreground mb-3">{event.title}</h3>
                        <p className="text-muted-foreground text-pretty">{event.description}</p>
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
                        <div className="text-lg font-bold text-primary mb-2">{event.week}</div>
                        <h3 className="text-xl font-semibold text-card-foreground mb-3">{event.title}</h3>
                        <p className="text-muted-foreground text-pretty">{event.description}</p>
                      </CardContent>
                    </Card>
                  ) : null}
                </div>

                {/* Mobile layout */}
                <div className="lg:hidden w-full">
                  <Card className="border-border bg-card">
                    <CardContent className="p-6">
                      <div className="text-lg font-bold text-primary mb-2">{event.week}</div>
                      <h3 className="text-xl font-semibold text-card-foreground mb-3">{event.title}</h3>
                      <p className="text-muted-foreground text-pretty">{event.description}</p>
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
