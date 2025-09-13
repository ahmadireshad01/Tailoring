"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingCart, Eye } from "lucide-react"
import Link from "next/link"

const products = [
  {
    id: 1,
    name: "Executive Navy Suit",
    category: "Business",
    price: 1200,
    originalPrice: 1400,
    image: "/elegant-navy-business-suit-on-mannequin.jpg",
    fabric: "Wool",
    colors: ["Navy", "Charcoal"],
    isNew: true,
    isSale: false,
  },
  {
    id: 2,
    name: "Classic Black Tuxedo",
    category: "Formal",
    price: 1800,
    originalPrice: null,
    image: "/black-tuxedo-with-bow-tie-formal-wear.jpg",
    fabric: "Wool",
    colors: ["Black"],
    isNew: false,
    isSale: false,
  },
  {
    id: 3,
    name: "Casual Tweed Blazer",
    category: "Casual",
    price: 680,
    originalPrice: 850,
    image: "/casual-tweed-blazer-smart-casual-style.jpg",
    fabric: "Tweed",
    colors: ["Brown", "Gray"],
    isNew: false,
    isSale: true,
  },
  {
    id: 4,
    name: "Charcoal Business Suit",
    category: "Business",
    price: 1350,
    originalPrice: null,
    image: "/placeholder.svg?key=bsuit1",
    fabric: "Wool",
    colors: ["Charcoal", "Navy"],
    isNew: true,
    isSale: false,
  },
  {
    id: 5,
    name: "Wedding Morning Coat",
    category: "Wedding",
    price: 2200,
    originalPrice: null,
    image: "/placeholder.svg?key=wedding1",
    fabric: "Wool",
    colors: ["Gray", "Black"],
    isNew: false,
    isSale: false,
  },
  {
    id: 6,
    name: "Summer Linen Suit",
    category: "Casual",
    price: 950,
    originalPrice: null,
    image: "/placeholder.svg?key=linen1",
    fabric: "Linen",
    colors: ["Beige", "Light Blue"],
    isNew: true,
    isSale: false,
  },
  {
    id: 7,
    name: "Double-Breasted Blazer",
    category: "Business",
    price: 890,
    originalPrice: 1100,
    image: "/placeholder.svg?key=blazer1",
    fabric: "Wool",
    colors: ["Navy", "Charcoal"],
    isNew: false,
    isSale: true,
  },
  {
    id: 8,
    name: "Velvet Dinner Jacket",
    category: "Formal",
    price: 1650,
    originalPrice: null,
    image: "/placeholder.svg?key=velvet1",
    fabric: "Velvet",
    colors: ["Burgundy", "Navy"],
    isNew: false,
    isSale: false,
  },
  {
    id: 9,
    name: "Three-Piece Suit",
    category: "Business",
    price: 1550,
    originalPrice: null,
    image: "/placeholder.svg?key=threepiece1",
    fabric: "Wool",
    colors: ["Navy", "Gray"],
    isNew: true,
    isSale: false,
  },
]

export function ProductGrid() {
  const [favorites, setFavorites] = useState<number[]>([])

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">Showing {products.length} products</p>
        <select className="border border-border rounded-md px-3 py-2 text-sm bg-background">
          <option>Sort by: Featured</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Newest First</option>
        </select>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {products.map((product) => (
          <Card
            key={product.id}
            className="group overflow-hidden hover:shadow-lg transition-all duration-300 bg-card border-border"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />

              {/* Badges */}
              <div className="absolute top-3 left-3 flex flex-col gap-2">
                {product.isNew && <Badge className="bg-primary text-primary-foreground">New</Badge>}
                {product.isSale && <Badge className="bg-accent text-accent-foreground">Sale</Badge>}
              </div>

              {/* Action Buttons */}
              <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Button size="icon" variant="secondary" className="h-8 w-8" onClick={() => toggleFavorite(product.id)}>
                  <Heart className={`h-4 w-4 ${favorites.includes(product.id) ? "fill-red-500 text-red-500" : ""}`} />
                </Button>
                <Button size="icon" variant="secondary" className="h-8 w-8">
                  <Eye className="h-4 w-4" />
                </Button>
              </div>

              {/* Quick Add to Cart */}
              <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Quick Order
                </Button>
              </div>
            </div>

            <CardContent className="p-4">
              <div className="mb-2">
                <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded-full">
                  {product.category}
                </span>
              </div>

              <Link href={`/products/${product.id}`}>
                <h3 className="font-semibold text-card-foreground mb-1 hover:text-primary transition-colors cursor-pointer">
                  {product.name}
                </h3>
              </Link>

              <p className="text-sm text-muted-foreground mb-2">
                {product.fabric} • {product.colors.join(", ")}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-primary">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                  )}
                </div>

                <div className="flex gap-1">
                  {product.colors.slice(0, 3).map((color, index) => (
                    <div
                      key={index}
                      className={`w-4 h-4 rounded-full border border-border ${
                        color === "Navy"
                          ? "bg-blue-900"
                          : color === "Charcoal"
                            ? "bg-gray-800"
                            : color === "Black"
                              ? "bg-black"
                              : color === "Brown"
                                ? "bg-amber-800"
                                : color === "Gray"
                                  ? "bg-gray-500"
                                  : color === "Beige"
                                    ? "bg-amber-100"
                                    : color === "Light Blue"
                                      ? "bg-blue-300"
                                      : color === "Burgundy"
                                        ? "bg-red-800"
                                        : "bg-gray-400"
                      }`}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center pt-8">
        <Button variant="outline" size="lg">
          Load More Products
        </Button>
      </div>
    </div>
  )
}
