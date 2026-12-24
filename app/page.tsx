import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Play, Sparkles } from 'lucide-react'
import { HOME_CONTENT, SEO_METADATA, SITE_CONFIG } from '@/lib/portfolio-content'

export const metadata: Metadata = {
  title: SEO_METADATA.home.title,
  description: SEO_METADATA.home.description,
  alternates: { canonical: `${SITE_CONFIG.origin}/` },
  openGraph: {
    title: SEO_METADATA.home.title,
    description: SEO_METADATA.home.description,
    url: `${SITE_CONFIG.origin}/`,
  },
}

export default function HomePage() {
  return (
    <div className="bg-[#FAF9F6] text-[#191B1A]">
      {/* ── First Screen Hero (Preserved Mindly-Inspired Editorial Canvas) ── */}
      <section
        className="relative bg-[#FAF9F6] text-[#191B1A] pt-10 sm:pt-14 pb-10 sm:pb-12 overflow-hidden border-b border-[#D9DDD8]"
        aria-label="Sakib Ziad — AI Product Manager"
      >
        <div className="journal-container relative">
          {/* Top-Right Circular Stamp Badge */}
          <div
            className="hidden md:flex items-center justify-center absolute right-8 lg:right-14 top-4 w-24 h-24 select-none pointer-events-none"
            aria-hidden="true"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_22s_linear_infinite]">
              <defs>
                <path
                  id="pm-stamp-circle"
                  d="M 50, 50 m -34, 0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0"
                />
              </defs>
              <text className="fill-[#191B1A]/80 text-[7.5px] font-mono uppercase tracking-[0.22em]">
                <textPath href="#pm-stamp-circle">
                  AI PRODUCT MANAGER • CLARITY FIRST •
                </textPath>
              </text>
            </svg>
            <Sparkles className="w-4 h-4 text-[#191B1A] absolute" />
          </div>

          {/* Centered Editorial Headline & CTAs */}
          <div className="max-w-3xl mx-auto text-center space-y-5 relative z-20">
            <h1 className="font-serif text-[3.1rem] sm:text-[4.75rem] lg:text-[5.5rem] leading-[0.94] tracking-[-0.02em] text-[#191B1A] font-normal">
              Clearer AI thinking
              <br />
              <span className="italic">for products that ship.</span>
            </h1>

            <p className="font-inter text-sm sm:text-base text-[#555D59] max-w-md mx-auto leading-relaxed">
              Sakib Ziad helps teams turn ambiguous AI capabilities into clear workflows,
              measurable outcomes, and products users actually trust.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#191B1A] text-[#FAF9F6] hover:bg-[#155847] transition-all min-h-[44px] px-6 text-xs sm:text-sm font-inter font-medium shadow-sm"
              >
                <span>Explore case studies</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>

              <a
                href="#decisions"
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#191B1A] border border-[#D9DDD8] hover:border-[#155847] transition-all min-h-[44px] px-6 text-xs sm:text-sm font-inter font-medium shadow-sm"
              >
                <span className="w-5 h-5 rounded-full bg-[#191B1A] text-white flex items-center justify-center">
                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" aria-hidden="true" />
                </span>
                <span>How I work</span>
              </a>
            </div>
          </div>

          {/* Central Visual Stage */}
          <div className="relative max-w-5xl mx-auto mt-6 sm:mt-8 pt-2">
            <svg
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
              viewBox="0 0 1000 460"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M 120 140 Q 170 290 315 260"
                stroke="#191B1A"
                strokeOpacity="0.14"
                strokeWidth="1"
              />
              <path
                d="M 880 185 Q 815 320 685 270"
                stroke="#191B1A"
                strokeOpacity="0.14"
                strokeWidth="1"
              />
            </svg>

            {/* Left Floating Card */}
            <div className="hidden md:block absolute left-2 lg:left-6 top-6 lg:top-8 z-20 w-48 lg:w-52 -rotate-6 rounded-2xl bg-white/95 backdrop-blur-sm border border-black/8 p-4 shadow-[0_18px_40px_rgba(0,0,0,0.06)]">
              <div className="flex items-center gap-1 mb-3 text-[#191B1A]" aria-hidden="true">
                <span className="w-0.5 h-2 bg-[#191B1A]/40 rounded-full" />
                <span className="w-0.5 h-3.5 bg-[#191B1A] rounded-full" />
                <span className="w-0.5 h-5 bg-[#191B1A] rounded-full" />
                <span className="w-0.5 h-3 bg-[#191B1A]/70 rounded-full" />
                <span className="w-0.5 h-4 bg-[#191B1A] rounded-full" />
                <span className="w-0.5 h-2 bg-[#191B1A]/40 rounded-full" />
              </div>
              <p className="font-inter font-semibold text-xs sm:text-sm text-[#191B1A] leading-snug">
                Turn ambiguity into clarity.
              </p>
              <p className="font-inter text-[11px] text-[#555D59] mt-1 leading-relaxed">
                Problem → Why it mattered → Outcome.
              </p>
            </div>

            {/* Right Floating Card */}
            <div className="hidden md:block absolute right-2 lg:right-6 top-16 lg:top-20 z-20 w-48 lg:w-52 rotate-6 rounded-2xl bg-white/95 backdrop-blur-sm border border-black/8 p-4 shadow-[0_18px_40px_rgba(0,0,0,0.06)]">
              <div className="flex items-center -space-x-1.5 mb-3" aria-hidden="true">
                <span className="w-6 h-6 rounded-full bg-[#191B1A] text-white text-[9px] font-mono flex items-center justify-center border border-white">
                  7→4
                </span>
                <span className="w-6 h-6 rounded-full bg-[#d8f366] text-[#191B1A] text-[9px] font-mono font-bold flex items-center justify-center border border-white">
                  RAG
                </span>
                <span className="w-6 h-6 rounded-full bg-[#a78bfa] text-white text-[9px] font-mono font-bold flex items-center justify-center border border-white">
                  UX
                </span>
                <span className="w-6 h-6 rounded-full bg-[#f3f2ef] text-[#191B1A] text-[10px] font-semibold flex items-center justify-center border border-black/10">
                  +
                </span>
              </div>
              <p className="font-inter font-semibold text-xs sm:text-sm text-[#191B1A] leading-snug">
                Decisions with real stakes.
              </p>
              <p className="font-inter text-[11px] text-[#555D59] mt-1 leading-relaxed">
                7 clicks → 4. 30s faster onboarding.
              </p>
            </div>

            {/* Central Portrait */}
            <div className="relative mx-auto max-w-[540px] sm:max-w-[600px] z-10">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/images/sakib-ai-pm-hero.jpg"
                  alt="Sakib Ziad — AI Product Manager with Discovery, AI Strategy, and Roadmap pillars"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-contain object-bottom mix-blend-multiply"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#FAF9F6] to-transparent pointer-events-none" />
            </div>

            {/* Mobile Floating Summary Cards */}
            <div className="grid grid-cols-2 gap-3 mt-4 md:hidden">
              <div className="rounded-xl bg-white border border-black/8 p-3.5 shadow-sm">
                <p className="font-inter font-semibold text-xs text-[#191B1A]">
                  Turn ambiguity into clarity.
                </p>
                <p className="font-inter text-[11px] text-[#555D59] mt-1">
                  Problem → Why it mattered → Outcome.
                </p>
              </div>
              <div className="rounded-xl bg-white border border-black/8 p-3.5 shadow-sm">
                <p className="font-inter font-semibold text-xs text-[#191B1A]">
                  Decisions with real stakes.
                </p>
                <p className="font-inter text-[11px] text-[#555D59] mt-1">
                  7 clicks → 4. 30s faster onboarding.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Hero Corner Proof & Tag */}
          <div className="mt-6 sm:mt-4 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pt-2">
            <div className="space-y-2">
              <div className="w-6 h-[1px] bg-[#191B1A]/30" />
              <p className="font-inter text-xs text-[#555D59] leading-snug">
                Focused on 0-to-1 AI workflows,
                <br />
                RAG trust &amp; LLM evaluations.
              </p>
              <div className="flex items-center -space-x-1.5 pt-1">
                {['0-1', 'RAG', 'UX', 'Eval'].map((tag) => (
                  <span
                    key={tag}
                    className="w-7 h-7 rounded-full bg-white border border-black/10 text-[9px] font-mono font-semibold text-[#191B1A] flex items-center justify-center shadow-xs"
                  >
                    {tag}
                  </span>
                ))}
                <span className="w-7 h-7 rounded-full bg-[#191B1A] text-white text-[10px] font-semibold flex items-center justify-center border border-white">
                  +
                </span>
              </div>
            </div>

            <div className="sm:text-right space-y-1.5">
              <Sparkles className="w-4 h-4 text-[#191B1A] sm:ml-auto" aria-hidden="true" />
              <div className="w-6 h-[1px] bg-[#191B1A]/30 sm:ml-auto" />
              <p className="font-inter text-xs text-[#555D59] leading-snug">
                Less hype.
                <br />
                More clarity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Selected Work (Two Numbered Editorial Rows) ── */}
      <section className="journal-container py-14 sm:py-20 border-b border-[#D9DDD8]">
        <h2 className="journal-h2 mb-8">{HOME_CONTENT.selectedWorkHeading}</h2>

        <div className="divide-y divide-[#D9DDD8] border-t border-b border-[#D9DDD8]">
          {HOME_CONTENT.selectedWork.map((item) => (
            <article
              key={item.num}
              className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
            >
              <div className="md:col-span-3 flex items-baseline gap-3">
                <span className="font-mono text-xs text-[#555D59]">{item.num}</span>
                <span className="text-sm font-medium text-[#555D59]">{item.status}</span>
              </div>

              <div className="md:col-span-9 space-y-3 max-w-[65ch]">
                <h3 className="font-serif text-2xl sm:text-3xl text-[#191B1A] font-normal">
                  {item.title}
                </h3>
                <p className="text-[#555D59] leading-[1.55]">{item.summary}</p>
                <div className="pt-1">
                  <Link
                    href={item.href}
                    className="journal-link inline-flex items-center min-h-[44px]"
                  >
                    {item.cta}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── How I Make Product Decisions ── */}
      <section id="decisions" className="journal-container py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="journal-h2">{HOME_CONTENT.decisionsHeading}</h2>
          </div>

          <div className="lg:col-span-7 space-y-8 max-w-[65ch]">
            <ol className="space-y-8 divide-y divide-[#D9DDD8] border-t border-b border-[#D9DDD8]">
              {HOME_CONTENT.decisions.map((decision, idx) => (
                <li key={decision.title} className="pt-6 pb-2 first:pt-6">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="font-mono text-xs text-[#155847]">0{idx + 1}</span>
                    <h3 className="font-semibold text-lg sm:text-xl text-[#191B1A]">
                      {decision.title}
                    </h3>
                  </div>
                  <p className="text-[#555D59] leading-[1.55] pl-7">{decision.body}</p>
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-base">
              <Link
                href={HOME_CONTENT.closingLinks[0].href}
                className="journal-link min-h-[44px] inline-flex items-center"
              >
                {HOME_CONTENT.closingLinks[0].label}
              </Link>
              <span aria-hidden="true" className="text-[#D9DDD8]">
                /
              </span>
              <Link
                href={HOME_CONTENT.closingLinks[1].href}
                className="journal-link min-h-[44px] inline-flex items-center"
              >
                {HOME_CONTENT.closingLinks[1].label}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
