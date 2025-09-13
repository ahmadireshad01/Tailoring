import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Clock } from "lucide-react"

const relatedArticles = [
  {
    id: 2,
    title: "The Art of Hand-Stitched Buttonholes",
    excerpt: "Discover the meticulous process behind creating perfect buttonholes by hand.",
    image: "/placeholder.svg?key=buttonholes",
    category: "Craftsmanship",
    readTime: "6 min read",
  },
  {
    id: 3,
    title: "Caring for Your Wool Suits: A Complete Guide",
    excerpt: "Proper care extends the life of your investment.",
    image: "/placeholder.svg?key=wool-care",
    category: "Fabric Care",
    readTime: "5 min read",
  },
  {
    id: 6,
    title: "The Perfect Business Suit: Power Dressing Guide",
    excerpt: "Command respect in the boardroom with the right suit.",
    image: "/placeholder.svg?key=business-suit",
    category: "Style Guides",
    readTime: "9 min read",
  },
]

export function RelatedArticles() {
  return (
    <section className="pt-16 border-t border-border">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Related Articles</h2>
        <p className="text-muted-foreground">Continue reading about style and craftsmanship</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {relatedArticles.map((article) => (
          <Card
            key={article.id}
            className="border-border bg-card overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={article.image || "/placeholder.svg"}
                alt={article.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <CardContent className="p-4">
              <div className="mb-2">
                <Badge variant="secondary" className="text-xs">
                  {article.category}
                </Badge>
              </div>
              <Link href={`/blog/${article.id}`}>
                <h3 className="font-semibold text-card-foreground mb-2 hover:text-primary transition-colors cursor-pointer text-balance">
                  {article.title}
                </h3>
              </Link>
              <p className="text-muted-foreground mb-3 text-sm text-pretty">{article.excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {article.readTime}
                </div>
                <Link href={`/blog/${article.id}`}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-primary hover:text-primary-foreground hover:bg-primary"
                  >
                    Read
                    <ArrowRight className="ml-1 h-3 w-3" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
