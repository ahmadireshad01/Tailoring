import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Calendar, Clock, ArrowRight, User } from "lucide-react"

const blogPosts = [
  {
    id: 1,
    title: "The Ultimate Guide to Wedding Suit Selection",
    excerpt:
      "Your wedding day deserves perfection. Learn how to choose the ideal suit that reflects your style and complements your special day.",
    image: "/placeholder.svg?key=wedding-guide",
    category: "Style Guides",
    author: "Giovanni Rossi",
    date: "January 15, 2024",
    readTime: "8 min read",
    featured: true,
  },
  {
    id: 2,
    title: "The Art of Hand-Stitched Buttonholes",
    excerpt:
      "Discover the meticulous process behind creating perfect buttonholes by hand, a hallmark of true bespoke craftsmanship.",
    image: "/placeholder.svg?key=buttonholes",
    category: "Craftsmanship",
    author: "Alessandro Chen",
    date: "January 12, 2024",
    readTime: "6 min read",
    featured: false,
  },
  {
    id: 3,
    title: "Caring for Your Wool Suits: A Complete Guide",
    excerpt:
      "Proper care extends the life of your investment. Learn professional techniques for maintaining your wool garments.",
    image: "/placeholder.svg?key=wool-care",
    category: "Fabric Care",
    author: "Margaret Thompson",
    date: "January 10, 2024",
    readTime: "5 min read",
    featured: false,
  },
  {
    id: 4,
    title: "Spring 2024 Fashion Trends for the Modern Gentleman",
    excerpt:
      "Explore the latest trends in men's fashion and how to incorporate them into your wardrobe while maintaining timeless elegance.",
    image: "/placeholder.svg?key=spring-trends",
    category: "Fashion Trends",
    author: "James Mitchell",
    date: "January 8, 2024",
    readTime: "7 min read",
    featured: false,
  },
  {
    id: 5,
    title: "Behind the Scenes: A Day in Our Atelier",
    excerpt:
      "Take an exclusive look at the daily operations of our workshop and meet the craftsmen who bring your garments to life.",
    image: "/placeholder.svg?key=atelier",
    category: "Behind the Scenes",
    author: "Giovanni Rossi",
    date: "January 5, 2024",
    readTime: "4 min read",
    featured: false,
  },
  {
    id: 6,
    title: "The Perfect Business Suit: Power Dressing Guide",
    excerpt:
      "Command respect in the boardroom with the right suit. Learn about cuts, colors, and details that project authority.",
    image: "/placeholder.svg?key=business-suit",
    category: "Style Guides",
    author: "Alessandro Chen",
    date: "January 3, 2024",
    readTime: "9 min read",
    featured: false,
  },
]

export function BlogGrid() {
  const featuredPost = blogPosts.find((post) => post.featured)
  const regularPosts = blogPosts.filter((post) => !post.featured)

  return (
    <div className="space-y-8">
      {/* Featured Post */}
      {featuredPost && (
        <Card className="border-border bg-card overflow-hidden hover:shadow-lg transition-shadow duration-300">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            <div className="aspect-[4/3] md:aspect-auto overflow-hidden">
              <img
                src={featuredPost.image || "/placeholder.svg"}
                alt={featuredPost.title}
                className="w-full h-full object-cover"
              />
            </div>
            <CardContent className="p-8 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <Badge className="bg-primary text-primary-foreground">Featured</Badge>
                <Badge variant="secondary">{featuredPost.category}</Badge>
              </div>
              <Link href={`/blog/${featuredPost.id}`}>
                <h2 className="text-2xl font-bold text-card-foreground mb-4 hover:text-primary transition-colors cursor-pointer text-balance">
                  {featuredPost.title}
                </h2>
              </Link>
              <p className="text-muted-foreground mb-6 text-pretty">{featuredPost.excerpt}</p>
              <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {featuredPost.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {featuredPost.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {featuredPost.readTime}
                  </div>
                </div>
              </div>
              <Link href={`/blog/${featuredPost.id}`}>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground w-fit">
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </div>
        </Card>
      )}

      {/* Regular Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {regularPosts.map((post) => (
          <Card
            key={post.id}
            className="border-border bg-card overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={post.image || "/placeholder.svg"}
                alt={post.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <CardContent className="p-6">
              <div className="mb-3">
                <Badge variant="secondary" className="text-xs">
                  {post.category}
                </Badge>
              </div>
              <Link href={`/blog/${post.id}`}>
                <h3 className="text-xl font-semibold text-card-foreground mb-3 hover:text-primary transition-colors cursor-pointer text-balance">
                  {post.title}
                </h3>
              </Link>
              <p className="text-muted-foreground mb-4 text-pretty text-sm">{post.excerpt}</p>
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  {post.author}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {post.readTime}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{post.date}</span>
                <Link href={`/blog/${post.id}`}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-primary hover:text-primary-foreground hover:bg-primary"
                  >
                    Read More
                    <ArrowRight className="ml-1 h-3 w-3" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center pt-8">
        <Button variant="outline" size="lg">
          Load More Articles
        </Button>
      </div>
    </div>
  )
}
