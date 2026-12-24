import type { Metadata } from 'next'
import { SEO_METADATA, SITE_CONFIG } from '@/lib/portfolio-content'

export const metadata: Metadata = {
  title: SEO_METADATA.about.title,
  description: SEO_METADATA.about.description,
  alternates: { canonical: `${SITE_CONFIG.origin}/about` },
  openGraph: {
    title: SEO_METADATA.about.title,
    description: SEO_METADATA.about.description,
    url: `${SITE_CONFIG.origin}/about`,
  },
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
