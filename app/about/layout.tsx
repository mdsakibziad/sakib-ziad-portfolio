import type { Metadata } from 'next'
import { SEO_METADATA, pageMeta } from '@/lib/portfolio-content'

export const metadata = pageMeta('/about', SEO_METADATA.about)

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
