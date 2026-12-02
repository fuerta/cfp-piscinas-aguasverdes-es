import { Shell, Bird, Leaf, CheckCircle2 } from "lucide-react"
import type { Translation } from "@/lib/translations"

interface NatureSectionProps {
  t: Translation["nature"]
}

export function NatureSection({ t }: NatureSectionProps) {
  return (
    <section id="nature" className="scroll-mt-20 py-24 lg:py-32 px-6 lg:px-8">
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

        {/* Fauna Two-Column Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <article className="p-8 rounded-2xl bg-card/80 border border-border/50 space-y-4">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
              <Shell className="w-6 h-6 text-accent" strokeWidth={1.5} />
            </div>
            <h3 className="font-serif text-2xl text-foreground">{t.marineTitle}</h3>
            <p className="text-secondary-foreground/85 leading-relaxed">
              {t.marineText}
            </p>
          </article>

          <article className="p-8 rounded-2xl bg-card/80 border border-border/50 space-y-4">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
              <Bird className="w-6 h-6 text-accent" strokeWidth={1.5} />
            </div>
            <h3 className="font-serif text-2xl text-foreground">{t.coastalTitle}</h3>
            <p className="text-secondary-foreground/85 leading-relaxed">
              {t.coastalText}
            </p>
          </article>
        </div>

        {/* Responsible Visitor Code */}
        <div className="p-8 lg:p-10 rounded-2xl bg-secondary/30 border border-accent/20">
          <div className="flex items-center gap-3 mb-6">
            <Leaf className="w-6 h-6 text-accent shrink-0" strokeWidth={1.5} />
            <h3 className="font-serif text-2xl text-foreground">{t.ethicsTitle}</h3>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {t.ethicsItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-secondary-foreground/85 leading-relaxed"
              >
                <CheckCircle2
                  className="w-5 h-5 text-accent shrink-0 mt-1"
                  strokeWidth={1.5}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
