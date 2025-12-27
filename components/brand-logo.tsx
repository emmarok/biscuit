import Link from "next/link"

interface BrandLogoProps {
  name: string
  href: string
}

export default function BrandLogo({ name, href }: BrandLogoProps) {
  return (
    <Link
      href={href}
      className="shadow-hover inline-flex items-center justify-center px-6 py-3 rounded-md bg-card cursor-pointer"
    >
      <span className="font-serif text-xl md:text-2xl font-bold text-foreground">{name}</span>
    </Link>
  )
}
