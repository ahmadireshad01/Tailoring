import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock, User, Share2, Heart, Bookmark } from "lucide-react"

// Mock blog post data - in real app this would come from API
const blogPostData = {
  id: 1,
  title: "The Ultimate Guide to Wedding Suit Selection",
  excerpt:
    "Your wedding day deserves perfection. Learn how to choose the ideal suit that reflects your style and complements your special day.",
  content: `
    <p>Your wedding day is one of the most important days of your life, and choosing the perfect suit is crucial to looking and feeling your best. As master tailors with over three decades of experience, we've had the privilege of creating wedding attire for countless grooms, each with their unique style and vision.</p>

    <h2>Understanding Your Wedding Style</h2>
    <p>The first step in selecting your wedding suit is understanding the overall style and formality of your wedding. A beach ceremony calls for different attire than a black-tie evening affair in a grand ballroom.</p>

    <h3>Formal Evening Weddings</h3>
    <p>For black-tie events, a classic tuxedo remains the gold standard. Our bespoke tuxedos feature silk lapels, perfectly pressed trousers with satin stripes, and impeccable tailoring that ensures you'll look distinguished throughout your special day.</p>

    <h3>Daytime and Semi-Formal Weddings</h3>
    <p>For daytime or semi-formal weddings, a well-tailored suit offers versatility and elegance. Consider classic colors like navy, charcoal, or even a sophisticated light gray for spring and summer ceremonies.</p>

    <h2>Fabric Selection</h2>
    <p>The fabric you choose will significantly impact both the look and comfort of your wedding suit. We recommend:</p>

    <ul>
      <li><strong>Wool:</strong> The most versatile choice, suitable for most seasons and wedding styles</li>
      <li><strong>Linen:</strong> Perfect for beach or outdoor summer weddings</li>
      <li><strong>Silk:</strong> Adds luxury and sheen for evening ceremonies</li>
      <li><strong>Cotton:</strong> Comfortable and breathable for casual outdoor weddings</li>
    </ul>

    <h2>Color Coordination</h2>
    <p>Your suit should complement your partner's attire and the wedding's color palette. Classic choices include:</p>

    <p><strong>Navy Blue:</strong> Timeless and flattering on all skin tones, navy pairs beautifully with most wedding colors and looks elegant in photos.</p>

    <p><strong>Charcoal Gray:</strong> Sophisticated and versatile, charcoal works well for both daytime and evening weddings.</p>

    <p><strong>Black:</strong> Reserved for the most formal occasions, black creates a striking, elegant look.</p>

    <h2>The Fitting Process</h2>
    <p>A perfect fit is non-negotiable for your wedding suit. Our bespoke process includes multiple fittings to ensure every detail is perfect:</p>

    <ol>
      <li>Initial consultation and measurements</li>
      <li>First fitting with basted garment</li>
      <li>Second fitting for final adjustments</li>
      <li>Final fitting and delivery</li>
    </ol>

    <h2>Accessories and Details</h2>
    <p>The right accessories complete your wedding look. Consider:</p>

    <ul>
      <li>A silk pocket square that complements your partner's bouquet</li>
      <li>Cufflinks with personal significance</li>
      <li>A boutonniere that matches the wedding flowers</li>
      <li>Quality leather shoes in black or brown</li>
    </ul>

    <h2>Timeline and Planning</h2>
    <p>Begin your suit selection process at least 3-4 months before your wedding. This allows time for:</p>

    <ul>
      <li>Initial consultation and design</li>
      <li>Fabric sourcing and pattern creation</li>
      <li>Multiple fittings and adjustments</li>
      <li>Final delivery with time for any last-minute tweaks</li>
    </ul>

    <p>Your wedding suit is more than just clothing—it's a symbol of one of life's most important moments. Trust our master craftsmen to create a garment that not only fits perfectly but also captures the significance of your special day.</p>
  `,
  image: "/placeholder.svg?key=wedding-guide",
  category: "Style Guides",
  author: "Giovanni Rossi",
  date: "January 15, 2024",
  readTime: "8 min read",
  tags: ["Wedding Attire", "Style Guide", "Bespoke Suits", "Formal Wear"],
}

export function BlogPost({ postId }: { postId: string }) {
  return (
    <article className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <Badge variant="secondary">{blogPostData.category}</Badge>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground text-balance">{blogPostData.title}</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">{blogPostData.excerpt}</p>
      </div>

      {/* Meta Info */}
      <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <User className="h-4 w-4" />
          {blogPostData.author}
        </div>
        <div className="flex items-center gap-1">
          <Calendar className="h-4 w-4" />
          {blogPostData.date}
        </div>
        <div className="flex items-center gap-1">
          <Clock className="h-4 w-4" />
          {blogPostData.readTime}
        </div>
      </div>

      {/* Featured Image */}
      <div className="aspect-[16/9] overflow-hidden rounded-lg">
        <img
          src={blogPostData.image || "/placeholder.svg"}
          alt={blogPostData.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-center gap-4">
        <Button variant="outline" size="sm">
          <Heart className="mr-2 h-4 w-4" />
          Like
        </Button>
        <Button variant="outline" size="sm">
          <Bookmark className="mr-2 h-4 w-4" />
          Save
        </Button>
        <Button variant="outline" size="sm">
          <Share2 className="mr-2 h-4 w-4" />
          Share
        </Button>
      </div>

      {/* Content */}
      <div className="prose prose-lg max-w-none">
        <div className="text-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: blogPostData.content }} />
      </div>

      {/* Tags */}
      <div className="border-t border-border pt-8">
        <h3 className="font-semibold text-foreground mb-4">Tags</h3>
        <div className="flex flex-wrap gap-2">
          {blogPostData.tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Author Bio */}
      <Card className="border-border bg-card">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <User className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-card-foreground mb-2">{blogPostData.author}</h3>
              <p className="text-muted-foreground text-sm text-pretty">
                Master Tailor and Founder of Gentleman's Cut. With over 40 years of experience in bespoke tailoring,
                Giovanni brings authentic Italian craftsmanship to every piece he creates.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </article>
  )
}
