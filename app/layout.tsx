import { Ask } from '@/components/ask'
import './ask.css'
import type { Metadata } from 'next'
import Script from 'next/script'
import { Inter, IBM_Plex_Mono, Instrument_Serif } from 'next/font/google'
import './globals.css'
import './folio.css'
import './pages.css'
import './cases.css'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { StructuredData } from '@/components/structured-data'
import { SEO_METADATA, SITE_CONFIG } from '@/lib/portfolio-content'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'],
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  weight: ['400'],
  style: ['normal', 'italic'],
})

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SEO_METADATA.home.title,
  url: SITE_CONFIG.origin,
  description: SEO_METADATA.home.description,
  author: {
    '@type': 'Person',
    name: SITE_CONFIG.name,
  },
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE_CONFIG.name,
  jobTitle: SITE_CONFIG.role,
  url: SITE_CONFIG.origin,
  email: SITE_CONFIG.mailto,
  sameAs: [SITE_CONFIG.linkedinUrl],
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.origin),
  title: {
    default: SEO_METADATA.home.title,
    template: '%s',
  },
  description: SEO_METADATA.home.description,
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.origin }],
  creator: SITE_CONFIG.name,
  alternates: {
    canonical: SITE_CONFIG.origin,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_CONFIG.origin,
    siteName: SITE_CONFIG.name,
    title: SEO_METADATA.home.title,
    description: SEO_METADATA.home.description,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: SEO_METADATA.home.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_METADATA.home.title,
    description: SEO_METADATA.home.description,
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plexMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen bg-[#FAF9F6] text-[#191B1A] antialiased flex flex-col">
        <div id="top" tabIndex={-1} className="sr-only">
          Top of page
        </div>
        <StructuredData data={[personJsonLd, websiteSchema]} />

        {GA_ID && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            />
            <Script
              id="google-analytics-init"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_ID}', { page_path: window.location.pathname });
                `,
              }}
            />
          </>
        )}

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only fixed top-4 left-4 z-[9999] bg-[#155847] text-[#FAF9F6] text-sm font-medium px-4 py-2.5 rounded-sm"
        >
          Skip to main content
        </a>

        <Navigation />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />
        <Ask ai={process.env.PORTFOLIO_AI === 'enabled' && Boolean(process.env.OPENAI_API_KEY)} />
      </body>
    </html>
  )
}
