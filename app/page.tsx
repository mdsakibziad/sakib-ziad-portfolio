'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Cpu,
  GitBranch,
  Layers,
  Scale,
  ShieldCheck,
  Target,
  Zap,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AiPmCaseExplorer } from '@/components/ai-pm-case-explorer'
import { MaskText } from '@/components/mask-text'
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
          01 · HERO — POSITIONING & THINKING THESIS
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative pt-28 sm:pt-36 pb-16 sm:pb-20 border-b border-[#292929] overflow-hidden"
        aria-label="AI Product Manager Introduction"
      >
        <div className="container-luxury">
          {/* Top Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#292929] pb-4 mb-10">
            <span className="label-mono !text-[#f4521c] flex items-center gap-2">
              <span className="w-2 h-2 bg-[#f4521c]" />
              SAKIB ZIAD // AI PRODUCT MANAGER
            </span>
            <span className="label-mono text-[#8a8a8a]">
              SAMPLE PORTFOLIO · NARRATIVE &amp; DECISION LOGIC FIRST
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Narrative & Thesis */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 border border-[#292929] bg-[#0b0c10] px-3 py-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#f4521c] animate-pulse" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#bdb8b0]">
                  GOAL: SHOW HOW I THINK, AND WHY IT WORKED
                </span>
              </div>

              <h1 className="font-inter font-black uppercase text-4xl sm:text-6xl lg:text-[4.25rem] text-[#ece8e1] leading-[0.94] tracking-[-0.05em]">
                <MaskText
                  immediate
                  lines={[
                    'NOT A UI SLIDESHOW.',
                    <span key="accent" className="text-[#f4521c]">
                      AI PRODUCT THINKING
                    </span>,
                    'WITH REAL STAKES.',
                  ]}
                />
              </h1>

              <p className="font-inter text-base sm:text-xl text-[#bdb8b0] max-w-2xl leading-relaxed">
                Portfolios aren&apos;t about being visually impressive—they&apos;re about being{' '}
                <span className="text-[#ece8e1] font-semibold">strategically interesting</span>.
                Every case study below breaks down the context, the tension, the trade-off I made,
                and the human outcome.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button asChild className="btn-acid h-12 px-7 rounded-none">
                  <a href="#case-studies" className="flex items-center gap-2">
                    <span>EXPLORE CASE STUDIES</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="h-12 px-7 rounded-none border-[#292929] bg-[#0b0c10] text-[#ece8e1] hover:border-[#f4521c] hover:text-[#f4521c]"
                >
                  <Link href="/insights" className="flex items-center gap-2">
                    <span>READ PRODUCT NOTES</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right: Profile Card */}
            <div className="lg:col-span-4">
              <div className="border border-[#292929] bg-[#0b0c10] p-4 space-y-4">
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#292929] bg-black">
                  <Image
                    src="/images/sakib-ziad.jpeg"
                    alt="Sakib Ziad — AI Product Manager"
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#ece8e1] bg-black/75 px-2 py-1 border border-white/10">
                      0-TO-1 AI SYSTEMS · UX · EVALS
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="border border-[#292929] bg-[#050609] p-3">
                    <span className="font-mono text-[9px] text-[#8a8a8a] block">FOCUS</span>
                    <span className="font-inter font-bold text-[#ece8e1]">AI Workflows &amp; UX</span>
                  </div>
                  <div className="border border-[#292929] bg-[#050609] p-3">
                    <span className="font-mono text-[9px] text-[#8a8a8a] block">APPROACH</span>
                    <span className="font-inter font-bold text-[#f4521c]">Metrics &amp; Trade-offs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── 4-Pillar Framework Bar ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14 pt-10 border-t border-[#292929]">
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
          02 · INTERACTIVE CASE STUDIES (PROBLEM → WHY → WHAT → WHY IT WORKED)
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
          03 · DECISION LOGIC & TRADE-OFF PLAYBOOK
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
          04 · PORTFOLIO BUILT LIKE A PRODUCT (META PROOF)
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
          05 · DIRECT CTA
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
