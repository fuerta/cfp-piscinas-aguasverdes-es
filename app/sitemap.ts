import type { MetadataRoute } from "next"
import { getLocaleUrl } from "@/lib/seo"
import type { Locale } from "@/lib/translations"

export const dynamic = "force-static"

const LOCALES: Locale[] = ["es", "en", "de", "pl"]

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    es: getLocaleUrl("es"),
    en: getLocaleUrl("en"),
    de: getLocaleUrl("de"),
    pl: getLocaleUrl("pl"),
    "x-default": getLocaleUrl("es"),
  }

  return LOCALES.map((locale) => ({
    url: getLocaleUrl(locale),
    lastModified: new Date("2026-12-02"),
    changeFrequency: "monthly",
    priority: locale === "es" ? 1.0 : 0.9,
    alternates: {
      languages,
    },
  }))
}
