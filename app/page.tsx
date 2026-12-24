'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  GitBranch,
  Lightbulb,
  Play,
  Scale,
  Sparkles,
  X,
} from 'lucide-react'
import { AI_PM_CASE_STUDIES, type AiPmCaseStudy } from '@/lib/ai-pm-cases'
import { cn } from '@/lib/utils'

const MARQUEE_BRANDS = [
  'Witlyn Studio',
  'FlowPilot AI',
  'TriageGPT',
  'EvalPulse',
  'Solaé',
  'Lipéa',
  'Nuécera',
] as const

const WHY_ME_CARDS = [
  {
    title: 'Systems thinking',
    body: 'I break ambiguous workflows into clear inputs, constraints, and measurable human outcomes before writing a single spec.',
  },
  {
    title: '0-to-1 AI execution',
    body: 'From diagnosing Step 2 activation drop-off to turning a 6-week creative bottleneck into a deterministic 72-hour pipeline.',
  },
  {
    title: 'Evals & trust design',
    body: 'Probabilistic products fail when users cannot verify them. I pair golden eval gates with inline citations and confidence thresholds.',
  },
  {
    title: 'Builder mindset',
    body: 'I prototype, test navigation, track where people drop off, and iterate in public—treating every workflow like a live product.',
  },
] as const

const HOW_I_WORK_CARDS = [
  {
    eyebrow: 'EVALS',
    title: 'Evals before vibes',
    body: 'Replaced 3-day manual playground checks with a 240-case CI evaluation gate—catching edge-case regressions and cutting inference spend by 60%.',
  },
  {
    eyebrow: 'DATA TO DECISION',
    title: 'Metrics that tell a human story',
    body: '7 clicks down to 4. 30 seconds faster onboarding. 18-point drop in Step 2 abandonment. Numbers should prove someone’s workflow got easier.',
  },
  {
    eyebrow: 'GUARDRAILS',
    title: 'Confidence thresholds & abstention',
    body: 'Forced explicit abstention below 0.78 confidence with inline policy citations—cutting hallucinations from 18% to 2.1% and lifting adoption to 86%.',
  },
  {
    eyebrow: 'PHASING',
    title: 'Delete friction before adding features',
    body: 'Hid 12 advanced model knobs on Day 1 and pre-seeded intent templates—so users saw real AI value in 22 seconds instead of staring at a blank prompt.',
  },
] as const

