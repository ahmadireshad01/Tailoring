import { Card, CardContent } from "@/components/ui/card"

export function CraftStory() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Where Tradition
              <span className="text-primary block">Meets Innovation</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 text-pretty leading-relaxed">
              In 1985, a young Giovanni Rossi arrived from Milan with nothing but a sewing machine, a collection of
              traditional patterns passed down through generations, and an unwavering commitment to excellence. His
              vision was simple yet profound: to bring the authentic art of Italian bespoke tailoring to discerning
              gentlemen who understood that true elegance is timeless.
            </p>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              What started as a small workshop has grown into a renowned atelier, but our core philosophy remains
              unchanged. Every garment we create is a testament to the marriage of time-honored techniques and
              contemporary innovation.
            </p>
          </div>
          <div className="relative">
            <img
              src="/master-tailor-working-on-suit-in-traditional-works.jpg"
              alt="Traditional tailoring"
              className="w-full h-[400px] object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="border-border bg-card text-center">
            <CardContent className="p-8">
              <div className="text-4xl font-bold text-primary mb-4">1000+</div>
              <h3 className="text-xl font-semibold text-card-foreground mb-2">Satisfied Clients</h3>
              <p className="text-muted-foreground text-pretty">
                Each one a testament to our commitment to excellence and personalized service.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card text-center">
            <CardContent className="p-8">
              <div className="text-4xl font-bold text-primary mb-4">38+</div>
              <h3 className="text-xl font-semibold text-card-foreground mb-2">Years of Excellence</h3>
              <p className="text-muted-foreground text-pretty">
                Nearly four decades of perfecting the art of bespoke tailoring.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card text-center">
            <CardContent className="p-8">
              <div className="text-4xl font-bold text-primary mb-4">50+</div>
              <h3 className="text-xl font-semibold text-card-foreground mb-2">Premium Fabrics</h3>
              <p className="text-muted-foreground text-pretty">
                Sourced from the finest mills in Italy, England, and Scotland.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
