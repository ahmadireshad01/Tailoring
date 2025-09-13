import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const relatedProducts = [
  {
    id: 2,
    name: "Classic Black Tuxedo",
    price: 1800,
    image: "/black-tuxedo-with-bow-tie-formal-wear.jpg",
    category: "Formal",
  },
  {
    id: 3,
    name: "Casual Tweed Blazer",
    price: 680,
    image: "/casual-tweed-blazer-smart-casual-style.jpg",
    category: "Casual",
  },
  {
    id: 4,
    name: "Charcoal Business Suit",
    price: 1350,
    image: "/placeholder.svg?key=bsuit1",
    category: "Business",
  },
  {
    id: 5,
    name: "Wedding Morning Coat",
    price: 2200,
    image: "/placeholder.svg?key=wedding1",
    category: "Wedding",
  },
]

export function RelatedProducts() {
  return (
    <section className="pt-16 border-t border-border">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">You Might Also Like</h2>
        <p className="text-muted-foreground">Discover more from our collection</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {relatedProducts.map((product) => (
          <Card
            key={product.id}
            className="group overflow-hidden hover:shadow-lg transition-all duration-300 bg-card border-border"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <CardContent className="p-4">
              <div className="mb-2">
                <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded-full">
                  {product.category}
                </span>
              </div>
              <Link href={`/products/${product.id}`}>
                <h3 className="font-semibold text-card-foreground mb-2 hover:text-primary transition-colors cursor-pointer">
                  {product.name}
                </h3>
              </Link>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-primary">${product.price}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-primary hover:text-primary-foreground hover:bg-primary"
                >
                  View
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
