import type { Metadata } from 'next'
import { SEO_METADATA, pageMeta } from '@/lib/portfolio-content'

export const metadata = pageMeta('/contact', SEO_METADATA.contact)

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
