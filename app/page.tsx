'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  ArrowUpRight,
  GitBranch,
  Play,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AiPmCaseExplorer } from '@/components/ai-pm-case-explorer'
import { cn } from '@/lib/utils'

const FRAMEWORK_PILLARS = [
  {
    num: '01',
    title: 'NARRATIVE WITH STAKES',
    desc: 'Problem → Why it mattered → What I did → Why it worked. Context, tension, and decision logic first.',
  },
  {
    num: '02',
    title: 'SHOW THE CHANGE',
    desc: '7 clicks → 4. 30s faster onboarding. -18 pts Step 2 drop-off. Metrics that tell a human story.',
  },
  {
    num: '03',
    title: 'THE "WHY" MOMENTS',
    desc: 'No 15 sticky-note photos. Only the insight, the pivot decision, and the trade-off made.',
  },
  {
    num: '04',
    title: 'BUILT LIKE A PRODUCT',
    desc: 'Structured for 60-second executive comprehension: zero clutter, clear paths, testable UX.',
  },
] as const

const AI_DECISION_PRINCIPLES = [
  {
    id: 'probabilistic-ux',
    label: '01 // TRUST & ABSTENTION',
    question: 'When should an AI product say "I am not sure"?',
    decision: 'Enforce strict confidence thresholds and inline source citations.',
    why: 'In enterprise workflows, one confident hallucination destroys 100% of user trust. Trading 8% autonomous coverage for forced abstention increased agent adoption from 31% to 86%.',
    tradeOff: 'Lower full-automation rate vs. near-zero policy hallucination.',
  },
  {
    id: 'activation-first',
    label: '02 // BLANK-CANVAS PARALYSIS',
    question: 'Why do users drop off on Step 2 of AI onboarding?',
    decision: 'Kill raw prompt boxes on Day 1. Ship intent-matched starter templates.',
    why: 'Users do not want to become prompt engineers before seeing value. Pre-seeding sample context cut setup from 7 clicks to 4 and shaved 30 seconds off time-to-first-output.',
    tradeOff: 'Hidden advanced LLM knobs vs. +62% Day-7 retention lift.',
  },
  {
    id: 'evals-over-vibes',
    label: '03 // RELIABILITY & COST',
    question: 'How do you ship prompt updates without breaking production?',
    decision: 'Replace manual playground "vibe checks" with a 240-case CI eval gate.',
    why: 'Prompt edits silently regress edge cases. Automated faithfulness + latency assertions let us safely route 70% of traffic to smaller models and cut inference cost by 60%.',
    tradeOff: '12-minute PR check delay vs. zero silent production regressions.',
  },
  {
    id: 'constrained-systems',
    label: '04 // DETERMINISTIC PIPELINES',
    question: 'Why do open-ended AI generators fail commercial teams?',
    decision: 'Lock domain constraints into a structured 3-stage pipeline.',
    why: 'Teams do not want infinite randomness—they want repeatable quality. Constraining parameters turned a 6-week production bottleneck into a 72-hour predictable system.',
    tradeOff: 'Less stylistic randomness vs. 90%+ first-pass usability.',
  },
] as const

