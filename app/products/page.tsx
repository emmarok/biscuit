import Image from "next/image"
import FadeInSection from "@/components/fade-in-section"
import ProductsAccordion from "@/components/products-accordion"

const categories = [
  {
    id: "cabin",
    name: "Cabin Biscuits",
    tagline: "The original taste of simplicity.",
    description:
      "Our Cabin biscuits are light, crisp, and mildly sweet — perfect for tea time, travel, or a quick everyday snack. A true Nigerian classic that has brought families together for generations.",
    image: "/cabin-biscuits-package-red-box.jpg",
    products: [
      { name: "Oxford Cabin", variant: "primary" },
      { name: "Oxford Cabin Extra", variant: "secondary" },
      { name: "Prince Cabin", variant: "accent" },
    ],
  },
  {
    id: "coaster",
    name: "Coaster Biscuits",
    tagline: "Golden, crunchy, and wholesome.",
    description:
      "Coaster biscuits are rich in flavor and texture, made with quality ingredients for the perfect balance between sweetness and bite. Ideal for dunking or sharing any time of day.",
    image: "/coaster-biscuits-package-golden.jpg",
    products: [
      { name: "Oxford Coaster", variant: "primary" },
      { name: "Coaster Classic", variant: "secondary" },
    ],
  },
  {
    id: "richtea",
    name: "Rich Tea Biscuits",
    tagline: "Smooth, refined, and elegantly mild.",
    description:
      "Rich Tea biscuits offer a delicate sweetness and a clean finish, pairing beautifully with tea, coffee, or milk. A timeless choice for those who enjoy subtle flavor and crisp texture.",
    image: "/rich-tea-biscuits-package-elegant.jpg",
    products: [
      { name: "Rich Tea Classic", variant: "primary" },
      { name: "Rich Tea Light", variant: "secondary" },
    ],
  },
  {
    id: "petit",
    name: "Petit Beurre",
    tagline: "Classic European-style biscuits.",
    description:
      "Petit Beurre delivers a rich, buttery aroma and golden crunch that melts gently in your mouth — a blend of sophistication and everyday indulgence.",
    image: "/petit-beurre-biscuits-buttery.jpg",
    products: [
      { name: "Petit Beurre Classic", variant: "primary" },
      { name: "Petit Beurre Honey", variant: "secondary" },
    ],
  },
  {
    id: "cracker",
    name: "Cracker Biscuits",
    tagline: "Light, crisp, and satisfyingly savory.",
    description:
      "Our crackers are baked to perfection, offering a delicious balance of texture and taste. Perfect as a base for spreads, cheese, or a quick savory break.",
    image: "/cracker-biscuits-savory.jpg",
    products: [
      { name: "Classic Crackers", variant: "primary" },
      { name: "Whole Wheat Crackers", variant: "secondary" },
    ],
  },
  {
    id: "crisp",
    name: "Crisp Sandwich Biscuits",
    tagline: "Layers of flavor, baked for delight.",
    description:
      "Crisp Sandwich Biscuits combine crunchy layers with smooth, creamy fillings — available in chocolate, vanilla, and fruity flavors. A playful treat for every mood.",
    image: "/cream-sandwich-biscuits-chocolate.jpg",
    products: [
      { name: "Chocolate Crisp", variant: "primary" },
      { name: "Vanilla Crisp", variant: "secondary" },
      { name: "Strawberry Crisp", variant: "accent" },
    ],
  },
  {
    id: "shortcake",
    name: "Shortcake Biscuits",
    tagline: "Sweet, crumbly, and full of charm.",
    description:
      "Shortcake biscuits are rich in taste and melt-in-the-mouth soft, made with just the right amount of sweetness. Perfect for a cozy snack or dessert pairing.",
    image: "/shortcake-biscuits-crumbly.jpg",
    products: [
      { name: "Classic Shortcake", variant: "primary" },
      { name: "Fruit Shortcake", variant: "secondary" },
    ],
  },
  {
    id: "digestive",
    name: "Digestive Biscuits",
    tagline: "Nutritious, hearty, and full of flavor.",
    description:
      "Our Digestive range offers a wholesome crunch with a slightly malty taste, packed with fiber and satisfaction. Ideal for health-conscious consumers seeking natural goodness.",
    image: "/digestive-biscuits-whole-wheat.jpg",
    products: [
      { name: "Original Digestive", variant: "primary" },
      { name: "Chocolate Digestive", variant: "secondary" },
    ],
  },
  {
    id: "cookies",
    name: "Cookies",
    tagline: "Soft, chewy, and irresistibly indulgent.",
    description:
      "Loaded with rich ingredients and baked to golden perfection, our cookies deliver comfort and pleasure in every bite — a modern favorite for all ages.",
    image: "/chocolate-chip-cookies-golden.jpg",
    products: [
      { name: "Choco Chip Cookies", variant: "primary" },
      { name: "Oat Raisin Cookies", variant: "secondary" },
    ],
  },
  {
    id: "cereal",
    name: "Cereal Bars",
    tagline: "Energy and taste in one bar.",
    description:
      "Our Cereal Bars combine different grains and healthy ingredients for a nutritious on-the-go snack. Designed for busy lifestyles, they provide wholesome energy with irresistible flavor.",
    image: "/cereal-bars-granola-healthy.jpg",
    products: [
      { name: "Honey Oat Bar", variant: "primary" },
      { name: "Fruit & Nut Bar", variant: "secondary" },
    ],
  },
  {
    id: "snacks",
    name: "Snacks",
    tagline: "Crunchy fun in every bite.",
    description:
      "From cheese puffs to flavored extrudates, our snack range brings exciting flavors and crispy textures to every moment — the perfect choice for kids, teens, and adults alike.",
    image: "/cheese-puffs-snacks-crunchy.jpg",
    products: [
      { name: "Cheese Puffs", variant: "primary" },
      { name: "Corn Rings", variant: "secondary" },
    ],
  },
  {
    id: "gum",
    name: "Chewing Gum",
    tagline: "Freshness that lasts.",
    description:
      "Our gums are crafted for long-lasting freshness and flavor. Whether you prefer minty cool or fruity sweetness, it's the perfect way to refresh your day after every biscuit break.",
    image: "/chewing-gum-mint-fresh.jpg",
    products: [
      { name: "Cool Mint Gum", variant: "primary" },
      { name: "Fruit Blast Gum", variant: "secondary" },
    ],
  },
]

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[40vh] md:h-[50vh]">
        <Image
          src="/various-biscuits-crackers-and-cereal-bowl-on-woode.jpg"
          alt="Our Products"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Products Section */}
      <FadeInSection>
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Our Products</h1>
              <p className="font-sans text-foreground/80 max-w-2xl mx-auto leading-relaxed">
                Discover the full world of Niger Biscuit products — from timeless classics to modern snacks. Click a
                category below to learn more and explore the brands behind each family of products.
              </p>
            </div>

            <ProductsAccordion categories={categories} />
          </div>
        </section>
      </FadeInSection>
    </div>
  )
}
