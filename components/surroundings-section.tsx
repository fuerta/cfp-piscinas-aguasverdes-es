import { MapPin } from "lucide-react"
import type { Translation } from "@/lib/translations"

interface SurroundingsSectionProps {
  t: Translation["surroundings"]
}

export function SurroundingsSection({ t }: SurroundingsSectionProps) {
  return (
    <section
      id="surroundings"
      className="scroll-mt-20 py-24 lg:py-32 px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-accent mb-4">
            {t.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl mb-6 text-foreground text-balance">
            {t.title}
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Nearby Attractions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {t.places.map((place) => (
            <article
              key={place.name}
              className="p-7 rounded-2xl bg-card/80 border border-border/50 space-y-3"
            >
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <h3 className="font-serif text-2xl text-foreground">
                  {place.name}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-accent">
                  <MapPin className="w-3.5 h-3.5" strokeWidth={1.75} />
                  {place.distance}
                </span>
              </div>
              <p className="text-secondary-foreground/80 leading-relaxed">
                {place.description}
              </p>
            </article>
          ))}
        </div>

        {/* Discreet Editorial Overnight Note */}
        <div className="mt-16 pt-10 border-t border-border/40 max-w-3xl mx-auto text-center">
          <h3 className="font-serif text-xl text-foreground/90 mb-3">
            {t.stayNote.title}
          </h3>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            {t.stayNote.beforeLink}
            <a
              href="https://aguasverdes.es/alojamientos"
              rel="noopener"
              className="text-secondary-foreground underline decoration-accent/50 underline-offset-4 hover:text-accent hover:decoration-accent transition-colors"
            >
              {t.stayNote.linkText}
            </a>
            {t.stayNote.afterLink}
          </p>
        </div>
      </div>
    </section>
  )
}
