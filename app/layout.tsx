import type { Metadata } from "next"
import "@fontsource-variable/outfit"
import "@fontsource-variable/manrope"
import "./globals.css"
import { SmoothScrollProvider } from "@/lib/smooth-scroll"
import { GoogleAnalytics } from "@/components/google-analytics"
import { Navigation } from "@/components/navigation"
import { AvailabilityBar } from "@/components/availability-bar"
import { Footer } from "@/components/footer"
import { StickyMobileCTA } from "@/components/sticky-mobile-cta"
import { OrderFormProvider } from "@/components/order-form-context"
import { Toaster } from "@/components/ui/sonner"
import { organizationSchema, websiteSchema } from "@/lib/schema-data"

export const metadata: Metadata = {
  metadataBase: new URL("https://metroconet.com"),
  title: "Metronet Internet | Order Today – First Month FREE",
  applicationName: "Order Metronet",
  description:
    "Order Metronet fiber internet online. Choose speeds up to 2 Gig, unlimited data and no annual contract. Get your first month FREE on eligible new service.",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Metronet internet plans and pricing" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <GoogleAnalytics />
        <SmoothScrollProvider>
          <OrderFormProvider>
            <div className="grain-overlay" aria-hidden="true" />
            <Navigation />
            <AvailabilityBar />
            <main className="min-h-screen pb-16 lg:pb-0">{children}</main>
            <Footer />
            <StickyMobileCTA />
            <Toaster />
          </OrderFormProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
