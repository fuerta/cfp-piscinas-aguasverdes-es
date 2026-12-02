import { ChevronDown } from "lucide-react"
import type { Translation } from "@/lib/translations"

interface FaqSectionProps {
  t: Translation["faq"]
}

export function FaqSection({ t }: FaqSectionProps) {
  return (
    <section
      id="faq"
      className="scroll-mt-20 py-24 lg:py-32 px-6 lg:px-8 bg-secondary/30"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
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

        {/* Native Accessible Accordions */}
        <div className="space-y-4">
          {t.items.map((item, index) => (
            <details
              key={item.question}
              open={index === 0}
              className="group rounded-xl bg-card/80 border border-border/50 open:border-accent/30 transition-colors"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden p-6 font-serif text-lg sm:text-xl text-foreground select-none">
                <span>{item.question}</span>
                <ChevronDown
                  className="w-5 h-5 text-accent shrink-0 transition-transform duration-200 group-open:rotate-180"
                  strokeWidth={1.5}
                />
              </summary>
              <div className="px-6 pb-6 pt-4 text-secondary-foreground/85 leading-relaxed border-t border-border/30">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
