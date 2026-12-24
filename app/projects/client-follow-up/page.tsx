import type { Metadata } from 'next'
import Link from 'next/link'
import { CLIENT_FOLLOW_UP_CONTENT, SEO_METADATA, SITE_CONFIG } from '@/lib/portfolio-content'

export const metadata: Metadata = {
  title: SEO_METADATA.clientFollowUp.title,
  description: SEO_METADATA.clientFollowUp.description,
  alternates: { canonical: `${SITE_CONFIG.origin}/projects/client-follow-up` },
  openGraph: {
    title: SEO_METADATA.clientFollowUp.title,
    description: SEO_METADATA.clientFollowUp.description,
    url: `${SITE_CONFIG.origin}/projects/client-follow-up`,
  },
}

export default function ClientFollowUpPage() {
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
              Client Follow-Up
            </span>
          </nav>

          {/* Header */}
          <header className="space-y-5 border-b border-[#D9DDD8] pb-10">
            <p className="journal-eyebrow">{CLIENT_FOLLOW_UP_CONTENT.eyebrow}</p>
            <h1 className="journal-h1">{CLIENT_FOLLOW_UP_CONTENT.headline}</h1>
            <p className="text-[#555D59] leading-[1.55]">{CLIENT_FOLLOW_UP_CONTENT.intro}</p>
          </header>

          {/* The mistake I'd design around */}
          <section className="space-y-5">
            <h2 className="journal-h2">{CLIENT_FOLLOW_UP_CONTENT.mistakeHeading}</h2>

            <blockquote className="border-l-2 border-[#191B1A] pl-5 py-1 space-y-1">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#555D59]">
                {CLIENT_FOLLOW_UP_CONTENT.clientNoteLabel}
              </p>
              <p className="font-serif italic text-xl sm:text-2xl text-[#191B1A] leading-snug">
                {CLIENT_FOLLOW_UP_CONTENT.clientNoteQuote}
              </p>
            </blockquote>

            <p className="text-[#555D59] leading-[1.55]">
              {CLIENT_FOLLOW_UP_CONTENT.mistakeBody}
            </p>
          </section>

          {/* What the first version would do */}
          <section className="space-y-5 border-t border-b border-[#D9DDD8] py-10">
            <h2 className="journal-h2">{CLIENT_FOLLOW_UP_CONTENT.firstVersionHeading}</h2>
            <p className="text-[#555D59] leading-[1.55]">
              {CLIENT_FOLLOW_UP_CONTENT.firstVersionBody}
            </p>

            <blockquote className="border-l-2 border-[#155847] pl-5 py-1 space-y-1">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#155847]">
                {CLIENT_FOLLOW_UP_CONTENT.suggestedReplyLabel}
              </p>
              <p className="font-serif italic text-xl sm:text-2xl text-[#155847] leading-snug">
                {CLIENT_FOLLOW_UP_CONTENT.suggestedReplyQuote}
              </p>
            </blockquote>
          </section>

          {/* Where I'd use AI */}
          <section className="space-y-3">
            <h2 className="journal-h2">{CLIENT_FOLLOW_UP_CONTENT.whereAiHeading}</h2>
            <p className="text-[#555D59] leading-[1.55]">
              {CLIENT_FOLLOW_UP_CONTENT.whereAiBody}
            </p>
          </section>

          {/* How I'd test the idea */}
          <section className="space-y-6 border-t border-b border-[#D9DDD8] py-10">
            <h2 className="journal-h2">{CLIENT_FOLLOW_UP_CONTENT.testHeading}</h2>

            <div className="space-y-8 divide-y divide-[#D9DDD8]">
              {CLIENT_FOLLOW_UP_CONTENT.tests.map((test) => (
                <section key={test.title} className="pt-6 first:pt-0 space-y-2">
                  <h3 className="font-semibold text-lg sm:text-xl text-[#191B1A]">{test.title}</h3>
                  <p className="text-[#555D59] leading-[1.55]">{test.body}</p>
                </section>
              ))}
            </div>
          </section>

          {/* Closing links */}
          <footer className="flex flex-wrap items-center gap-x-4 gap-y-2 text-base">
            <Link
              href={CLIENT_FOLLOW_UP_CONTENT.closingLinks[0].href}
              className="journal-link min-h-[44px] inline-flex items-center"
            >
              {CLIENT_FOLLOW_UP_CONTENT.closingLinks[0].label}
            </Link>
            <span aria-hidden="true" className="text-[#D9DDD8]">
              /
            </span>
            <Link
              href={CLIENT_FOLLOW_UP_CONTENT.closingLinks[1].href}
              className="journal-link min-h-[44px] inline-flex items-center"
            >
              {CLIENT_FOLLOW_UP_CONTENT.closingLinks[1].label}
            </Link>
          </footer>
        </div>
      </div>
    </article>
  )
}
