import Link from 'next/link'
import { ABOUT_CONTENT } from '@/lib/portfolio-content'

export default function AboutPage() {
  return (
    <article className="bg-[#FAF9F6] text-[#191B1A]">
      <section className="journal-container pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 border-b border-[#D9DDD8]">
        <div className="max-w-[65ch] space-y-6">
          <p className="journal-eyebrow">{ABOUT_CONTENT.eyebrow}</p>
          <h1 className="journal-h1">{ABOUT_CONTENT.headline}</h1>

          <p className="text-[#191B1A] leading-[1.6]">
            {ABOUT_CONTENT.introLead}{' '}
            <span className="font-serif italic text-[1.4em] text-[#155847] px-1">
              {ABOUT_CONTENT.introQuestion}
            </span>{' '}
            {ABOUT_CONTENT.introTail}
          </p>

          <p className="text-[#555D59] leading-[1.55]">{ABOUT_CONTENT.introSecond}</p>
        </div>
      </section>

      <section className="journal-container py-12 sm:py-16 border-b border-[#D9DDD8]">
        <div className="max-w-[65ch] space-y-8">
          <h2 className="journal-h2">{ABOUT_CONTENT.journeyHeading}</h2>

          <div className="space-y-8 divide-y divide-[#D9DDD8] border-t border-b border-[#D9DDD8]">
            {ABOUT_CONTENT.journey.map((stage) => (
              <section key={stage.title} className="pt-6 pb-2 space-y-2">
                <h3 className="font-semibold text-lg sm:text-xl text-[#191B1A]">{stage.title}</h3>
                <p className="text-[#555D59] leading-[1.55]">{stage.body}</p>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="journal-container py-12 sm:py-16">
        <div className="max-w-[65ch] space-y-6">
          <h2 className="journal-h2">{ABOUT_CONTENT.aiHeading}</h2>
          <p className="text-[#555D59] leading-[1.55]">{ABOUT_CONTENT.aiBody}</p>

          <div className="pt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-base">
            <Link
              href={ABOUT_CONTENT.closingLinks[0].href}
              className="journal-link min-h-[44px] inline-flex items-center"
            >
              {ABOUT_CONTENT.closingLinks[0].label}
            </Link>
            <span aria-hidden="true" className="text-[#D9DDD8]">
              /
            </span>
            <Link
              href={ABOUT_CONTENT.closingLinks[1].href}
              className="journal-link min-h-[44px] inline-flex items-center"
            >
              {ABOUT_CONTENT.closingLinks[1].label}
            </Link>
          </div>
        </div>
      </section>
    </article>
  )
}
