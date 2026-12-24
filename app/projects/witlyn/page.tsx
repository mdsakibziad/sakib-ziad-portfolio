import type { Metadata } from 'next'
import Link from 'next/link'
import { SEO_METADATA, SITE_CONFIG, WITLYN_CASE_CONTENT } from '@/lib/portfolio-content'

export const metadata: Metadata = {
  title: SEO_METADATA.witlyn.title,
  description: SEO_METADATA.witlyn.description,
  alternates: { canonical: `${SITE_CONFIG.origin}/projects/witlyn` },
  openGraph: {
    title: SEO_METADATA.witlyn.title,
    description: SEO_METADATA.witlyn.description,
    url: `${SITE_CONFIG.origin}/projects/witlyn`,
  },
}

export default function WitlynCasePage() {
  return (
    <article className="bg-[#FAF9F6] text-[#191B1A]">
      <div className="journal-container pt-10 sm:pt-14 pb-16 sm:pb-24">
        <div className="max-w-[65ch] space-y-12">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-sm text-[#555D59] flex items-center gap-2">
            <Link href="/projects" className="journal-link min-h-[44px] inline-flex items-center">
              Projects
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-[#191B1A]">
              Witlyn
            </span>
          </nav>

          {/* Header */}
          <header className="space-y-5 border-b border-[#D9DDD8] pb-10">
            <p className="journal-eyebrow">{WITLYN_CASE_CONTENT.eyebrow}</p>
            <h1 className="journal-h1">{WITLYN_CASE_CONTENT.headline}</h1>
            <p className="text-[#555D59] leading-[1.55]">{WITLYN_CASE_CONTENT.intro}</p>
          </header>

          {/* The problem */}
          <section className="space-y-3">
            <h2 className="journal-h2">{WITLYN_CASE_CONTENT.problemHeading}</h2>
            <p className="text-[#555D59] leading-[1.55]">{WITLYN_CASE_CONTENT.problemBody}</p>
          </section>

          {/* Three decisions from the work (typographic subsections) */}
          <section className="space-y-6 border-t border-b border-[#D9DDD8] py-10">
            <h2 className="journal-h2">{WITLYN_CASE_CONTENT.decisionsHeading}</h2>

            <div className="space-y-8 divide-y divide-[#D9DDD8]">
              {WITLYN_CASE_CONTENT.decisions.map((decision) => (
                <section key={decision.brand} className="pt-6 first:pt-0 space-y-2">
                  <h3 className="font-semibold text-lg sm:text-xl text-[#191B1A]">
                    <span>{decision.brand}</span>
                    <span aria-hidden="true" className="text-[#D9DDD8] mx-2">
                      /
                    </span>
                    <span>{decision.title}</span>
                  </h3>
                  <p className="text-[#555D59] leading-[1.55]">{decision.body}</p>
                </section>
              ))}
            </div>
          </section>

          {/* What I checked before approval */}
          <section className="space-y-3">
            <h2 className="journal-h2">{WITLYN_CASE_CONTENT.reviewHeading}</h2>
            <p className="text-[#555D59] leading-[1.55]">{WITLYN_CASE_CONTENT.reviewBody}</p>
          </section>

          {/* What I can measure */}
          <section className="space-y-3 border-b border-[#D9DDD8] pb-10">
            <h2 className="journal-h2">{WITLYN_CASE_CONTENT.measureHeading}</h2>
            <p className="text-[#555D59] leading-[1.55]">{WITLYN_CASE_CONTENT.measureBody}</p>
          </section>

          {/* Next Project */}
          <footer className="flex flex-wrap items-center gap-x-3 gap-y-2 text-base">
            <span className="text-[#555D59]">{WITLYN_CASE_CONTENT.nextLink.prefix}</span>
            <span aria-hidden="true" className="text-[#D9DDD8]">
              /
            </span>
            <Link
              href={WITLYN_CASE_CONTENT.nextLink.href}
              className="journal-link min-h-[44px] inline-flex items-center"
            >
              {WITLYN_CASE_CONTENT.nextLink.label}
            </Link>
          </footer>
        </div>
      </div>
    </article>
  )
}
