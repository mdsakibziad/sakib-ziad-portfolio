import type { Metadata } from 'next'
import Script from 'next/script'
import { Inter, IBM_Plex_Mono, Instrument_Serif } from 'next/font/google'
import './globals.css'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { SmoothScroll } from '@/components/smooth-scroll'
import { FloatingLeadTrigger } from '@/components/floating-lead-trigger'
import { StructuredData } from '@/components/structured-data'
import { personSchema } from '@/lib/seo-schemas'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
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
  name: 'Sakib Ziad — AI Product Manager',
  url: 'https://sakibziad.my',
  description:
    'AI Product Manager portfolio focused on product thinking, trade-offs, LLM evaluations, and measurable user outcomes.',
  author: {
    '@type': 'Person',
    name: 'Sakib Ziad',
  },
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID

/* ── Metadata ──────────────────────────────────────────────────────────────── */
export const metadata: Metadata = {
  metadataBase: new URL('https://sakibziad.my'),
  title: {
    default: 'Sakib Ziad — AI Product Manager',
    template: '%s · Sakib Ziad',
  },
  description:
    'AI Product Manager portfolio showing how I think, the trade-offs I make, and why my product decisions worked.',
  keywords: [
    'AI Product Manager',
    'Product Manager Portfolio',
    'LLM Product Management',
    'AI UX',
    'RAG Systems',
    'LLM Evals',
    '0-to-1 AI Products',
    'Sakib Ziad',
  ],
  authors: [{ name: 'Sakib Ziad', url: 'https://sakibziad.my' }],
  creator: 'Sakib Ziad',
  alternates: {
    canonical: 'https://sakibziad.my',
  },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sakibziad.my',
    siteName: 'Sakib Ziad',
    title: 'Sakib Ziad — Creative Strategist & Commercial Director for Beauty & Skincare',
    description:
      'Helping beauty & skincare brands compound revenue through high-performance creative direction, sensory systems, and rapid commercial production.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Sakib Ziad — Creative Strategist & Commercial Director for Beauty & Skincare',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sakib Ziad — Creative Strategist & Commercial Director for Beauty & Skincare',
    description:
      'Helping beauty & skincare brands compound revenue through high-performance creative direction, sensory systems, and rapid commercial production.',
    images: ['/opengraph-image'],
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
    icon: '/favicon.svg',
  },
}

/* ── Root Layout ───────────────────────────────────────────────────────────── */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${plexMono.variable} ${instrumentSerif.variable}`} style={{ colorScheme: 'dark' }}>
      <body className="min-h-screen bg-background text-ivory antialiased overflow-x-hidden">
        <>
          {/* Global JSON-LD Schema (Person & WebSite) */}
          <StructuredData data={[personSchema, websiteSchema]} />

          {/* Deferred Google Analytics 4 (Zero impact on Core Web Vitals) */}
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
                    gtag('config', '${GA_ID}', {
                      page_path: window.location.pathname,
                    });
                  `,
                }}
              />
            </>
          )}

          {/* Skip to main content (accessibility) */}
          <a
            href="#main-content"
            className="
              sr-only focus:not-sr-only
              fixed top-4 left-4 z-[9999]
              bg-[#f4521c] text-[#050609] text-sm font-semibold
              px-4 py-2 shadow-lg
              focus:outline-none
            "
          >
            Skip to main content
          </a>

          {/* Site navigation with unified top guarantee banner */}
          <Navigation />

          {/* Page content with Lenis momentum scroll */}
          <SmoothScroll>
            <main id="main-content" className="relative">
              {children}
            </main>
          </SmoothScroll>

          {/* Site footer */}
          <Footer />
        </>
      </body>
    </html>
  )
}

