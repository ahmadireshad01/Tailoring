"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, ShoppingCart, Ruler, Truck, Shield, Star } from "lucide-react"

// Mock product data - in real app this would come from API
const productData = {
  id: 1,
  name: "Executive Navy Suit",
  category: "Business",
  price: 1200,
  originalPrice: 1400,
  images: [
    "/elegant-navy-business-suit-on-mannequin.jpg",
    "/placeholder.svg?key=suit2",
    "/placeholder.svg?key=suit3",
    "/placeholder.svg?key=suit4",
  ],
  fabric: "Premium Wool",
  colors: ["Navy", "Charcoal"],
  sizes: ["36", "38", "40", "42", "44", "46", "48"],
  description:
    "Our Executive Navy Suit represents the pinnacle of business attire. Crafted from premium wool sourced from the finest mills, this suit combines traditional tailoring techniques with contemporary styling.",
  features: [
    "100% Premium Wool",
    "Half-canvas construction",
    "Functional buttonholes",
    "Custom lining options",
    "Lifetime alterations",
  ],
  rating: 4.8,
  reviews: 124,
  isNew: true,
  isSale: true,
}

export function ProductDetails({ productId }: { productId: string }) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState("Navy")
  const [selectedSize, setSelectedSize] = useState("")
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
      {/* Product Images */}
      <div className="space-y-4">
        <div className="aspect-[4/5] overflow-hidden rounded-lg bg-muted">
          <img
            src={productData.images[selectedImage] || "/placeholder.svg"}
            alt={productData.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-4 gap-4">
          {productData.images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`aspect-square overflow-hidden rounded-md border-2 transition-colors ${
                selectedImage === index ? "border-primary" : "border-border"
              }`}
            >
              <img
                src={image || "/placeholder.svg"}
                alt={`${productData.name} view ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-6">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge className="bg-accent text-accent-foreground">{productData.category}</Badge>
            {productData.isNew && <Badge className="bg-primary text-primary-foreground">New</Badge>}
            {productData.isSale && <Badge variant="destructive">Sale</Badge>}
          </div>

          <h1 className="text-3xl font-bold text-foreground mb-2">{productData.name}</h1>

          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(productData.rating) ? "fill-accent text-accent" : "text-muted-foreground"
                  }`}
                />
              ))}
              <span className="text-sm text-muted-foreground ml-1">
                {productData.rating} ({productData.reviews} reviews)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold text-primary">${productData.price}</span>
            {productData.originalPrice && (
              <span className="text-xl text-muted-foreground line-through">${productData.originalPrice}</span>
            )}
            {productData.isSale && (
              <Badge variant="destructive" className="text-sm">
                Save ${productData.originalPrice! - productData.price}
              </Badge>
            )}
          </div>
        </div>

        {/* Color Selection */}
        <div>
          <h3 className="font-semibold mb-3">Color: {selectedColor}</h3>
          <div className="flex gap-3">
            {productData.colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`w-12 h-12 rounded-full border-2 transition-colors ${
                  selectedColor === color ? "border-primary" : "border-border"
                } ${color === "Navy" ? "bg-blue-900" : color === "Charcoal" ? "bg-gray-800" : "bg-gray-400"}`}
                title={color}
              />
            ))}
          </div>
        </div>

        {/* Size Selection */}
        <div>
          <h3 className="font-semibold mb-3">Size</h3>
          <div className="grid grid-cols-4 gap-2">
            {productData.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`py-2 px-4 border rounded-md transition-colors ${
                  selectedSize === size
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:border-primary"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            Need help with sizing? <button className="text-primary hover:underline">Size Guide</button>
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <Button
            size="lg"
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
            disabled={!selectedSize}
          >
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>
          <Button size="lg" variant="outline" onClick={() => setIsFavorite(!isFavorite)}>
            <Heart className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
        </div>

        {/* Features */}
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="flex flex-col items-center gap-2">
                <Ruler className="h-6 w-6 text-primary" />
                <span className="text-sm font-medium">Custom Fit</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Truck className="h-6 w-6 text-primary" />
                <span className="text-sm font-medium">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Shield className="h-6 w-6 text-primary" />
                <span className="text-sm font-medium">Lifetime Guarantee</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Product Details Tabs */}
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="care">Care Guide</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-4">
            <p className="text-muted-foreground leading-relaxed">{productData.description}</p>
          </TabsContent>

          <TabsContent value="features" className="mt-4">
            <ul className="space-y-2">
              {productData.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-2 text-muted-foreground">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                  {feature}
                </li>
              ))}
            </ul>
          </TabsContent>

          <TabsContent value="care" className="mt-4">
            <div className="space-y-2 text-muted-foreground">
              <p>• Dry clean only</p>
              <p>• Store on wooden hangers</p>
              <p>• Steam to remove wrinkles</p>
              <p>• Professional pressing recommended</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
