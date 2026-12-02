import type { Metadata } from "next"
import { PageTemplate } from "@/components/page-template"
import { buildMetadata } from "@/lib/seo"
import { translations } from "@/lib/translations"

export const metadata: Metadata = buildMetadata("pl")

export default function PolishPage() {
  return <PageTemplate locale="pl" t={translations.pl} />
}
