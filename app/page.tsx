import Image from "next/image"
import FadeInSection from "@/components/fade-in-section"
import CustomButton from "@/components/custom-button"
import ProductCard from "@/components/product-card"
import BrandLogo from "@/components/brand-logo"
import { WheatIcon, FactoryIcon, HeartIcon } from "@/components/icons"

const brands = [
  { name: "OXFORD", href: "/products?brand=oxford" },
  { name: "BISCAFé", href: "/products?brand=biscafe" },
  { name: "Carry Go", href: "/products?brand=carrygo" },
  { name: "RichitO", href: "/products?brand=richito" },
]

const features = [
  {
    icon: WheatIcon,
    title: "Quality Ingredients",
    description: "We source and process only the finest ingredients to deliver consistent taste and texture.",
  },
  {
    icon: FactoryIcon,
    title: "Modern Production",
    description: "Our fully automated factory uses world-class equipment for precision and efficiency.",
  },
  {
    icon: HeartIcon,
    title: "Trusted Taste",
    description:
      "Generations of Nigerians have grown up enjoying our biscuits. A tradition of trust that continues today.",
  },
]

const products = [
  {
    name: "Oxford Coaster",
    description: "The everyday classic",
    image: "/biscuit-package-coaster.jpg",
    href: "/products?product=oxford-coaster",
  },
  {
    name: "Biscafé",
    description: "Rich, indulgent flavor",
    image: "/biscafe-chocolate-biscuit-package.jpg",
    href: "/products?product=biscafe",
  },
  {
    name: "Carry Go Wafers",
    description: "Energy on the move",
    image: "/wafer-biscuit-package-orange.jpg",
    href: "/products?product=carrygo",
  },
  {
    name: "Crunch'n Cream",
    description: "Creamy sandwich delight",
    image: "/cream-sandwich-biscuit-package.jpg",
    href: "/products?product=crunch-cream",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/biscuits-milk-splash-warm-beige-background.jpg"
            alt="Delicious biscuits with milk splash"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-transparent" />
        </div>

        <FadeInSection className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-xl">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Crafting Nigeria&apos;s Favourite Biscuits Since 1957
            </h1>
            <p className="mt-6 font-sans text-lg text-foreground/80 leading-relaxed">
              For more than six decades, Niger Biscuit has been delighting families across Nigeria with high-quality
              biscuits, wafers, and snacks made with care, passion, and innovation.
            </p>
            <div className="mt-8">
              <CustomButton href="/products" variant="solid">
                Explore Our Products
              </CustomButton>
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* Brand Logos Section */}
      <FadeInSection>
        <section className="py-12 bg-card border-y border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
              {brands.map((brand) => (
                <BrandLogo key={brand.name} name={brand.name} href={brand.href} />
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Why Choose Us Section */}
      <FadeInSection>
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
              Why Choose Niger Biscuit
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature) => (
                <div key={feature.title} className="text-center p-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/30 mb-4 icon-hover">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                  <p className="font-sans text-foreground/70 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Featured Products Section */}
      <FadeInSection>
        <section className="py-16 md:py-24 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
              Featured Products
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {products.map((product) => (
                <ProductCard key={product.name} {...product} />
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Loved by Millions Section */}
      <FadeInSection>
        <section className="relative py-24 md:py-32">
          <div className="absolute inset-0 z-0">
            <Image
              src="/african-woman-enjoying-biscuit-smiling-warm-tones.jpg"
              alt="Woman enjoying Niger Biscuit"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/40" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground max-w-md leading-tight">
              Loved by millions across Nigeria
            </h2>
          </div>
        </section>
      </FadeInSection>
    </div>
  )
}
