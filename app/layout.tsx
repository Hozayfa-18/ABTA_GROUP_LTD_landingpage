import type { Metadata } from 'next'
import { Playfair_Display, Source_Sans_3, IBM_Plex_Mono } from 'next/font/google'
import { LanguageProvider } from '@/lib/LanguageContext'
import { HtmlLangSync } from '@/components/layout/HtmlLangSync'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  preload: false,
})

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-source-sans',
  display: 'swap',
  preload: false,
})

const ibmMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-mono',
  display: 'swap',
  preload: false,
})

export const metadata: Metadata = {
  title: 'ABTA Group Ltd — Education for Ambitious Learners',
  description:
    'Professional diplomas, short courses, and mentorship programmes designed to transform ambitious learners into confident professionals.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body
        className={`${playfair.variable} ${sourceSans.variable} ${ibmMono.variable} antialiased`}
      >
        <LanguageProvider>
          <HtmlLangSync />
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
