'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MaskText } from '@/components/mask-text'

export default function AboutPage() {
  const beliefs = [
    {
      num: '01',
      title: 'THINKING BEATS TEMPLATES',
      body: 'Most AI products fail not because the underlying model is weak, but because nobody defined the user tension, the trust boundary, or the fastest path to first value.',
    },
    {
      num: '02',
      title: 'EVALS OVER VIBES',
      body: 'Probabilistic systems cannot be managed with gut feelings. I treat prompts, retrieval, and model routing like production code—gated by golden datasets and clear latency/cost trade-offs.',
    },
    {
      num: '03',
      title: 'CONSTRAINTS CREATE CLARITY',
      body: 'Users do not want a blank prompt box and 12 model sliders. Removing steps—7 clicks down to 4—turns intimidating AI capabilities into habits people actually keep.',
    },
  ]

  const capabilities = [
    {
      num: '01',
      title: '0-TO-1 AI PRODUCT DISCOVERY',
      desc: 'Translating messy user workflows into structured AI interventions—identifying where deterministic rules beat LLMs and where generative systems create real leverage.',
    },
    {
      num: '02',
      title: 'ACTIVATION & ONBOARDING UX',
      desc: 'Diagnosing Step 2 drop-off and blank-canvas paralysis to compress time-to-first-value (TTFV) using intent templates, sample data, and progressive disclosure.',
    },
    {
      num: '03',
      title: 'RAG, CITATIONS & TRUST DESIGN',
      desc: 'Designing confidence thresholds, inline policy citations, and explicit abstention flows so users trust AI outputs in high-stakes workflows.',
    },
    {
      num: '04',
      title: 'LLM EVALUATION & COST ROUTING',
      desc: 'Building golden eval sets and CI regression gates that measure faithfulness, formatting, and latency—enabling safe tiered model routing.',
    },
    {
      num: '05',
      title: 'SYSTEMS & WORKFLOW AUTOMATION',
      desc: 'Hands-on experience turning multi-week manual creative/operational bottlenecks into repeatable 72-hour human-in-the-loop production pipelines.',
    },
    {
      num: '06',
      title: 'PRODUCT EXPERIMENTATION & ITERATION',
      desc: 'Shipping fast, tracking where users click or abandon, and iterating in public based on behavioral telemetry rather than opinions.',
    },
  ]

  return (
    <div className="bg-[#050609] text-[#ece8e1] min-h-screen selection:bg-[#f4521c] selection:text-[#050609] pt-28 sm:pt-36">
      {/* ── Top Meta Bar ── */}
      <div className="container-luxury border-b border-[#292929] pb-4 mb-12">
        <div className="flex items-center justify-between">
          <span className="label-mono !text-[#f4521c] flex items-center gap-2">
            <span className="w-2 h-2 bg-[#f4521c]" />
            ABOUT // SAKIB ZIAD
          </span>
          <span className="label-mono text-[#8a8a8a]">AI PRODUCT MANAGER</span>
        </div>
      </div>

      {/* ── Hero Intro ── */}
      <section className="pb-20 border-b border-[#292929]" aria-label="About Introduction">
        <div className="container-luxury grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h1 className="font-inter font-black uppercase text-4xl sm:text-6xl text-[#ece8e1] tracking-[-0.05em] leading-[0.94]">
              <MaskText
                immediate
                lines={[
                  'SYSTEMS THINKER.',
                  <span key="accent" className="text-[#f4521c]">
                    AI PRODUCT BUILDER.
                  </span>,
                ]}
              />
            </h1>
            <p className="font-inter text-base sm:text-lg text-[#bdb8b0] leading-relaxed max-w-2xl">
              I bridge user psychology, workflow architecture, and applied AI. My background spans
              building automated creative production systems (Witlyn) and structuring AI products
              around measurable human outcomes—fewer clicks, faster onboarding, and higher trust.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Button asChild className="btn-acid h-11 px-6 rounded-none">
                <Link href="/work" className="flex items-center gap-2">
                  <span>READ CASE STUDIES</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 px-6 rounded-none border-[#292929] text-[#ece8e1] hover:border-[#f4521c]"
              >
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <span>VIEW RÉSUMÉ</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-[#292929] bg-[#0b0c10] p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#292929]">
                <Image
                  src="/images/sakib-ziad.jpeg"
                  alt="Sakib Ziad"
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Beliefs ── */}
      <section className="py-20 border-b border-[#292929] bg-[#0b0c10]" aria-label="Product Beliefs">
        <div className="container-luxury">
          <div className="mb-10">
            <span className="label-mono !text-[#f4521c] block mb-2">OPERATING THESIS</span>
            <h2 className="font-inter font-black uppercase text-3xl sm:text-4xl text-[#ece8e1]">
              HOW I APPROACH AI PRODUCTS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {beliefs.map((b) => (
              <div key={b.num} className="border border-[#292929] bg-[#050609] p-6 space-y-3">
                <span className="font-mono text-xs text-[#f4521c] font-bold block">{b.num}</span>
                <h3 className="font-inter font-black uppercase text-lg text-[#ece8e1]">{b.title}</h3>
                <p className="font-inter text-sm text-[#bdb8b0] leading-relaxed">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Capabilities ── */}
      <section className="py-20 border-b border-[#292929]" aria-label="Core Capabilities">
        <div className="container-luxury">
          <div className="mb-10">
            <span className="label-mono !text-[#f4521c] block mb-2">CORE CAPABILITIES</span>
            <h2 className="font-inter font-black uppercase text-3xl sm:text-4xl text-[#ece8e1]">
              WHAT I BRING TO A PRODUCT TEAM
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap) => (
              <div
                key={cap.num}
                className="border border-[#292929] bg-[#0b0c10] p-6 space-y-3 hover:border-[#f4521c]/60 transition-colors"
              >
                <span className="font-mono text-xs text-[#f4521c] font-bold block">
                  {cap.num} // CAPABILITY
                </span>
                <h3 className="font-inter font-bold uppercase text-base text-[#ece8e1]">
                  {cap.title}
                </h3>
                <p className="font-inter text-xs sm:text-sm text-[#8a8a8a] leading-relaxed">
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-[#0b0c10]" aria-label="Contact CTA">
        <div className="container-luxury max-w-3xl text-center space-y-6">
          <h2 className="font-inter font-black uppercase text-3xl sm:text-5xl text-[#ece8e1] tracking-[-0.04em]">
            HIRING AN AI PRODUCT MANAGER?
          </h2>
          <p className="font-inter text-sm sm:text-base text-[#bdb8b0]">
            Let&apos;s talk about user friction, AI reliability, and shipping outcomes that matter.
          </p>
          <Button asChild className="btn-acid h-12 px-8 rounded-none">
            <Link href="/contact" className="flex items-center gap-2">
              <span>GET IN TOUCH</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