export default function HomePage() {
  const [activePrincipleId, setActivePrincipleId] = useState<string>(AI_DECISION_PRINCIPLES[0].id)
  const activePrinciple =
    AI_DECISION_PRINCIPLES.find((p) => p.id === activePrincipleId) || AI_DECISION_PRINCIPLES[0]

  return (
    <div className="bg-[#050609] text-[#ece8e1] min-h-screen selection:bg-[#f4521c] selection:text-[#050609]">
      {/* ════════════════════════════════════════════════════════════════════
          01 · FIRST SCREEN HERO — EDITORIAL LIGHT CANVAS (MINDLY-INSPIRED)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative bg-[#faf9f6] text-[#141414] pt-28 sm:pt-36 pb-10 sm:pb-12 overflow-hidden border-b border-black/10"
        aria-label="Sakib Ziad — AI Product Manager"
      >
        <div className="container-luxury relative">
          {/* ── Top-Right Circular Stamp Badge ── */}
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

          {/* ── Centered Editorial Headline & CTAs ── */}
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

            {/* Two Centered Pill Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#case-studies"
                className="inline-flex items-center gap-2 rounded-full bg-[#141414] text-[#faf9f6] hover:bg-[#2a2a2a] transition-all h-11 px-6 text-xs sm:text-sm font-inter font-medium shadow-sm"
              >
                <span>Explore case studies</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <Link
                href="/insights"
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#141414] border border-black/10 hover:border-black/25 transition-all h-11 px-6 text-xs sm:text-sm font-inter font-medium shadow-sm"
              >
                <span className="w-5 h-5 rounded-full bg-[#141414] text-white flex items-center justify-center">
                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                </span>
                <span>Product thinking</span>
              </Link>
            </div>
          </div>

          {/* ── Central Visual Stage: Portrait + Floating Cards + Connector Arcs ── */}
          <div className="relative max-w-5xl mx-auto mt-6 sm:mt-8 pt-2">
            {/* Subtle Connecting Arcs (Desktop) */}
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

            {/* Central Portrait (2nd Uploaded Image) */}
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
              {/* Soft bottom fade into #faf9f6 */}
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

          {/* ── Bottom Hero Corner Proof & Tag ── */}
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
          02 · 4-PILLAR THINKING FRAMEWORK BAR
      ════════════════════════════════════════════════════════════════════ */}
      <section className="py-14 border-b border-[#292929] bg-[#050609]" aria-label="Portfolio Framework">
        <div className="container-luxury">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FRAMEWORK_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="border border-[#292929] bg-[#0b0c10] p-5 space-y-2 hover:border-[#f4521c]/60 transition-colors"
              >
                <span className="font-mono text-[10px] text-[#f4521c] font-bold block">
                  {pillar.num} // PRINCIPLE
                </span>
                <h2 className="font-inter font-black uppercase text-sm text-[#ece8e1] tracking-tight">
                  {pillar.title}
                </h2>
                <p className="font-inter text-xs text-[#8a8a8a] leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          03 · INTERACTIVE CASE STUDIES (PROBLEM → WHY → WHAT → WHY IT WORKED)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="case-studies"
        className="py-20 sm:py-24 border-b border-[#292929] bg-[#050609]"
        aria-label="AI Product Case Studies"
      >
        <div className="container-luxury">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#292929] pb-6 mb-10">
            <div className="space-y-2">
              <span className="label-mono !text-[#f4521c] flex items-center gap-2">
                <span className="w-2 h-2 bg-[#f4521c]" />
                CASE STUDIES · SAMPLE AI PM VAULT
              </span>
              <h2 className="font-inter font-black uppercase text-3xl sm:text-5xl text-[#ece8e1] tracking-[-0.04em] leading-none">
                HOW I THINK &amp; WHY IT WORKED
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-[#ece8e1] hover:text-[#f4521c] transition-colors shrink-0"
            >
              <span>VIEW ALL CASE STUDIES</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <AiPmCaseExplorer />
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          04 · DECISION LOGIC & TRADE-OFF PLAYBOOK
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="py-20 sm:py-24 border-b border-[#292929] bg-[#0b0c10]"
        aria-label="AI Product Decision Logic"
      >
        <div className="container-luxury">
          <div className="flex items-center justify-between border-b border-[#292929] pb-4 mb-10">
            <span className="label-mono !text-[#f4521c] flex items-center gap-2">
              <span className="w-2 h-2 bg-[#f4521c]" />
              DECISION ARCHITECTURE
            </span>
            <span className="label-mono text-[#8a8a8a]">INTERVIEW LOGIC · TRADE-OFFS</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-inter font-black uppercase text-3xl sm:text-4xl text-[#ece8e1] tracking-[-0.04em] leading-tight">
                THE DECISIONS THAT MATTER IN AI PRODUCTS.
              </h2>
              <p className="font-inter text-sm sm:text-base text-[#bdb8b0] leading-relaxed">
                Shipping an LLM wrapper is easy. Deciding when to constrain outputs, when to abstain,
                and what friction to delete is the actual product job.
              </p>

              <div className="space-y-2 pt-2">
                {AI_DECISION_PRINCIPLES.map((item) => {
                  const active = item.id === activePrinciple.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActivePrincipleId(item.id)}
                      className={cn(
                        'w-full text-left p-4 border transition-all flex items-center justify-between gap-3',
                        active
                          ? 'border-[#f4521c] bg-[#050609] text-[#ece8e1]'
                          : 'border-[#292929] bg-[#050609]/50 text-[#8a8a8a] hover:text-[#ece8e1]'
                      )}
                    >
                      <span className="font-mono text-xs uppercase font-bold">{item.label}</span>
                      <ArrowRight
                        className={cn(
                          'w-4 h-4 shrink-0',
                          active ? 'text-[#f4521c]' : 'text-[#8a8a8a]'
                        )}
                      />
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-[#292929] bg-[#050609] p-6 sm:p-8 space-y-6">
                <div className="space-y-2 border-b border-[#292929] pb-5">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#f4521c] font-bold">
                    {activePrinciple.label}
                  </span>
                  <h3 className="font-inter font-black text-xl sm:text-2xl text-[#ece8e1]">
                    {activePrinciple.question}
                  </h3>
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#8a8a8a] block">
                    PRODUCT DECISION
                  </span>
                  <p className="font-inter font-bold text-base sm:text-lg text-[#ece8e1]">
                    {activePrinciple.decision}
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#8a8a8a] block">
                    WHY IT WORKED
                  </span>
                  <p className="font-inter text-sm text-[#bdb8b0] leading-relaxed">
                    {activePrinciple.why}
                  </p>
                </div>

                <div className="border border-[#292929] border-l-2 border-l-[#f4521c] bg-[#0b0c10] p-4 flex items-start gap-3">
                  <Scale className="w-4 h-4 text-[#f4521c] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#f4521c] font-bold block">
                      EXPLICIT TRADE-OFF
                    </span>
                    <p className="font-inter text-xs sm:text-sm text-[#ece8e1] mt-1">
                      {activePrinciple.tradeOff}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          05 · PORTFOLIO BUILT LIKE A PRODUCT (META PROOF)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="py-20 sm:py-24 border-b border-[#292929] bg-[#050609]"
        aria-label="Portfolio Product Thinking"
      >
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="label-mono !text-[#f4521c] flex items-center gap-2">
                <span className="w-2 h-2 bg-[#f4521c]" />
                05 // PORTFOLIO AS A PRODUCT
              </span>
              <h2 className="font-inter font-black uppercase text-3xl sm:text-4xl text-[#ece8e1] tracking-[-0.04em] leading-tight">
                IF THE PORTFOLIO ISN&apos;T USABLE, IT UNDERCUTS THE MESSAGE.
              </h2>
              <p className="font-inter text-sm sm:text-base text-[#bdb8b0] leading-relaxed">
                Instead of burying reviewers under 15 wireframe screenshots and vague adjectives,
                this site is structured to answer a hiring manager&apos;s 3 core questions in under
                60 seconds.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Target,
                  title: 'Zero Scroll Tax',
                  body: 'All 4 case studies are accessible in one interactive tab switcher with instant before/after metrics.',
                },
                {
                  icon: GitBranch,
                  title: 'Workflow Diffs > Mockups',
                  body: 'Every case includes a step-by-step Before vs. After toggle showing friction removed.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Trade-offs Up Front',
                  body: 'Highlights what was intentionally cut or delayed—because prioritization is the job.',
                },
                {
                  icon: Zap,
                  title: 'Iterated in Public',
                  body: 'Built as a live product on sakibziad.my, continuously refined for clarity and speed.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="border border-[#292929] bg-[#0b0c10] p-5 space-y-2"
                >
                  <card.icon className="w-4 h-4 text-[#f4521c]" />
                  <h3 className="font-inter font-bold text-sm uppercase text-[#ece8e1]">
                    {card.title}
                  </h3>
                  <p className="font-inter text-xs text-[#8a8a8a] leading-relaxed">{card.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          06 · DIRECT CTA
      ════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-[#0b0c10]" aria-label="Contact CTA">
        <div className="container-luxury max-w-3xl text-center space-y-6">
          <span className="label-mono !text-[#f4521c] block">
            // OPEN FOR AI PRODUCT MANAGER ROLES &amp; 0-TO-1 COLLABORATIONS
          </span>
          <h2 className="font-inter font-black uppercase text-3xl sm:text-5xl text-[#ece8e1] tracking-[-0.04em] leading-tight">
            WANT TO WALK THROUGH THE TRADE-OFFS LIVE?
          </h2>
          <p className="font-inter text-sm sm:text-base text-[#bdb8b0] leading-relaxed">
            Happy to share deeper product specs, evaluation sheets, and how I approach 0-to-1 AI
            workflows from discovery to shipped metrics.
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
              <a href="mailto:witlyn@sakibziad.my">witlyn@sakibziad.my</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
