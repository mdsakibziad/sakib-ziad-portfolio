import type { Metadata } from 'next'
import Link from 'next/link'
import { NOW_CONTENT, SEO_METADATA, SITE_CONFIG } from '@/lib/portfolio-content'

export const metadata: Metadata = {
  title: SEO_METADATA.now.title,
  description: SEO_METADATA.now.description,
  alternates: { canonical: `${SITE_CONFIG.origin}/now` },
  openGraph: {
    title: SEO_METADATA.now.title,
    description: SEO_METADATA.now.description,
    url: `${SITE_CONFIG.origin}/now`,
  },
}

export default function NowPage() {
  return (
    <article className="bg-[#FAF9F6] text-[#191B1A]">
      <div className="journal-container pt-12 sm:pt-16 lg:pt-20 pb-16 sm:pb-24">
        <div className="max-w-[65ch] space-y-12">
          <header className="space-y-5 border-b border-[#D9DDD8] pb-10">
            <p className="journal-eyebrow">{NOW_CONTENT.dateLabel}</p>
            <h1 className="journal-h1">{NOW_CONTENT.headline}</h1>
            <p className="text-[#555D59] leading-[1.55]">{NOW_CONTENT.intro}</p>
          </header>

          <div className="space-y-10 divide-y divide-[#D9DDD8] border-b border-[#D9DDD8] pb-10">
            {NOW_CONTENT.sections.map((section) => (
              <section key={section.title} className="pt-8 first:pt-0 space-y-3">
                <h2 className="journal-h2">{section.title}</h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-[#555D59] leading-[1.55]">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <footer className="flex flex-wrap items-center gap-x-4 gap-y-2 text-base">
            <Link
              href={NOW_CONTENT.closingLinks[0].href}
              className="journal-link min-h-[44px] inline-flex items-center"
            >
              {NOW_CONTENT.closingLinks[0].label}
            </Link>
            <span aria-hidden="true" className="text-[#D9DDD8]">
              /
            </span>
            <Link
              href={NOW_CONTENT.closingLinks[1].href}
              className="journal-link min-h-[44px] inline-flex items-center"
            >
              {NOW_CONTENT.closingLinks[1].label}
            </Link>
          </footer>
        </div>
      </div>
    </article>
  )
}
