import Image from "next/image"
import FadeInSection from "@/components/fade-in-section"
import {
  GlobeIcon,
  TargetIcon,
  UsersIcon,
  LightbulbIcon,
  AwardIcon,
  HeartIcon,
  LeafIcon,
  CheckCircleIcon,
} from "@/components/icons"

const values = [
  { icon: UsersIcon, label: "Leadership" },
  { icon: LightbulbIcon, label: "Innovation" },
  { icon: AwardIcon, label: "Excellence" },
  { icon: CheckCircleIcon, label: "Integrity" },
  { icon: HeartIcon, label: "Passion" },
  { icon: LeafIcon, label: "Sustainability" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[40vh] md:h-[50vh]">
        <Image
          src="/biscuits-tea-cup-warm-morning-breakfast.jpg"
          alt="Biscuits with tea"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Our Story Section */}
      <FadeInSection>
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">Our Story</h1>
                <p className="font-sans text-foreground/80 leading-relaxed mb-4">
                  Since 1957, Niger Biscuit has been a pioneer in Nigeria&apos;s confectionery industry. From humble
                  beginnings, we&apos;ve grown into a household name synonymous with quality, taste, and trust.
                </p>
                <p className="font-sans text-foreground/80 leading-relaxed">
                  Our goal remains simple – to spread moments of joy through every biscuit we make.
                </p>
              </div>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden hover-zoom">
                <Image
                  src="/vintage-oxford-biscuit-tin-classic.jpg"
                  alt="Classic Oxford biscuit tin"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Vision & Mission Section */}
      <FadeInSection>
        <section className="py-16 md:py-24 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Vision Card */}
              <div className="bg-background rounded-lg p-8 border border-border flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-secondary/30 flex items-center justify-center icon-hover">
                    <GlobeIcon className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Vision</h3>
                  <p className="font-sans text-foreground/80 leading-relaxed">
                    To be West Africa&apos;s most trusted and admired biscuit and snack manufacturer – recognized for
                    quality, innovation, and integrity.
                  </p>
                </div>
              </div>

              {/* Mission Card */}
              <div className="relative rounded-lg overflow-hidden min-h-[200px]">
                <Image
                  src="/factory-worker-coffee-quality-control.jpg"
                  alt="Quality control"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-primary/70" />
                <div className="relative z-10 p-8 h-full flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-4">
                    <TargetIcon className="w-6 h-6 text-primary-foreground" />
                    <h3 className="font-serif text-2xl font-bold text-primary-foreground">Mission</h3>
                  </div>
                  <p className="font-sans text-primary-foreground/90 leading-relaxed">
                    To craft exceptional biscuits and snacks that bring joy to every home, combining authentic Nigerian
                    tastes with world-class quality.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Our Team Section */}
      <FadeInSection>
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden hover-zoom">
                <Image
                  src="/diverse-factory-team-workers-smiling-uniforms.jpg"
                  alt="Niger Biscuit team"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Our Team and Our Values
                </h2>
                <p className="font-sans text-xl text-foreground/90 mb-4">
                  At Niger Biscuit, our people are the heart of everything we do.
                </p>
                <p className="font-sans text-foreground/80 leading-relaxed">
                  We empower employees through training and growth, prioritize honesty and transparency, and create a
                  safe, inclusive workplace where pride shines through in every product we make.
                </p>
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Values Grid */}
      <FadeInSection>
        <section className="py-16 md:py-24 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {values.map((value) => (
                <div key={value.label} className="flex flex-col items-center p-4">
                  <div className="w-12 h-12 rounded-full border-2 border-secondary flex items-center justify-center mb-3 icon-hover">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="font-sans text-sm font-medium text-foreground">{value.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Factory Image Section */}
      <FadeInSection>
        <section className="relative py-24 md:py-32">
          <div className="absolute inset-0 z-0">
            <Image
              src="/large-industrial-factory-building-nigeria.jpg"
              alt="Niger Biscuit Factory"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-secondary/40" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">NIGER BISCUIT</h2>
          </div>
        </section>
      </FadeInSection>
    </div>
  )
}