export default function HomePage() {
  const [selectedCase, setSelectedCase] = useState<AiPmCaseStudy | null>(null)
  const [workflowView, setWorkflowView] = useState<'after' | 'before'>('after')

  return (
    <div className="bg-[#f7f2ea] text-[#251f1b] min-h-screen selection:bg-[#274e4c] selection:text-[#fcf9f3]">
      {/* ════════════════════════════════════════════════════════════════════
          01 · FIRST SCREEN HERO — ALREADY COMPLETED (MINDLY-INSPIRED)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative bg-[#faf9f6] text-[#141414] pt-28 sm:pt-36 pb-10 sm:pb-12 overflow-hidden border-b border-[#e0dad1]"
        aria-label="Sakib Ziad — AI Product Manager"
      >
        <div className="container-luxury relative">
          {/* Top-Right Circular Stamp Badge */}
          <div
            className="hidden md:flex items-center justify-center absolute right-8 lg:right-14 top-10 w-24 h-24 select-none pointer-events-none"
            aria-hidden="true"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_22s_linear_infinite]">
              <defs>
                <path
                  id="pm-stamp-circle"
                  d="M 50, 50 m -34, 0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0"
                />
              </defs>
              <text className="fill-[#141414]/80 text-[7.5px] font-mono uppercase tracking-[0.22em]">
                <textPath href="#pm-stamp-circle">
                  AI PRODUCT MANAGER • CLARITY FIRST •
                </textPath>
              </text>
            </svg>
            <Sparkles className="w-4 h-4 text-[#141414] absolute" />
          </div>

          {/* Centered Editorial Headline & CTAs */}
          <div className="max-w-3xl mx-auto text-center space-y-5 relative z-20">
            <h1 className="font-serif text-[3.1rem] sm:text-[4.75rem] lg:text-[5.5rem] leading-[0.94] tracking-[-0.02em] text-[#141414] font-normal">
              Clearer AI thinking
              <br />
              <span className="italic">for products that ship.</span>
            </h1>

            <p className="font-inter text-sm sm:text-base text-[#5a5a5a] max-w-md mx-auto leading-relaxed">
              Sakib Ziad helps teams turn ambiguous AI capabilities into clear workflows,
              measurable outcomes, and products users actually trust.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#selected-work"
                className="inline-flex items-center gap-2 rounded-full bg-[#141414] text-[#faf9f6] hover:bg-[#2a2a2a] transition-all h-11 px-6 text-xs sm:text-sm font-inter font-medium shadow-sm"
              >
                <span>Explore case studies</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="#how-i-work"
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#141414] border border-black/10 hover:border-black/25 transition-all h-11 px-6 text-xs sm:text-sm font-inter font-medium shadow-sm"
              >
                <span className="w-5 h-5 rounded-full bg-[#141414] text-white flex items-center justify-center">
                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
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
                stroke="#141414"
                strokeOpacity="0.14"
                strokeWidth="1"
              />
              <path
                d="M 880 185 Q 815 320 685 270"
                stroke="#141414"
                strokeOpacity="0.14"
                strokeWidth="1"
              />
            </svg>

            {/* Left Floating Card */}
            <div className="hidden md:block absolute left-2 lg:left-6 top-6 lg:top-8 z-20 w-48 lg:w-52 -rotate-6 rounded-2xl bg-white/95 backdrop-blur-sm border border-black/8 p-4 shadow-[0_18px_40px_rgba(0,0,0,0.06)]">
              <div className="flex items-center gap-1 mb-3 text-[#141414]">
                <span className="w-0.5 h-2 bg-[#141414]/40 rounded-full" />
                <span className="w-0.5 h-3.5 bg-[#141414] rounded-full" />
                <span className="w-0.5 h-5 bg-[#141414] rounded-full" />
                <span className="w-0.5 h-3 bg-[#141414]/70 rounded-full" />
                <span className="w-0.5 h-4 bg-[#141414] rounded-full" />
                <span className="w-0.5 h-2 bg-[#141414]/40 rounded-full" />
              </div>
              <p className="font-inter font-semibold text-xs sm:text-sm text-[#141414] leading-snug">
                Turn ambiguity into clarity.
              </p>
              <p className="font-inter text-[11px] text-[#6b6b6b] mt-1 leading-relaxed">
                Problem → Why it mattered → Outcome.
              </p>
            </div>

            {/* Right Floating Card */}
            <div className="hidden md:block absolute right-2 lg:right-6 top-16 lg:top-20 z-20 w-48 lg:w-52 rotate-6 rounded-2xl bg-white/95 backdrop-blur-sm border border-black/8 p-4 shadow-[0_18px_40px_rgba(0,0,0,0.06)]">
              <div className="flex items-center -space-x-1.5 mb-3">
                <span className="w-6 h-6 rounded-full bg-[#141414] text-white text-[9px] font-mono flex items-center justify-center border border-white">
                  7→4
                </span>
                <span className="w-6 h-6 rounded-full bg-[#d8f366] text-[#141414] text-[9px] font-mono font-bold flex items-center justify-center border border-white">
                  RAG
                </span>
                <span className="w-6 h-6 rounded-full bg-[#a78bfa] text-white text-[9px] font-mono font-bold flex items-center justify-center border border-white">
                  UX
                </span>
                <span className="w-6 h-6 rounded-full bg-[#f3f2ef] text-[#141414] text-[10px] font-semibold flex items-center justify-center border border-black/10">
                  +
                </span>
              </div>
              <p className="font-inter font-semibold text-xs sm:text-sm text-[#141414] leading-snug">
                Decisions with real stakes.
              </p>
              <p className="font-inter text-[11px] text-[#6b6b6b] mt-1 leading-relaxed">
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
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-contain object-bottom mix-blend-multiply"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#faf9f6] to-transparent pointer-events-none" />
            </div>

            {/* Mobile Floating Summary Cards */}
            <div className="grid grid-cols-2 gap-3 mt-4 md:hidden">
              <div className="rounded-xl bg-white border border-black/8 p-3.5 shadow-sm">
                <p className="font-inter font-semibold text-xs text-[#141414]">
                  Turn ambiguity into clarity.
                </p>
                <p className="font-inter text-[11px] text-[#6b6b6b] mt-1">
                  Problem → Why it mattered → Outcome.
                </p>
              </div>
              <div className="rounded-xl bg-white border border-black/8 p-3.5 shadow-sm">
                <p className="font-inter font-semibold text-xs text-[#141414]">
                  Decisions with real stakes.
                </p>
                <p className="font-inter text-[11px] text-[#6b6b6b] mt-1">
                  7 clicks → 4. 30s faster onboarding.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Hero Corner Proof & Tag */}
          <div className="mt-6 sm:mt-4 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pt-2">
            <div className="space-y-2">
              <div className="w-6 h-[1px] bg-[#141414]/30" />
              <p className="font-inter text-xs text-[#4a4a4a] leading-snug">
                Focused on 0-to-1 AI workflows,
                <br />
                RAG trust &amp; LLM evaluations.
              </p>
              <div className="flex items-center -space-x-1.5 pt-1">
                {['0-1', 'RAG', 'UX', 'Eval'].map((tag) => (
                  <span
                    key={tag}
                    className="w-7 h-7 rounded-full bg-white border border-black/10 text-[9px] font-mono font-semibold text-[#141414] flex items-center justify-center shadow-xs"
                  >
                    {tag}
                  </span>
                ))}
                <span className="w-7 h-7 rounded-full bg-[#141414] text-white text-[10px] font-semibold flex items-center justify-center border border-white">
                  +
                </span>
              </div>
            </div>

            <div className="sm:text-right space-y-1.5">
              <Sparkles className="w-4 h-4 text-[#141414] sm:ml-auto" />
              <div className="w-6 h-[1px] bg-[#141414]/30 sm:ml-auto" />
              <p className="font-inter text-xs text-[#4a4a4a] leading-snug">
                Less hype.
                <br />
                More clarity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          02 · BRANDS & SYSTEMS STRIP (THINKWITHDEEKSHA STYLE)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="bg-[#fcf9f3] py-8 border-b border-[#e0dad1]"
        aria-label="Brands and Systems"
      >
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.16em] text-[#4e4641] mb-6">
            BRANDS &amp; SYSTEMS I&apos;VE SHIPPED WITH
          </p>
        </div>

        <div className="border-t border-b border-[#e0dad1] py-4 overflow-hidden">
          <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-wrap items-center justify-center md:justify-between gap-x-10 gap-y-3">
            {MARQUEE_BRANDS.map((brand) => (
              <span
                key={brand}
                className="font-serif text-xl sm:text-2xl text-[#251f1b]/75 hover:text-[#274e4c] transition-colors"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          03 · WHY ME (12-COLUMN ASYMMETRIC SPLIT · THINKWITHDEEKSHA STYLE)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="bg-[#f7f2ea] py-20 sm:py-24"
        aria-label="Why Me"
      >
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 5 Cols */}
            <div className="md:col-span-5 space-y-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4e4641] block">
                WHY ME
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#251f1b] leading-[1.04] tracking-[-0.02em] font-normal">
                An operator{' '}
                <span className="italic text-[#274e4c]">and a builder.</span>
              </h2>
              <p className="font-inter text-sm sm:text-base text-[#4e4641] leading-relaxed pt-1">
                Most AI portfolios show screenshots. Mine focuses on how I diagnose user
                friction, design around probabilistic failure modes, and make the trade-offs
                that move real metrics.
              </p>
            </div>

            {/* Right 7 Cols: 2x2 Hairline Card Grid */}
            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_ME_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="bg-[#fcf9f3] border border-[#e0dad1] rounded-[2px] p-6 space-y-2.5"
                >
                  <h3 className="font-serif text-xl sm:text-2xl text-[#274e4c] font-normal">
                    {card.title}
                  </h3>
                  <p className="font-inter text-xs sm:text-sm text-[#4e4641] leading-relaxed">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          04 · SELECTED WORK, MEASURED. (2x2 CASE CARDS + INTERACTIVE DEEP-DIVE)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="selected-work"
        className="bg-[#fcf9f3] py-20 sm:py-24 border-t border-b border-[#e0dad1]"
        aria-label="Selected Work, Measured"
      >
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <h2 className="font-serif text-4xl sm:text-5xl text-[#251f1b] leading-[1.04] tracking-[-0.02em] font-normal">
              Selected work, <span className="italic text-[#274e4c]">measured.</span>
            </h2>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 font-inter text-sm font-medium text-[#274e4c] hover:text-[#346662] transition-colors shrink-0"
            >
              <span>All projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 2x2 Case Study Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {AI_PM_CASE_STUDIES.map((cs) => {
              const isSelected = selectedCase?.id === cs.id
              return (
                <button
                  key={cs.id}
                  type="button"
                  onClick={() => {
                    setSelectedCase(isSelected ? null : cs)
                    setWorkflowView('after')
                  }}
                  className={cn(
                    'text-left bg-[#f7f2ea] border rounded-[2px] p-6 sm:p-7 transition-all flex flex-col justify-between gap-5 group',
                    isSelected
                      ? 'border-[#274e4c] ring-1 ring-[#274e4c]'
                      : 'border-[#e0dad1] hover:border-[#274e4c]/60'
                  )}
                >
                  <div className="space-y-4 w-full">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#4e4641]">
                        {cs.num} · {cs.domain}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#274e4c] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-serif text-2xl sm:text-3xl text-[#274e4c] leading-[1.12] font-normal">
                        {cs.metrics[0].before} → {cs.metrics[0].after} ({cs.metrics[0].delta})
                      </h3>
                      <p className="font-inter font-medium text-sm text-[#251f1b]">
                        {cs.product} — {cs.headline}
                      </p>
                      <p className="font-inter text-xs sm:text-sm text-[#4e4641] leading-relaxed">
                        {cs.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#e0dad1]/70 w-full">
                    <div className="flex flex-wrap gap-1.5">
                      {cs.stack.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.12em] px-2 py-1 border border-[#e0dad1] bg-[#fcf9f3] text-[#4e4641] rounded-[2px]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#274e4c] font-semibold">
                      {isSelected ? 'Close breakdown' : 'Read why →'}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* ── Expandable Case Study Deep-Dive (Problem → Why → What → Why it worked) ── */}
          {selectedCase && (
            <div className="mt-6 bg-[#f7f2ea] border border-[#274e4c] rounded-[2px] p-6 sm:p-8 space-y-8">
              <div className="flex items-start justify-between gap-4 border-b border-[#e0dad1] pb-5">
                <div className="space-y-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#274e4c] font-semibold block">
                    CASE {selectedCase.num} // {selectedCase.product} · {selectedCase.role}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#251f1b] font-normal">
                    {selectedCase.headline}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCase(null)}
                  className="p-2 border border-[#e0dad1] bg-[#fcf9f3] text-[#251f1b] hover:border-[#274e4c] transition-colors"
                  aria-label="Close case breakdown"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {selectedCase.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="bg-[#fcf9f3] border border-[#e0dad1] p-4 space-y-1"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#4e4641] block">
                      {m.label}
                    </span>
                    <div className="font-serif text-xl sm:text-2xl text-[#274e4c]">
                      <span className="text-sm text-[#4e4641]/60 line-through mr-1.5 font-sans">
                        {m.before}
                      </span>
                      {m.after}
                    </div>
                    <span className="font-mono text-[10px] text-[#cb7d34] font-semibold block">
                      {m.delta}
                    </span>
                  </div>
                ))}
              </div>

              {/* Narrative + Workflow Diff */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#274e4c] font-semibold block mb-1.5">
                        01 // PROBLEM
                      </span>
                      <p className="font-inter text-sm text-[#251f1b] leading-relaxed">
                        {selectedCase.narrative.problem}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#274e4c] font-semibold block mb-1.5">
                        02 // WHY IT MATTERED
                      </span>
                      <p className="font-inter text-sm text-[#4e4641] leading-relaxed">
                        {selectedCase.narrative.whyItMattered}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#e0dad1]">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#274e4c] font-semibold block mb-2.5">
                      03 // WHAT I DID
                    </span>
                    <ul className="space-y-2">
                      {selectedCase.narrative.whatIDid.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 font-inter text-sm text-[#251f1b]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#274e4c] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#e0dad1]">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#274e4c] font-semibold block mb-1.5">
                      04 // WHY IT WORKED
                    </span>
                    <p className="font-inter text-sm text-[#4e4641] leading-relaxed">
                      {selectedCase.narrative.whyItWorked}
                    </p>
                  </div>
                </div>

                {/* Before / After Diff */}
                <div className="lg:col-span-5 bg-[#fcf9f3] border border-[#e0dad1] p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4e4641] font-semibold">
                      WORKFLOW DIFF
                    </span>
                    <div className="inline-flex border border-[#e0dad1] bg-[#f7f2ea]">
                      <button
                        type="button"
                        onClick={() => setWorkflowView('before')}
                        className={cn(
                          'px-2.5 py-1 font-mono text-[10px] uppercase',
                          workflowView === 'before'
                            ? 'bg-[#251f1b] text-[#fcf9f3]'
                            : 'text-[#4e4641]'
                        )}
                      >
                        Before
                      </button>
                      <button
                        type="button"
                        onClick={() => setWorkflowView('after')}
                        className={cn(
                          'px-2.5 py-1 font-mono text-[10px] uppercase',
                          workflowView === 'after'
                            ? 'bg-[#274e4c] text-[#fcf9f3]'
                            : 'text-[#4e4641]'
                        )}
                      >
                        After
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {(workflowView === 'after'
                      ? selectedCase.workflowComparison.afterSteps
                      : selectedCase.workflowComparison.beforeSteps
                    ).map((step, i) => (
                      <div
                        key={i}
                        className={cn(
                          'p-2.5 border font-mono text-xs',
                          workflowView === 'after'
                            ? 'border-[#274e4c]/30 bg-[#274e4c]/5 text-[#251f1b]'
                            : 'border-[#e0dad1] bg-[#f7f2ea] text-[#4e4641]'
                        )}
                      >
                        {step}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* The "Why" Moments */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#e0dad1]">
                <div className="bg-[#fcf9f3] border border-[#e0dad1] p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[#274e4c]">
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">
                      THE INSIGHT
                    </span>
                  </div>
                  <p className="font-inter text-xs text-[#4e4641] leading-relaxed">
                    {selectedCase.whyMoments.insight}
                  </p>
                </div>

                <div className="bg-[#fcf9f3] border border-[#e0dad1] p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[#274e4c]">
                    <GitBranch className="w-3.5 h-3.5" />
                    <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">
                      DIRECTION SHIFT
                    </span>
                  </div>
                  <p className="font-inter text-xs text-[#4e4641] leading-relaxed">
                    {selectedCase.whyMoments.decisionShift}
                  </p>
                </div>

                <div className="bg-[#fcf9f3] border border-[#e0dad1] border-l-2 border-l-[#274e4c] p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[#274e4c]">
                    <Scale className="w-3.5 h-3.5" />
                    <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">
                      TRADE-OFF &amp; WHY
                    </span>
                  </div>
                  <p className="font-inter text-xs text-[#251f1b] leading-relaxed">
                    {selectedCase.whyMoments.tradeOff}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          05 · HOW I WORK (2x2 GRID · THINKWITHDEEKSHA STYLE)
      ════════════════════════════════════════════════════════════════════ */}
      <section id="how-i-work" className="bg-[#f7f2ea] py-20 sm:py-24" aria-label="How I Work">
        <div className="max-w-6xl mx-auto px-6 md:px-10 space-y-10">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4e4641] block">
              HOW I WORK
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#251f1b] leading-[1.04] tracking-[-0.02em] font-normal">
              I own the part where AI{' '}
              <span className="italic text-[#274e4c]">has to be right.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {HOW_I_WORK_CARDS.map((card) => (
              <div
                key={card.eyebrow}
                className="bg-[#fcf9f3] border border-[#e0dad1] rounded-[2px] p-6 sm:p-7 space-y-2.5"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#274e4c] font-semibold block">
                  {card.eyebrow}
                </span>
                <h3 className="font-serif text-2xl text-[#251f1b] font-normal">{card.title}</h3>
                <p className="font-inter text-xs sm:text-sm text-[#4e4641] leading-relaxed">
                  {card.body}
                </p>
              </div>
            ))}
          </div>

          <div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 font-inter text-sm font-medium text-[#274e4c] hover:text-[#346662] transition-colors"
            >
              <span>See the full case studies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          06 · FINAL CTA (CENTERED · NO WRITING SECTION)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="bg-[#f7f2ea] py-20 sm:py-24 border-t border-[#e0dad1]"
        aria-label="Contact CTA"
      >
        <div className="max-w-4xl mx-auto px-6 md:px-10 text-center space-y-8">
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#251f1b] leading-[1.04] tracking-[-0.02em] font-normal">
            Let&apos;s build where AI meets{' '}
            <span className="italic text-[#274e4c]">real-world complexity.</span>
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://www.linkedin.com/in/sakib-ziad-290104211/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#274e4c] hover:bg-[#346662] text-[#fcf9f3] font-inter text-sm font-medium px-6 py-3 rounded-[2px] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="mailto:witlyn@sakibziad.my"
              className="inline-flex items-center gap-2 bg-[#fcf9f3] border border-[#e0dad1] hover:border-[#274e4c] text-[#251f1b] font-inter text-sm font-medium px-6 py-3 rounded-[2px] transition-colors"
            >
              <span>Email</span>
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#fcf9f3] border border-[#e0dad1] hover:border-[#274e4c] text-[#251f1b] font-inter text-sm font-medium px-6 py-3 rounded-[2px] transition-colors"
            >
              <span>Get in touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
