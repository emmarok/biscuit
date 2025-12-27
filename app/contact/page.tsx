import Image from "next/image"
import FadeInSection from "@/components/fade-in-section"
import CustomButton from "@/components/custom-button"
import ContactForm from "@/components/contact-form"
import { Mail, Phone } from "lucide-react"
import { TruckIcon, HandshakeIcon, BuildingIcon, GlobeIcon } from "@/components/icons"

const distributorIcons = [
  { icon: GlobeIcon, label: "Africa" },
  { icon: TruckIcon, label: "Delivery" },
  { icon: BuildingIcon, label: "Retail" },
  { icon: HandshakeIcon, label: "Partners" },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/smiling-factory-worker-hairnet-white-coat-african.jpg"
            alt="Contact Us"
            fill
            className="object-cover object-top"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Contact Us</h1>
          <p className="font-sans text-lg text-foreground/80 mb-8">We&apos;d love to hear from you.</p>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-primary" />
              <span className="font-sans text-foreground">info@nigerbiscuit.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary" />
              <span className="font-sans text-foreground">+234 701 234 5678</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <FadeInSection>
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Address Info */}
              <div>
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">Factory & Head Office</h2>
                <div className="space-y-2 mb-6">
                  <p className="font-sans font-semibold text-foreground">Niger Biscuit Ltd.</p>
                  <p className="font-sans text-foreground/80">Sagamu Industrial Estate,</p>
                  <p className="font-sans text-foreground/80">Ogun State, Nigeria</p>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary" />
                    <span className="font-sans text-foreground">+234 701 234 5678</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary" />
                    <span className="font-sans text-foreground">info@nigerbiscuit.com</span>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <ContactForm />
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Careers Section */}
      <FadeInSection>
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-4">Careers</h2>
                <p className="font-sans text-lg text-foreground/90 mb-4">
                  Join a company built on tradition, teamwork, and innovation.
                </p>
                <p className="font-sans text-foreground/80 leading-relaxed mb-6">
                  At Niger Biscuit, our people are our greatest ingredient. We invest in training, growth, and a safe,
                  inclusive workplace that empowers every employee to succeed.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden mb-6 hover-zoom">
                  <Image
                    src="/three-smiling-factory-workers-uniforms-hairnets.jpg"
                    alt="Niger Biscuit team members"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <CustomButton href="/careers" variant="primary">
                  View Opportunities
                </CustomButton>
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Distributors Section */}
      <FadeInSection>
        <section className="py-16 md:py-24 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-4">Distributors</h2>
                <p className="font-sans text-foreground/80 leading-relaxed mb-6">
                  We work with a strong network of partners across Nigeria to bring our products closer to every
                  consumer.
                </p>
                <CustomButton href="/distributors" variant="primary">
                  Become a Distributor
                </CustomButton>
              </div>
              <div className="flex justify-center gap-6 md:gap-8">
                {distributorIcons.map((item) => (
                  <div key={item.label} className="flex flex-col items-center">
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-primary/30 flex items-center justify-center icon-hover">
                      <item.icon className="w-7 h-7 md:w-8 md:h-8 text-primary" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>
    </div>
  )
}
