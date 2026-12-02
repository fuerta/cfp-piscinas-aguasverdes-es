import Image from "next/image"
import { ChevronDown } from "lucide-react"
import type { Translation } from "@/lib/translations"

interface HeroSectionProps {
  t: Translation["hero"]
}

export function HeroSection({ t }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden pt-24 pb-10">
      {/* Background Image */}
      <Image
        src="/images/hero-aguas-verdes.jpg"
        alt={t.altImage}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/75 via-background/55 to-background/95" />

      {/* Top Spacer */}
      <div className="relative z-10" />

      {/* Center Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto my-auto py-12">
        <p className="inline-block text-xs sm:text-sm uppercase tracking-[0.25em] text-accent mb-6 px-4 py-1.5 rounded-full bg-background/50 backdrop-blur-sm border border-accent/25">
          {t.eyebrow}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-medium tracking-tight text-foreground mb-6 text-balance">
          {t.title}
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-secondary-foreground/90 font-light italic max-w-3xl mx-auto text-balance">
          {t.subtitle}
        </p>
      </div>

      {/* Bottom Quick-Facts Strip & Scroll Indicator */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 space-y-8">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-5 sm:p-6 rounded-2xl bg-card/75 backdrop-blur-md border border-border/50">
          {t.stats.map((stat) => (
            <div key={stat.label} className="text-center px-2">
              <dt className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
                {stat.label}
              </dt>
              <dd className="text-sm sm:text-base font-medium text-foreground">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="flex justify-center">
          <a
            href="#intro"
            className="inline-flex flex-col items-center gap-2 text-muted-foreground hover:text-accent transition-colors group"
            aria-label={t.scroll}
          >
            <span className="text-xs tracking-[0.3em] uppercase">{t.scroll}</span>
            <ChevronDown className="w-5 h-5 animate-bounce group-hover:text-accent" />
          </a>
        </div>
      </div>
    </section>
  )
}
