'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AiPmCaseExplorer } from '@/components/ai-pm-case-explorer'
import { MaskText } from '@/components/mask-text'

export default function WorkPage() {
  return (
    <div className="bg-[#050609] text-[#ece8e1] min-h-screen selection:bg-[#f4521c] selection:text-[#050609] pt-28 sm:pt-36">
      {/* ── Top Header ── */}
      <section className="pb-14 border-b border-[#292929]" aria-label="Case Studies Header">
        <div className="container-luxury">
          <div className="flex items-center justify-between border-b border-[#292929] pb-4 mb-10">
            <span className="label-mono !text-[#f4521c] flex items-center gap-2">
              <span className="w-2 h-2 bg-[#f4521c]" />
              CASE STUDIES // AI PRODUCT MANAGEMENT
            </span>
            <span className="label-mono text-[#8a8a8a]">
              PROBLEM → WHY IT MATTERED → WHAT I DID → WHY IT WORKED
            </span>
          </div>

          <div className="max-w-4xl space-y-5">
            <h1 className="font-inter font-black uppercase text-4xl sm:text-6xl text-[#ece8e1] tracking-[-0.05em] leading-[0.94]">
              <MaskText
                immediate
                lines={[
                  'CASE STUDIES BUILT FOR',
                  <span key="accent" className="text-[#f4521c]">
                    PRODUCT DECISION LOGIC.
                  </span>,
                ]}
              />
            </h1>
            <p className="font-inter text-base sm:text-lg text-[#bdb8b0] max-w-2xl leading-relaxed">
              No 15 sticky-note photos or journal entries. Each case study focuses on the tension,
              the before/after human metrics, and the exact trade-offs that unlocked the outcome.
            </p>
          </div>
        </div>
      </section>

      {/* ── Interactive Case Studies ── */}
      <section className="py-16 sm:py-20 border-b border-[#292929]" aria-label="Case Studies Explorer">
        <div className="container-luxury">
          <AiPmCaseExplorer />
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="py-20 bg-[#0b0c10]" aria-label="Interview CTA">
        <div className="container-luxury max-w-3xl text-center space-y-6">
          <span className="label-mono !text-[#f4521c] block">
            // PRODUCT DEEP DIVES &amp; INTERVIEWS
          </span>
          <h2 className="font-inter font-black uppercase text-3xl sm:text-5xl tracking-[-0.04em] text-[#ece8e1] leading-tight">
            LET&apos;S WALK THROUGH THE NUMBERS TOGETHER.
          </h2>
          <p className="font-inter text-sm sm:text-base text-[#bdb8b0] leading-relaxed">
            Want to inspect the PRD logic, evaluation datasets, or onboarding funnel breakdowns in
            detail? Reach out directly.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Button asChild className="btn-acid h-12 px-8 rounded-none">
              <Link href="/contact" className="flex items-center gap-2">
                <span>GET IN TOUCH</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 px-8 rounded-none border-[#292929] text-[#ece8e1] hover:border-[#f4521c]"
            >
              <a href="/resume.pdf" download="Sakib_Ziad_Resume.pdf">
                DOWNLOAD RÉSUMÉ (PDF)
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
