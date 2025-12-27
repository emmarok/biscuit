import Image from "next/image"
import Link from "next/link"

interface ProductCardProps {
  name: string
  description: string
  image: string
  href: string
}

export default function ProductCard({ name, description, image, href }: ProductCardProps) {
  return (
    <Link href={href} className="group block">
      <div className="rounded-lg overflow-hidden bg-card p-4 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <div className="relative aspect-square mb-4 overflow-hidden rounded-md product-image-3d">
          <Image
            src={image || "/placeholder.svg"}
            alt={name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        </div>
        <h3 className="font-serif text-lg font-semibold text-foreground text-center">{name}</h3>
        <p className="font-sans text-sm text-muted-foreground text-center mt-1">{description}</p>
      </div>
    </Link>
  )
}
