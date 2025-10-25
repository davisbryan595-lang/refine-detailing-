import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/navbar"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Refined Mobile Detailing | Premium Auto Detailing in Van Nuys, CA",
  description:
    "Professional interior & exterior auto detailing in Van Nuys, CA. Ceramic coating, maintenance packages, and mobile detailing near you. Call (818) 606-7252.",
  keywords: "Van Nuys mobile detailing, ceramic coating CA, mobile car wash, detailing near me",
  openGraph: {
    title: "Refined Mobile Detailing | Premium Auto Detailing in Van Nuys, CA",
    description:
      "Professional interior & exterior auto detailing in Van Nuys, CA. Ceramic coating, maintenance packages, and mobile detailing near you.",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Refined Mobile Detailing",
              image:
                "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/refined-tnCmTXAM37qNpxOa3DaBvqJzgOyU7Q.jpg",
              description: "Premium mobile auto detailing service in Van Nuys, CA",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Van Nuys",
                addressRegion: "CA",
                postalCode: "91401",
                addressCountry: "US",
              },
              telephone: "(818) 606-7252",
              url: "https://refined-detailing.com",
              sameAs: "https://www.facebook.com/profile.php?id=61557708962177",
              areaServed: {
                "@type": "Circle",
                geoMidpoint: {
                  "@type": "GeoCoordinates",
                  latitude: "34.1899",
                  longitude: "-118.4514",
                },
                geoRadius: "32.19",
              },
            }),
          }}
        />
      </head>
      <body className={`font-sans antialiased dark`}>
        <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark">
          <Navbar />
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
