'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, Scale, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MaskText } from '@/components/mask-text'

const PRODUCT_NOTES = [
  {
    num: '01',
    tag: 'ONBOARDING & UX',
    readTime: '3 MIN READ',
    title: 'Why cutting 7 clicks to 4 beats rewriting your AI tooltips',
    summary:
      'When users stall on Step 2 of an AI product, the root cause is rarely unclear copy—it is blank-canvas paralysis. Pre-seeding intent and showing a dry-run output in 22 seconds unlocks activation.',
    keyTakeaway: 'Trade-off: Hide advanced model parameters on Day 1 to protect Time-to-First-Value.',
  },
  {
    num: '02',
    tag: 'TRUST & RAG ARCHITECTURE',
    readTime: '4 MIN READ',
    title: 'Designing for probabilistic systems: confidence thresholds & forced abstention',
    summary:
      'Users abandon AI copilots after a single confident hallucination. Shipping inline source citations and forcing the model to abstain below a 0.78 confidence score turned 31% adoption into 86%.',
    keyTakeaway: 'Trade-off: Accept slightly lower autonomous coverage for near-zero policy errors.',
  },
  {
    num: '03',
    tag: 'LLMOPS & STRATEGY',
    readTime: '3 MIN READ',
    title: 'Vibe-checking prompts in a playground is not a release strategy',
    summary:
      'Without a golden evaluation dataset, fixing one prompt edge case silently breaks three others. Treating prompts like code with automated CI evals speeds up shipping and cuts token spend by 60%.',
    keyTakeaway: 'Trade-off: Add a 12-minute CI eval gate to eliminate silent production regressions.',
  },
] as const

export default function InsightsPage() {
  return (
    <div className="bg-[#050609] text-[#ece8e1] min-h-screen selection:bg-[#f4521c] selection:text-[#050609] pt-28 sm:pt-36">
      {/* ── Header ── */}
      <section className="pb-16 border-b border-[#292929]" aria-label="Product Thinking Header">
        <div className="container-luxury">
          <div className="flex items-center justify-between border-b border-[#292929] pb-4 mb-10">
            <span className="label-mono !text-[#f4521c] flex items-center gap-2">
              <span className="w-2 h-2 bg-[#f4521c]" />
              PRODUCT THINKING // NOTES
            </span>
            <span className="label-mono text-[#8a8a8a]">AI STRATEGY · UX · EVALS</span>
          </div>

          <div className="max-w-4xl space-y-5">
            <h1 className="font-inter font-black uppercase text-4xl sm:text-6xl text-[#ece8e1] tracking-[-0.05em] leading-[0.94]">
              <MaskText
                immediate
                lines={[
                  'SHORT NOTES ON',
                  <span key="accent" className="text-[#f4521c]">
                    AI PRODUCT DECISIONS.
                  </span>,
                ]}
              />
            </h1>
            <p className="font-inter text-base sm:text-lg text-[#bdb8b0] max-w-2xl leading-relaxed">
              How I think about trade-offs, probabilistic UX, activation friction, and turning
              generative models into reliable products.
            </p>
          </div>
        </div>
      </section>

      {/* ── Notes List ── */}
      <section className="py-16 sm:py-20 border-b border-[#292929]" aria-label="Product Notes">
        <div className="container-luxury space-y-6">
          {PRODUCT_NOTES.map((note) => (
            <article
              key={note.num}
              className="border border-[#292929] bg-[#0b0c10] p-6 sm:p-8 hover:border-[#f4521c]/70 transition-colors"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#292929] pb-4 mb-5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#f4521c] font-bold">
                    NOTE {note.num}
                  </span>
                  <span className="text-[#292929]">•</span>
                  <span className="font-mono text-[11px] uppercase text-[#8a8a8a]">{note.tag}</span>
                </div>
                <span className="font-mono text-[10px] text-[#8a8a8a]">{note.readTime}</span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8 space-y-3">
                  <h2 className="font-inter font-black text-2xl sm:text-3xl text-[#ece8e1] tracking-tight leading-snug">
                    {note.title}
                  </h2>
                  <p className="font-inter text-sm sm:text-base text-[#bdb8b0] leading-relaxed">
                    {note.summary}
                  </p>
                </div>

                <div className="lg:col-span-4 border border-[#292929] border-l-2 border-l-[#f4521c] bg-[#050609] p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-[#f4521c]">
                    <Scale className="w-3.5 h-3.5" />
                    <span className="font-mono text-[10px] uppercase tracking-widest font-bold">
                      CORE TRADE-OFF
                    </span>
                  </div>
                  <p className="font-inter text-xs sm:text-sm text-[#ece8e1] leading-relaxed">
                    {note.keyTakeaway}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="py-20 bg-[#0b0c10]" aria-label="CTA">
        <div className="container-luxury max-w-3xl text-center space-y-6">
          <Sparkles className="w-6 h-6 text-[#f4521c] mx-auto" />
          <h2 className="font-inter font-black uppercase text-3xl sm:text-4xl text-[#ece8e1]">
            SEE THESE PRINCIPLES APPLIED IN CASE STUDIES
          </h2>
          <Button asChild className="btn-acid h-12 px-8 rounded-none">
            <Link href="/work" className="flex items-center gap-2">
              <span>EXPLORE CASE STUDIES</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
