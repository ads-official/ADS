import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  style: ['normal', 'italic'],
})

const description =
  'Ashu Digital Services (ADS) is a high-performance creative studio and software agency in New Delhi. We combine modern web engineering, clean design systems, and rapid automation to scale digital products.'

const siteUrl = 'https://ads-official.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : siteUrl
  ),
  title: {
    default: 'Ashu Digital Services (ADS) | Web Development, UI/UX & Branding',
    template: '%s — Ashu Digital Services',
  },
  description,
  keywords: [
    'Ashu Digital Services',
    'ADS Digital Agency',
    'Ashu Digital Services New Delhi',
    'digital agency Dwarka',
    'web development agency New Delhi',
    'full stack development',
    'UI UX design',
    'AI automation agency',
    'branding studio',
    'Next.js agency',
  ],
  applicationName: 'Ashu Digital Services',
  authors: [{ name: 'Ashu Jha', url: siteUrl }],
  creator: 'Ashu Jha',
  publisher: 'Ashu Digital Services',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Ashu Digital Services',
    title: 'Ashu Digital Services | Connecting Ideas to Execution',
    description,
    url: '/',
    locale: 'en_IN',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Ashu Digital Services — Connecting Ideas to Execution',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ashu Digital Services | Connecting Ideas to Execution',
    description,
    images: ['/og.png'],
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
    icon: [
      { url: '/ashu1.png', type: 'image/png' },
      { url: '/ashu1.png', sizes: '32x32' },
    ],
    shortcut: '/ashu1.png',
    apple: '/ashu1.png',
  },
  verification: {
    google: 'nn-Y4btMcmwlfc3rlUDKr3ZwlhilJw21ICh2fMtz5PU',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#160408',
  width: 'device-width',
  initialScale: 1,
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Ashu Digital Services',
  alternateName: ['ADS', 'Ashu Digital Services (ADS)'],
  url: siteUrl,
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Ashu Digital Services',
  alternateName: ['ADS'],
  url: siteUrl,
  logo: `${siteUrl}/ashu1.png`,
  founder: {
    '@type': 'Person',
    name: 'Ashu Jha',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'New Delhi',
    addressRegion: 'Delhi',
    addressCountry: 'IN',
  },
  description,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable}`}
      data-scroll-behavior="smooth"
    >
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-TGC9Z0E6TN"
          strategy="afterInteractive"
        />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-TGC9Z0E6TN');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="antialiased bg-[#160408] text-[#f9f6f0]">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}