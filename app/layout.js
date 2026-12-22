import { Suspense } from 'react'
import { Inter, Cinzel } from 'next/font/google'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import GoogleAnalyticsTracker from './nopage/components/GoogleAnalyticsTracker'

import './globals.css'

import Navbar1 from "./nopage/components/navbar1"
import Navbar2 from "./nopage/components/navbar2"
import Footer from './nopage/components/footer'

import { CartProvider } from './nopage/context/CartContext'
import CartNotification from './nopage/components/CartNotification'

const inter = Inter({ subsets: ['latin'], display: 'swap' })
const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-cinzel',
})

export const metadata = {
  metadataBase: new URL('https://pilantys-jewelry.example.com'),
  title: {
    default: 'Pilantys Jewel | Fine Gold, Diamond & 925 Silver Jewelry',
    template: '%s | Pilantys Jewel',
  },
  description:
    'Discover timeless fine jewelry at Pilantys Jewel. Shop 9K, 14K, 18K gold, lab-grown diamond, and 925 silver rings, bracelets, bangles, earrings, necklaces, and pendants.',
  alternates: {
    canonical: 'https://pilantys-jewelry.example.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://pilantys-jewelry.example.com',
    siteName: 'Pilantys Jewel',
    title: 'Pilantys Jewel | Fine Gold, Diamond & 925 Silver Jewelry',
    description:
      'Discover timeless fine jewelry at Pilantys Jewel. Shop 9K, 14K, 18K gold, lab-grown diamond, and 925 silver jewelry.',
    images: [
      {
        url: '/logo1.png',
        width: 1200,
        height: 630,
        alt: 'Pilantys Jewel - Timeless Fine Jewelry',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pilantys Jewel | Fine Gold, Diamond & 925 Silver Jewelry',
    description:
      'Discover timeless fine jewelry at Pilantys Jewel. Shop gold, lab-grown diamond, and 925 silver jewelry.',
    images: ['/logo1.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`bg-[#FFF5F5] ci ${cinzel.variable}`}>
      <body className={inter.className}>

        <CartProvider>
          <div>

            {/* <Headline /> */}

            <Navbar1 />
            <Navbar2 />

            {children}

            {/* <Bottom /> */}

            <Footer />
            <CartNotification />

          </div>
        </CartProvider>

        <Suspense fallback={null}>
          <GoogleAnalyticsTracker />
        </Suspense>

        <Analytics />

      </body>
    </html>
  )
}