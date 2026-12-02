import type { Metadata } from "next"
import { translations, type Locale } from "@/lib/translations"

export const SITE_URL = "https://piscinas.aguasverdes.es"

export const LOCALE_PATHS: Record<Locale, string> = {
  es: "/",
  en: "/en/",
  de: "/de/",
  pl: "/pl/",
}

const ALL_OG_LOCALES = ["es_ES", "en_GB", "de_DE", "pl_PL"] as const

export function getLocaleUrl(locale: Locale): string {
  return `${SITE_URL}${LOCALE_PATHS[locale]}`
}

export function buildMetadata(locale: Locale): Metadata {
  const t = translations[locale]
  const canonicalUrl = getLocaleUrl(locale)

  return {
    title: t.seo.title,
    description: t.seo.description,
    keywords: t.seo.keywords,
    authors: [{ name: "My Fuerta Ltd." }],
    alternates: {
      canonical: canonicalUrl,
      languages: {
        es: getLocaleUrl("es"),
        en: getLocaleUrl("en"),
        de: getLocaleUrl("de"),
        pl: getLocaleUrl("pl"),
        "x-default": getLocaleUrl("es"),
      },
    },
    openGraph: {
      title: t.seo.title,
      description: t.seo.description,
      url: canonicalUrl,
      siteName: "Piscinas Naturales de Aguas Verdes",
      type: "website",
      locale: t.seo.ogLocale,
      alternateLocale: ALL_OG_LOCALES.filter((l) => l !== t.seo.ogLocale),
      images: [
        {
          url: `${SITE_URL}/images/hero-aguas-verdes.jpg`,
          width: 2560,
          height: 861,
          alt: t.hero.altImage,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.seo.title,
      description: t.seo.description,
      images: [`${SITE_URL}/images/hero-aguas-verdes.jpg`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  }
}

export function buildJsonLd(locale: Locale) {
  const t = translations[locale]
  const pageUrl = getLocaleUrl(locale)

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["TouristAttraction", "BodyOfWater"],
        "@id": `${SITE_URL}/#attraction`,
        name: t.hero.title,
        alternateName: [
          "Piscinas Naturales de Aguas Verdes",
          "Charco de los Peñascos",
          "Aguas Verdes Natural Pools",
          "Playa del Valle Natural Pools",
        ],
        description: t.seo.description,
        url: pageUrl,
        inLanguage: locale,
        image: `${SITE_URL}/images/hero-aguas-verdes.jpg`,
        isAccessibleForFree: true,
        publicAccess: true,
        geo: {
          "@type": "GeoCoordinates",
          latitude: 28.486234,
          longitude: -14.094845,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Playa del Valle, Aguas Verdes",
          addressLocality: "Betancuria",
          addressRegion: "Las Palmas, Islas Canarias",
          postalCode: "35637",
          addressCountry: "ES",
        },
        containedInPlace: {
          "@type": "AdministrativeArea",
          name: "Parque Rural de Betancuria, Fuerteventura",
        },
        touristType: [
          "Nature Tourism",
          "Coastal Hiking",
          "Landscape Photography",
          "Geotourism",
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: t.seo.title,
        description: t.seo.description,
        inLanguage: locale,
        about: {
          "@id": `${SITE_URL}/#attraction`,
        },
        publisher: {
          "@type": "Organization",
          name: "My Fuerta Ltd.",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage: locale,
        mainEntity: t.faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  }
}
