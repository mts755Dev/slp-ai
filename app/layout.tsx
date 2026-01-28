import type { Metadata } from 'next'
import { Toaster } from '@/components/ui/toaster'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://slp.ca'),
  title: 'SLP | Canada\'s Premier Business Listing Platform',
  description: 'Sell your business with confidence. AI-powered listings, deal readiness scoring, and secure buyer connections on Canada\'s leading business marketplace.',
  keywords: 'sell business, business for sale, buy business, business broker, Canada business marketplace',
  openGraph: {
    title: 'SLP | Canada\'s Premier Business Listing Platform',
    description: 'Sell your business with confidence on Canada\'s leading marketplace.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  )
}
