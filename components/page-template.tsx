import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { IntroSection } from "@/components/intro-section"
import { InfoCardsSection } from "@/components/info-cards-section"
import { NatureSection } from "@/components/nature-section"
import { MapSection } from "@/components/map-section"
import { SurroundingsSection } from "@/components/surroundings-section"
import { FaqSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"
import { buildJsonLd } from "@/lib/seo"
import type { Locale, Translation } from "@/lib/translations"

interface PageTemplateProps {
  locale: Locale
  t: Translation
}

export function PageTemplate({ locale, t }: PageTemplateProps) {
  const jsonLd = buildJsonLd(locale)

  return (
    <div lang={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header currentLocale={locale} t={t.header} />
      <main>
        <HeroSection t={t.hero} />
        <IntroSection t={t.intro} />
        <InfoCardsSection t={t.info} />
        <NatureSection t={t.nature} />
        <MapSection t={t.map} />
        <SurroundingsSection t={t.surroundings} />
        <FaqSection t={t.faq} />
      </main>
      <Footer currentLocale={locale} t={t.footer} />
    </div>
  )
}
