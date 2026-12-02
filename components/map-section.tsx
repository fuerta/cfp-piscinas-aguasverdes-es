import { Car, Navigation } from "lucide-react"
import type { Translation } from "@/lib/translations"

interface MapSectionProps {
  t: Translation["map"]
}

export function MapSection({ t }: MapSectionProps) {
  return (
    <section
      id="access"
      className="scroll-mt-20 py-24 lg:py-32 px-6 lg:px-8 bg-secondary/30"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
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

        {/* Step-by-Step Route */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <Navigation className="w-5 h-5 text-accent shrink-0" strokeWidth={1.5} />
            <h3 className="font-serif text-2xl text-foreground">{t.stepsTitle}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.steps.map((step) => (
              <div
                key={step.title}
                className="p-6 rounded-xl bg-card/80 border border-border/50 space-y-3"
              >
                <h4 className="font-serif text-lg text-foreground">{step.title}</h4>
                <p className="text-sm sm:text-base text-secondary-foreground/80 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Google Maps Embed */}
        <div className="relative aspect-[16/9] lg:aspect-[21/9] w-full rounded-2xl overflow-hidden bg-secondary/50 border border-border/50">
          <iframe
            title={t.title}
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d671.014186440514!2d-14.094845175622387!3d28.48623429830461!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc47bb2a67d30dc5%3A0xa67851ba1938a873!2sAguas%20Verdes!5e0!3m2!1sen!2suk!4v1774200769017!5m2!1sen!2suk"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Location Details */}
        <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center p-6 rounded-xl bg-card/60 border border-border/40">
          <div>
            <dt className="text-muted-foreground text-xs uppercase tracking-wider mb-1">
              {t.municipality}
            </dt>
            <dd className="text-foreground font-medium">{t.municipalityValue}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-xs uppercase tracking-wider mb-1">
              {t.coordinates}
            </dt>
            <dd className="text-foreground font-medium">{t.coordinatesValue}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-xs uppercase tracking-wider mb-1">
              {t.roadType}
            </dt>
            <dd className="text-foreground font-medium">{t.roadTypeValue}</dd>
          </div>
        </dl>

        {/* Driving Distances */}
        <div className="mt-14">
          <div className="flex items-center gap-3 mb-6">
            <Car className="w-5 h-5 text-accent shrink-0" strokeWidth={1.5} />
            <h3 className="font-serif text-2xl text-foreground">
              {t.distancesTitle}
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {t.distances.map((item) => (
              <div
                key={item.from}
                className="p-4 rounded-xl bg-card/70 border border-border/40"
              >
                <p className="text-sm font-medium text-foreground mb-1">
                  {item.from}
                </p>
                <p className="text-accent font-medium text-sm mb-1">{item.time}</p>
                <p className="text-xs text-muted-foreground">{item.route}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
