import type React from "react"
import type { Metadata } from "next"
import { Inter, Manrope } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
})

export const metadata: Metadata = {
  title: "Nariksha Pads - 100% Organic Biodegradable Sanitary Pads",
  description:
    "Eco-friendly sanitary pads made from rice straw (Parali) and bio-waste. Chemical-free, skin-friendly, and compostable in under 6 months. Made in India by rural women.",
  keywords:
    "organic sanitary pads, biodegradable pads, eco-friendly periods, parali pads, chemical-free pads, sustainable menstrual hygiene",
  authors: [{ name: "Nariksha Pads Pvt. Ltd." }],
  creator: "Nariksha Pads Pvt. Ltd.",
  publisher: "Nariksha Pads Pvt. Ltd.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://narikshapads.com",
    siteName: "Nariksha Pads",
    title: "Nariksha Pads - 100% Organic Biodegradable Sanitary Pads",
    description:
      "Eco-friendly sanitary pads made from rice straw (Parali) and bio-waste. Chemical-free, skin-friendly, and compostable in under 6 months.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nariksha Pads - Organic Biodegradable Sanitary Pads",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nariksha Pads - 100% Organic Biodegradable Sanitary Pads",
    description:
      "Eco-friendly sanitary pads made from rice straw (Parali) and bio-waste. Chemical-free, skin-friendly, and compostable in under 6 months.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Nariksha Pads Pvt. Ltd.",
              description:
                "Manufacturer of 100% organic, biodegradable sanitary pads made from rice straw (Parali) and bio-waste.",
              url: "https://narikshapads.com",
              logo: "https://narikshapads.com/logo.png",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-9079798265",
                contactType: "Customer Service",
                availableLanguage: ["English", "Hindi"],
              },
              sameAs: [
                "https://www.instagram.com/narikshapads",
                "https://www.facebook.com/narikshapads",
                "https://www.linkedin.com/company/narikshapads",
              ],
              product: {
                "@type": "Product",
                name: "Nariksha Organic Biodegradable Sanitary Pads",
                description:
                  "100% organic sanitary pads made from rice straw (Parali) and bio-waste. Chemical-free, skin-friendly, and compostable in under 6 months.",
                brand: {
                  "@type": "Brand",
                  name: "Nariksha Pads",
                },
                offers: {
                  "@type": "Offer",
                  price: "8",
                  priceCurrency: "INR",
                  availability: "https://schema.org/InStock",
                },
              },
            }),
          }}
        />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
