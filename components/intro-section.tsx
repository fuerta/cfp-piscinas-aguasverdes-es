import { Compass, Layers, Sparkles } from "lucide-react"
import type { Translation } from "@/lib/translations"

const highlightIcons = [Compass, Layers, Sparkles]

interface IntroSectionProps {
  t: Translation["intro"]
}

export function IntroSection({ t }: IntroSectionProps) {
  return (
    <section id="intro" className="scroll-mt-20 py-24 lg:py-32 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-accent mb-4">
            {t.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6 text-balance">
            {t.title}
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
            {t.lead}
          </p>
        </div>

        {/* Two Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-16 lg:mb-20">
          <div className="space-y-6">
            <p
              className="text-lg leading-relaxed text-secondary-foreground/90"
              dangerouslySetInnerHTML={{ __html: t.p1 }}
            />
            <p
              className="text-lg leading-relaxed text-secondary-foreground/90"
              dangerouslySetInnerHTML={{ __html: t.p2 }}
            />
          </div>

          <div className="space-y-6">
            <p
              className="text-lg leading-relaxed text-secondary-foreground/90"
              dangerouslySetInnerHTML={{ __html: t.p3 }}
            />
            <p
              className="text-lg leading-relaxed text-secondary-foreground/90"
              dangerouslySetInnerHTML={{ __html: t.p4 }}
            />
          </div>
        </div>

        {/* Highlights Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 pt-12 border-t border-border/40">
          {t.highlights.map((item, index) => {
            const Icon = highlightIcons[index] || Compass
            return (
              <div
                key={item.title}
                className="p-6 rounded-xl bg-secondary/25 border border-border/40"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Icon className="w-5 h-5 text-accent shrink-0" strokeWidth={1.5} />
                  <h3 className="font-serif text-xl text-foreground">{item.title}</h3>
                </div>
                <p className="text-secondary-foreground/80 text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
