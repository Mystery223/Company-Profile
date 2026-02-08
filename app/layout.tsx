import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'AG PROJECT - Freelance Hub Platform',
  description: 'Professional freelance hub platform for connecting clients with talented freelancers',
  keywords: [
    'freelance',
    'platform',
    'hiring',
    'projects',
    'developers',
    'designers',
  ],
  authors: [{ name: 'AG PROJECT' }],
  creator: 'AG PROJECT',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://agproject.com',
    title: 'AG PROJECT - Freelance Hub',
    description: 'Connect with talented freelancers',
    images: [
      {
        url: 'https://agproject.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AG PROJECT',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AG PROJECT - Freelance Hub',
    description: 'Connect with talented freelancers',
    creator: '@agproject',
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
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#a855f7" />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  )
}
