import type { Metadata } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CursorEffects from '@/components/CursorEffects'
import InteractiveGrid from '@/components/animations/InteractiveGrid'
import CardSpotlight from '@/components/CardSpotlight'
import { siteConfig } from '@/config/site'
import './globals.css'

const headingFont = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
})

const bodyFont = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | ${siteConfig.title}`,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  keywords: ['EDI Developer', 'Healthcare Integration', 'HIPAA', 'B2B Integration', 'Cleo', 'IBM Sterling', 'AWS Lambda'],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body>
        <CursorEffects />
        <InteractiveGrid />
        <CardSpotlight />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
