import type { Metadata, Viewport } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import "./globals.css"

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
})

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
})

const siteUrl = "https://technoiditsolutions.com"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Technoid IT Solutions | Engineering Studio",
    template: "%s | Technoid",
  },
  description:
    "Technoid is an engineering studio building secure, intelligent digital platforms — cloud, security, product engineering, and data. Engineered, not templated.",
  keywords: [
    "Technoid",
    "engineering studio",
    "cloud infrastructure",
    "zero-trust security",
    "product engineering",
    "data engineering",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Technoid IT Solutions",
    title: "Technoid IT Solutions | Engineering Studio",
    description:
      "Secure, intelligent digital platforms — engineered, not templated.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Technoid IT Solutions | Engineering Studio",
    description: "Secure, intelligent digital platforms — engineered, not templated.",
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0d12" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`dark ${bodyFont.variable} ${displayFont.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen overflow-x-hidden bg-background text-foreground antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-small focus:font-medium focus:text-primary-foreground"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}