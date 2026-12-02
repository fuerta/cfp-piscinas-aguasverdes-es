import Link from "next/link"
import type { Locale, Translation } from "@/lib/translations"

const localeLinks: { code: Locale; label: string; href: string }[] = [
  { code: "es", label: "Español", href: "/" },
  { code: "en", label: "English", href: "/en/" },
  { code: "de", label: "Deutsch", href: "/de/" },
  { code: "pl", label: "Polski", href: "/pl/" },
]

interface FooterProps {
  currentLocale: Locale
  t: Translation["footer"]
}

export function Footer({ currentLocale, t }: FooterProps) {
  return (
    <footer className="py-12 lg:py-16 px-6 lg:px-8 bg-secondary/20 border-t border-border/30">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        {/* Direct Crawlable Language Links */}
        <nav
          aria-label="Languages"
          className="flex items-center justify-center flex-wrap gap-x-6 gap-y-2 text-sm"
        >
          {localeLinks.map((lang) => (
            <Link
              key={lang.code}
              href={lang.href}
              hrefLang={lang.code}
              className={
                currentLocale === lang.code
                  ? "text-accent font-medium"
                  : "text-muted-foreground hover:text-foreground transition-colors"
              }
            >
              {lang.label}
            </Link>
          ))}
        </nav>

        {/* Disclaimer */}
        <p className="text-muted-foreground text-sm leading-relaxed max-w-3xl mx-auto">
          {t.disclaimer}
        </p>

        {/* Divider */}
        <div className="w-16 h-px bg-border mx-auto" />

        {/* Copyright */}
        <p className="text-muted-foreground/60 text-xs">{t.copyright}</p>
      </div>
    </footer>
  )
}
