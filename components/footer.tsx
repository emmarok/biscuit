import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif text-xl font-bold mb-4">NIGER BISCUIT</h3>
            <p className="font-sans text-sm opacity-80">Crafting Nigeria&apos;s favourite biscuits since 1957.</p>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/" className="font-sans text-sm opacity-80 hover:opacity-100 transition-opacity">
                Home
              </Link>
              <Link href="/about" className="font-sans text-sm opacity-80 hover:opacity-100 transition-opacity">
                About Us
              </Link>
              <Link href="/products" className="font-sans text-sm opacity-80 hover:opacity-100 transition-opacity">
                Products
              </Link>
              <Link href="/contact" className="font-sans text-sm opacity-80 hover:opacity-100 transition-opacity">
                Contact Us
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Contact Info</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span className="font-sans text-sm opacity-80">info@nigerbiscuit.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span className="font-sans text-sm opacity-80">+234 701 234 5678</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-1" />
                <span className="font-sans text-sm opacity-80">
                  Sagamu Industrial Estate,
                  <br />
                  Ogun State, Nigeria
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-primary-foreground/20 text-center">
          <p className="font-sans text-sm opacity-60">
            © {new Date().getFullYear()} Niger Biscuit Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
