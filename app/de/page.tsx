import type { Metadata } from "next"
import { PageTemplate } from "@/components/page-template"
import { buildMetadata } from "@/lib/seo"
import { translations } from "@/lib/translations"

export const metadata: Metadata = buildMetadata("de")

export default function GermanPage() {
  return <PageTemplate locale="de" t={translations.de} />
}
