"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"

const categories = [
  { id: "business", label: "Business Suits", count: 24 },
  { id: "formal", label: "Formal Wear", count: 18 },
  { id: "casual", label: "Casual Blazers", count: 15 },
  { id: "wedding", label: "Wedding Attire", count: 12 },
  { id: "accessories", label: "Accessories", count: 8 },
]

const fabrics = [
  { id: "wool", label: "Wool", count: 32 },
  { id: "cotton", label: "Cotton", count: 18 },
  { id: "linen", label: "Linen", count: 12 },
  { id: "silk", label: "Silk", count: 8 },
  { id: "cashmere", label: "Cashmere", count: 6 },
]

const colors = [
  { id: "navy", label: "Navy", color: "bg-blue-900" },
  { id: "charcoal", label: "Charcoal", color: "bg-gray-800" },
  { id: "black", label: "Black", color: "bg-black" },
  { id: "brown", label: "Brown", color: "bg-amber-800" },
  { id: "gray", label: "Gray", color: "bg-gray-500" },
]

export function ProductFilters() {
  const [priceRange, setPriceRange] = useState([800, 3000])

  return (
    <div className="space-y-6">
      {/* Categories */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-card-foreground">Categories</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox id={category.id} />
                <label htmlFor={category.id} className="text-sm font-medium text-muted-foreground cursor-pointer">
                  {category.label}
                </label>
              </div>
              <span className="text-xs text-muted-foreground">({category.count})</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Price Range */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-card-foreground">Price Range</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Slider
              value={priceRange}
              onValueChange={setPriceRange}
              max={5000}
              min={500}
              step={100}
              className="w-full"
            />
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Fabrics */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-card-foreground">Fabric</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {fabrics.map((fabric) => (
            <div key={fabric.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox id={fabric.id} />
                <label htmlFor={fabric.id} className="text-sm font-medium text-muted-foreground cursor-pointer">
                  {fabric.label}
                </label>
              </div>
              <span className="text-xs text-muted-foreground">({fabric.count})</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Colors */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-card-foreground">Colors</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 gap-2">
            {colors.map((color) => (
              <button
                key={color.id}
                className={`w-8 h-8 rounded-full border-2 border-border hover:border-primary transition-colors ${color.color}`}
                title={color.label}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Clear Filters */}
      <Button variant="outline" className="w-full bg-transparent">
        Clear All Filters
      </Button>
    </div>
  )
}
