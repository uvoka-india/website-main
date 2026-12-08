import type React from "react"
import type { Metadata } from "next"
import Script from "next/script"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/react"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { JsonLd, organizationJsonLd } from "@/components/StructuredData"
import { SITE_URL } from "@/lib/site"
import CallToggle from "@/components/CallToggle"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "UVOKA - LinkedIn Personal Branding Agency",
  description: "We help founders, executives and companies build LinkedIn presences that lead, influence, and last. Transform your personal brand with strategic LinkedIn growth.",
  keywords: ["LinkedIn Personal Branding", "LinkedIn Growth", "Personal Branding Agency", "LinkedIn Marketing", "Social Media Strategy", "Professional Branding"],
  authors: [{ name: "UVOKA Team" }],
  creator: "UVOKA",
  publisher: "UVOKA",
  generator: 'Next.js',
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
    types: {
      'text/markdown': '/index.md',
      'text/plain': '/llms.txt',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'UVOKA',
    title: 'UVOKA - LinkedIn Personal Branding Agency',
    description: 'We help founders, executives and companies build LinkedIn presences that lead, influence, and last. Transform your personal brand with strategic LinkedIn growth.',
    images: [
      {
        url: '/homepage.png',
        width: 1200,
        height: 630,
        alt: 'UVOKA - LinkedIn Personal Branding Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@uvoka',
    creator: '@uvoka',
    title: 'UVOKA - LinkedIn Personal Branding Agency',
    description: 'We help founders, executives and companies build LinkedIn presences that lead, influence, and last.',
    images: ['/homepage.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <JsonLd data={organizationJsonLd()} />
        {/* Google Analytics - gtag.js */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-D1YGWBHKNP"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-D1YGWBHKNP');
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          {children}
          <CallToggle />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
