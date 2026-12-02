import type { Metadata, Viewport } from "next"
import { Playfair_Display } from "next/font/google"
import { SITE_URL, buildMetadata } from "@/lib/seo"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...buildMetadata("es"),
}

export const viewport: Viewport = {
  themeColor: "#1a1a2e",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={playfair.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
