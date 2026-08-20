import type { Metadata, Viewport } from "next"
import { Inter, Sora } from "next/font/google"
import type { ReactNode } from "react"
import { LanguageProvider } from "@/lib/i18n"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL("https://kaizenapparelsourcing.com"),
  title: {
    default: "Kaizen Apparel Sourcing | Garments Buying House in Bangladesh",
    template: "%s | Kaizen Apparel Sourcing",
  },
  description:
    "Kaizen Apparel Sourcing is a Bangladesh-based garments buying house offering direct factory stock lots, RMG overstock, and fresh production orders for global buyers in the USA, Europe, and the Middle East.",
  keywords: [
    "garments buying house Bangladesh",
    "apparel sourcing Bangladesh",
    "ready made garments stock",
    "RMG stock Bangladesh",
    "apparel overstock wholesale",
    "bulk clothing supplier",
    "garments stock lots",
    "surplus clothing Bangladesh",
    "fresh production orders",
  ],
  authors: [{ name: "Kaizen Apparel Sourcing" }],
  openGraph: {
    type: "website",
    title: "Kaizen Apparel Sourcing | Garments Buying House in Bangladesh",
    description:
      "Direct factory stock lots and fresh production orders from Bangladesh for global apparel buyers.",
    siteName: "Kaizen Apparel Sourcing",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaizen Apparel Sourcing",
    description: "Global apparel sourcing from Bangladesh — stock lots & fresh production orders.",
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: "#0b1424",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`bg-background ${inter.variable} ${sora.variable}`}>
      <body className="font-sans antialiased">
        <LanguageProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <WhatsAppFloat />
        </LanguageProvider>
      </body>
    </html>
  )
}
