import type { Metadata } from "next"
import { PageTemplate } from "@/components/page-template"
import { buildMetadata } from "@/lib/seo"
import { translations } from "@/lib/translations"

export const metadata: Metadata = buildMetadata("es")

export default function HomePage() {
  return <PageTemplate locale="es" t={translations.es} />
}
