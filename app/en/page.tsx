import type { Metadata } from "next"
import { PageTemplate } from "@/components/page-template"
import { buildMetadata } from "@/lib/seo"
import { translations } from "@/lib/translations"

export const metadata: Metadata = buildMetadata("en")

export default function EnglishPage() {
  return <PageTemplate locale="en" t={translations.en} />
}
