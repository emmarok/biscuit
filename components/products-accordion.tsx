"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ChevronRight } from "lucide-react"
import CustomButton from "@/components/custom-button"

interface Product {
  name: string
  variant: string
}

interface Category {
  id: string
  name: string
  tagline: string
  description: string
  image: string
  products: Product[]
}

interface ProductsAccordionProps {
  categories: Category[]
}

export default function ProductsAccordion({ categories }: ProductsAccordionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const toggleCategory = (id: string) => {
    setSelectedCategory(selectedCategory === id ? null : id)
  }

  return (
    <div className="space-y-2">
      {categories.map((category) => (
        <div key={category.id}>
          {/* Accordion Header */}
          <button
            onClick={() => toggleCategory(category.id)}
            className={`w-full flex items-center justify-between p-4 rounded-lg border transition-all duration-300 cursor-pointer ${
              selectedCategory === category.id
                ? "bg-secondary border-primary rounded-b-none"
                : "bg-card border-border hover:bg-secondary/30"
            }`}
          >
            <span className="font-sans font-medium text-foreground">{category.name}</span>
            <ChevronRight
              className={`w-5 h-5 text-foreground/60 transition-transform duration-300 ${
                selectedCategory === category.id ? "rotate-90" : ""
              }`}
            />
          </button>

          {selectedCategory === category.id && (
            <div className="bg-card border border-t-0 border-border rounded-b-lg p-6 animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Product Image */}
                <div className="relative w-full sm:w-48 h-48 rounded-lg overflow-hidden product-image-3d flex-shrink-0 cursor-pointer">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 192px"
                  />
                </div>

                {/* Product Info */}
                <div className="flex-1">
                  <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-2">{category.tagline}</h3>
                  <p className="font-sans text-foreground/80 leading-relaxed mb-6">{category.description}</p>

                  {category.products.length > 0 && (
                    <div className="flex flex-wrap gap-3">
                      {category.products.map((product) => (
                        <Link
                          key={product.name}
                          href={`/products/${product.name.toLowerCase().replace(/\s+/g, "-")}`}
                          className="hover-zoom"
                        >
                          <CustomButton variant={product.variant as "primary" | "secondary" | "accent"}>
                            <span className="flex flex-col items-center">
                              <span className="font-semibold">{product.name}</span>
                              <span className="text-xs opacity-80">View Range</span>
                            </span>
                          </CustomButton>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
