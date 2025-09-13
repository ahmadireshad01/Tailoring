"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

const categories = [
  { id: "all", label: "All Posts", count: 24 },
  { id: "style-guides", label: "Style Guides", count: 8 },
  { id: "craftsmanship", label: "Craftsmanship", count: 6 },
  { id: "fabric-care", label: "Fabric Care", count: 4 },
  { id: "trends", label: "Fashion Trends", count: 3 },
  { id: "behind-scenes", label: "Behind the Scenes", count: 3 },
]

const tags = [
  "Bespoke Suits",
  "Wedding Attire",
  "Business Formal",
  "Fabric Selection",
  "Tailoring Tips",
  "Style Advice",
  "Seasonal Fashion",
  "Accessories",
]

export function BlogCategories() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="space-y-6">
      {/* Search */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-card-foreground">Search</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-input border-border"
            />
          </div>
        </CardContent>
      </Card>

      {/* Categories */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-card-foreground">Categories</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`w-full flex items-center justify-between p-2 rounded-md transition-colors ${
                selectedCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted text-muted-foreground"
              }`}
            >
              <span className="font-medium">{category.label}</span>
              <span className="text-sm">({category.count})</span>
            </button>
          ))}
        </CardContent>
      </Card>

      {/* Tags */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-card-foreground">Popular Tags</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Posts */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-card-foreground">Recent Posts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { title: "The Perfect Wedding Suit Guide", date: "Jan 15, 2024" },
            { title: "Caring for Your Wool Suits", date: "Jan 12, 2024" },
            { title: "Spring Fashion Trends 2024", date: "Jan 10, 2024" },
          ].map((post, index) => (
            <div key={index} className="border-b border-border pb-3 last:border-b-0">
              <h4 className="font-medium text-card-foreground text-sm hover:text-primary cursor-pointer transition-colors">
                {post.title}
              </h4>
              <p className="text-xs text-muted-foreground mt-1">{post.date}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
