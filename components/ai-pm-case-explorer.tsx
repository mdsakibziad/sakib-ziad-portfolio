'use client'

import React, { useState } from 'react'
import { ArrowRight, CheckCircle2, GitBranch, Lightbulb, Scale, Sparkles, TrendingUp } from 'lucide-react'
import { AI_PM_CASE_STUDIES, type AiPmCaseStudy } from '@/lib/ai-pm-cases'
import { cn } from '@/lib/utils'

export function AiPmCaseExplorer() {
  const [selectedId, setSelectedId] = useState<string>(AI_PM_CASE_STUDIES[0].id)
  const [workflowView, setWorkflowView] = useState<'after' | 'before'>('after')

  const activeCase: AiPmCaseStudy =
    AI_PM_CASE_STUDIES.find((c) => c.id === selectedId) || AI_PM_CASE_STUDIES[0]

  return (
    <div className="space-y-8">
      {/* ── Case Selector Tabs (Product Navigation) ── */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
        role="tablist"
        aria-label="AI Product Case Studies"
      >
        {AI_PM_CASE_STUDIES.map((cs) => {
          const isActive = cs.id === activeCase.id
          return (
            <button
              key={cs.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSelectedId(cs.id)
                setWorkflowView('after')
              }}
              className={cn(
                'text-left p-4 border transition-all duration-200 flex flex-col justify-between gap-2',
                isActive
                  ? 'border-[#f4521c] bg-[#0b0c10] shadow-[0_0_0_1px_#f4521c]'
                  : 'border-[#292929] bg-[#050609] hover:border-[#ece8e1]/40'
              )}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className={cn(
                    'font-mono text-[10px] uppercase tracking-widest font-bold',
                    isActive ? 'text-[#f4521c]' : 'text-[#8a8a8a]'
                  )}
                >
                  CASE {cs.num}
                </span>
                <span className="font-mono text-[10px] text-[#8a8a8a]">{cs.metrics[0].after}</span>
              </div>
              <div>
                <p className="font-inter font-black uppercase text-sm text-[#ece8e1] tracking-tight">
                  {cs.product}
                </p>
                <p className="font-inter text-[11px] text-[#8a8a8a] line-clamp-1 mt-0.5">
                  {cs.domain}
                </p>
              </div>
            </button>
          )
        })}
      </div>

      {/* ── Active Case Study Card ── */}
      <div className="border border-[#292929] bg-[#0b0c10]">
        {/* Header */}
        <div className="p-6 sm:p-8 border-b border-[#292929] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#f4521c] font-bold">
                CASE {activeCase.num} // {activeCase.product}
              </span>
              <span className="text-[#292929]">•</span>
              <span className="font-mono text-[11px] text-[#8a8a8a] uppercase">
                {activeCase.role}
              </span>
              <span className="text-[#292929]">•</span>
              <span className="font-mono text-[11px] text-[#8a8a8a] uppercase">
                {activeCase.timeline}
              </span>
            </div>

            <h3 className="font-inter font-black text-2xl sm:text-3xl lg:text-4xl text-[#ece8e1] tracking-[-0.03em] leading-tight">
              {activeCase.headline}
            </h3>

            <p className="font-inter text-sm sm:text-base text-[#bdb8b0] leading-relaxed">
              {activeCase.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            {activeCase.stack.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 border border-[#292929] bg-[#050609] text-[#bdb8b0]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* ── 3️⃣ Show The Change: Concrete Metrics Bar ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#292929] bg-[#050609]">
          {activeCase.metrics.map((m, idx) => (
            <div
              key={m.label}
              className={cn(
                'p-5 space-y-1.5',
                idx !== activeCase.metrics.length - 1 ? 'border-b sm:border-b-0 sm:border-r border-[#292929]' : ''
              )}
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#8a8a8a] block">
                {m.label}
              </span>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="font-mono text-xs text-[#8a8a8a] line-through">{m.before}</span>
                <ArrowRight className="w-3 h-3 text-[#f4521c] shrink-0" />
                <span className="font-inter font-black text-xl sm:text-2xl text-[#ece8e1]">
                  {m.after}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#f4521c] font-bold">
                <TrendingUp className="w-3 h-3" />
                {m.delta}
              </span>
            </div>
          ))}
        </div>

        {/* ── 2️⃣ Narrative with Stakes: Problem → Why It Mattered → What I Did → Why It Worked ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#292929]">
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 border-b lg:border-b-0 lg:border-r border-[#292929]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#f4521c] font-bold block">
                  01 // THE PROBLEM
                </span>
                <p className="font-inter text-sm text-[#ece8e1] leading-relaxed">
                  {activeCase.narrative.problem}
                </p>
              </div>
              <div className="space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#f4521c] font-bold block">
                  02 // WHY IT MATTERED
                </span>
                <p className="font-inter text-sm text-[#bdb8b0] leading-relaxed">
                  {activeCase.narrative.whyItMattered}
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-[#292929] space-y-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#f4521c] font-bold block">
                03 // WHAT I DID (PRODUCT EXECUTION)
              </span>
              <ul className="space-y-2.5">
                {activeCase.narrative.whatIDid.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5 font-inter text-sm text-[#ece8e1]">
                    <CheckCircle2 className="w-4 h-4 text-[#f4521c] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-[#292929] space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#f4521c] font-bold block">
                04 // WHY IT WORKED
              </span>
              <p className="font-inter text-sm text-[#bdb8b0] leading-relaxed">
                {activeCase.narrative.whyItWorked}
              </p>
            </div>
          </div>

          {/* ── Right Column: Before vs After Workflow Diff ── */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-[#050609]/60 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#8a8a8a] font-bold">
                  WORKFLOW DIFF (HUMAN STORY)
                </span>
                <div className="inline-flex border border-[#292929] bg-[#050609]">
                  <button
                    type="button"
                    onClick={() => setWorkflowView('before')}
                    className={cn(
                      'px-3 py-1 font-mono text-[10px] uppercase transition-colors',
                      workflowView === 'before'
                        ? 'bg-[#292929] text-[#ece8e1] font-bold'
                        : 'text-[#8a8a8a] hover:text-[#ece8e1]'
                    )}
                  >
                    Before
                  </button>
                  <button
                    type="button"
                    onClick={() => setWorkflowView('after')}
                    className={cn(
                      'px-3 py-1 font-mono text-[10px] uppercase transition-colors',
                      workflowView === 'after'
                        ? 'bg-[#f4521c] text-[#050609] font-bold'
                        : 'text-[#8a8a8a] hover:text-[#ece8e1]'
                    )}
                  >
                    After
                  </button>
                </div>
              </div>

              <div className="border border-[#292929] bg-[#0b0c10] p-5 space-y-2.5">
                {(workflowView === 'after'
                  ? activeCase.workflowComparison.afterSteps
                  : activeCase.workflowComparison.beforeSteps
                ).map((line, i) => (
                  <div
                    key={i}
                    className={cn(
                      'p-2.5 border font-mono text-xs',
                      workflowView === 'after'
                        ? 'border-[#f4521c]/40 bg-[#f4521c]/5 text-[#ece8e1]'
                        : 'border-[#292929] bg-[#050609] text-[#8a8a8a]'
                    )}
                  >
                    {line}
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[#292929] bg-[#0b0c10] p-4 flex items-center gap-3">
              <Sparkles className="w-4 h-4 text-[#f4521c] shrink-0" />
              <p className="font-inter text-xs text-[#bdb8b0]">
                Toggle <span className="text-[#ece8e1] font-semibold">Before / After</span> to inspect how steps were removed—not just restyled.
              </p>
            </div>
          </div>
        </div>

        {/* ── 4️⃣ Highlight The "Why" Moments ── */}
        <div className="p-6 sm:p-8 bg-[#050609]">
          <div className="flex items-center justify-between mb-5">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#f4521c] font-bold">
              THE &ldquo;WHY&rdquo; MOMENTS — INTERVIEW-READY LOGIC
            </span>
            <span className="font-mono text-[10px] text-[#8a8a8a] hidden sm:inline">
              INSIGHT · DIRECTION SHIFT · TRADE-OFF
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border border-[#292929] bg-[#0b0c10] p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#f4521c]">
                <Lightbulb className="w-4 h-4" />
                <span className="font-mono text-[10px] uppercase tracking-widest font-bold">
                  THE INSIGHT
                </span>
              </div>
              <p className="font-inter text-xs sm:text-sm text-[#bdb8b0] leading-relaxed">
                {activeCase.whyMoments.insight}
              </p>
            </div>

            <div className="border border-[#292929] bg-[#0b0c10] p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#f4521c]">
                <GitBranch className="w-4 h-4" />
                <span className="font-mono text-[10px] uppercase tracking-widest font-bold">
                  DECISION THAT SHIFTED DIRECTION
                </span>
              </div>
              <p className="font-inter text-xs sm:text-sm text-[#bdb8b0] leading-relaxed">
                {activeCase.whyMoments.decisionShift}
              </p>
            </div>

            <div className="border border-[#292929] border-l-2 border-l-[#f4521c] bg-[#0b0c10] p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#f4521c]">
                <Scale className="w-4 h-4" />
                <span className="font-mono text-[10px] uppercase tracking-widest font-bold">
                  THE TRADE-OFF &amp; WHY
                </span>
              </div>
              <p className="font-inter text-xs sm:text-sm text-[#ece8e1] leading-relaxed">
                {activeCase.whyMoments.tradeOff}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
