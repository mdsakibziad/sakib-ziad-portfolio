import type { Metadata } from 'next'
import { SEO_METADATA, SITE_CONFIG } from '@/lib/portfolio-content'

export const metadata: Metadata = {
  title: SEO_METADATA.contact.title,
  description: SEO_METADATA.contact.description,
  alternates: { canonical: `${SITE_CONFIG.origin}/contact` },
  openGraph: {
    title: SEO_METADATA.contact.title,
    description: SEO_METADATA.contact.description,
    url: `${SITE_CONFIG.origin}/contact`,
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
