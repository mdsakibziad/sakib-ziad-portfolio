export interface MetricDiff {
  label: string
  before: string
  after: string
  delta: string
}

export interface WhyMoments {
  insight: string
  decisionShift: string
  tradeOff: string
}

export interface AiPmCaseStudy {
  id: string
  num: string
  product: string
  role: string
  domain: string
  timeline: string
  headline: string
  summary: string
  metrics: MetricDiff[]
  narrative: {
    problem: string
    whyItMattered: string
    whatIDid: string[]
    whyItWorked: string
  }
  whyMoments: WhyMoments
  workflowComparison: {
    beforeSteps: string[]
    afterSteps: string[]
  }
  stack: string[]
}

export const AI_PM_CASE_STUDIES: AiPmCaseStudy[] = [
  {
    id: 'flowpilot-onboarding',
    num: '01',
    product: 'FLOWPILOT AI',
    role: 'AI Product Manager (Sample Case)',
    domain: 'B2B SaaS · Agentic Workflow Onboarding',
    timeline: '6-Week Sprint · Activation & UX',
    headline: 'Cutting AI workflow setup from 7 clicks to 4 — and eliminating Step 2 drop-off.',
    summary:
      'Redesigned the first-run AI agent setup flow by diagnosing blank-canvas paralysis and replacing raw model configuration with intent-based starter flows.',
    metrics: [
      { label: 'Setup Friction', before: '7 clicks', after: '4 clicks', delta: '-43% steps' },
      { label: 'Time to First Output', before: '52 sec', after: '22 sec', delta: '30s faster' },
      { label: 'Step 2 Drop-Off', before: '46%', after: '28%', delta: '-18 pts' },
      { label: 'Day-7 Retention', before: '21%', after: '34%', delta: '+62% lift' },
    ],
    narrative: {
      problem:
        'New signups were abandoning the AI workflow builder at Step 2 ("Configure Prompt & Tools") before ever running their first automation.',
      whyItMattered:
        'Users who failed to reach their first successful AI run within 60 seconds churned permanently. Acquisition spend was leaking right after signup.',
      whatIDid: [
        'Audited session recordings and funnel drop-offs across 1,200 new signups to isolate why Step 2 stalled.',
        'Replaced the empty system-prompt textarea and 12 model sliders with 3 intent-matched starter templates pre-populated with realistic sample data.',
        'Built an instant "Dry Run Preview" so users could verify output quality in 1 click before connecting live integrations.',
      ],
      whyItWorked:
        'Users did not want to become prompt engineers on minute one—they wanted proof the tool understood their job. Showing value first earned their trust to customize later.',
    },
    whyMoments: {
      insight:
        'Session replays showed users hovering over the blank prompt box for 25+ seconds, switching tabs, and never returning. The bottleneck was cognitive load, not missing features.',
      decisionShift:
        'Stopped iterating on tooltip copy and killed the multi-field configuration screen entirely in favor of a 1-click "Run with Sample Context" default.',
      tradeOff:
        'Hid 12 granular LLM parameters (temperature, top-p, retry logic) inside an optional "Advanced" drawer. Power users needed one extra click, but first-time activation jumped.',
    },
    workflowComparison: {
      beforeSteps: [
        '1. Create workspace',
        '2. Name agent & pick LLM provider',
        '3. Write raw system prompt from scratch',
        '4. Configure temperature & token limits',
        '5. Connect API key / webhook',
        '6. Map JSON output schema',
        '7. Run first test',
      ],
      afterSteps: [
        '1. Pick goal ("Triage Support" / "Summarize Calls")',
        '2. Auto-load pre-tuned template + sample input',
        '3. Click "Test Output" to see real result in 22s',
        '4. Connect live tool only after seeing value',
      ],
    },
    stack: ['Funnel Analytics', 'Intent Templates', 'LLM Defaults', 'Progressive Disclosure'],
  },
  {
    id: 'witlyn-ai-pipeline',
    num: '02',
    product: 'WITLYN ENGINE',
    role: 'Product Builder & Strategist',
    domain: 'AI Creative Systems · Production Automation',
    timeline: '0-to-1 System · Production',
    headline: 'Compressing a 6-week commercial production cycle into a deterministic 72-hour pipeline.',
    summary:
      'Turned an unstructured generative media workflow into a repeatable 3-stage product pipeline engineered for brand consistency and conversion metrics.',
    metrics: [
      { label: 'Production Cycle', before: '6 weeks', after: '72 hours', delta: '-92% time' },
      { label: 'Brief-to-Asset Steps', before: '9 handoffs', after: '3 stages', delta: '-67% handoffs' },
      { label: 'Revision Loops', before: '5 rounds', after: '1 round', delta: '-80% rework' },
      { label: '3-Sec Hook Hold Rate', before: '29%', after: '48%', delta: '+19 pts' },
    ],
    narrative: {
      problem:
        'Generative AI tools could produce thousands of images, yet brands rejected 80% of outputs because they looked synthetic, off-brand, and failed conversion standards.',
      whyItMattered:
        'Without deterministic quality control, AI production actually slowed teams down through endless prompt tweaking and manual retouching.',
      whatIDid: [
        'Structured creative direction into a fixed 3-stage pipeline: Friction Diagnosis → Hook Matrix → Multi-Ratio Output Specs.',
        'Standardized prompt constraints, lighting/texture parameters, and aspect-ratio safe zones (1:1, 4:5, 9:16) as reusable system templates.',
        'Added a human-in-the-loop quality gate before final rendering so brand equity never degraded.',
      ],
      whyItWorked:
        'Constraining the AI with domain-specific rules (instead of open-ended prompting) made outputs predictable, repeatable, and directly tied to ad performance.',
    },
    whyMoments: {
      insight:
        'Clients did not reject AI because of resolution—they rejected it because inconsistent lighting and broken product physics destroyed brand trust.',
      decisionShift:
        'Shifted from "open prompt experimentation" to a locked, modular spec-sheet system where every asset maps to a specific funnel stage.',
      tradeOff:
        'Sacrificed unlimited stylistic randomness for strict visual guardrails. Fewer "surprising" outputs, but 90%+ first-pass usability.',
    },
    workflowComparison: {
      beforeSteps: [
        '1. Unstructured brief',
        '2. Manual moodboarding',
        '3. Ad-hoc prompt guessing',
        '4. 5+ rounds of inconsistent outputs',
        '5. Manual resizing per channel',
      ],
      afterSteps: [
        '1. Structured friction & hook spec',
        '2. Locked brand-physics pipeline',
        '3. Deterministic multi-channel delivery in 72h',
      ],
    },
    stack: ['Workflow Systems', 'Human-in-the-Loop QA', 'Prompt Architecture', 'Conversion Metrics'],
  },
  {
    id: 'triagegpt-rag',
    num: '03',
    product: 'TRIAGEGPT COPILOT',
    role: 'AI Product Manager (Sample Case)',
    domain: 'Enterprise AI · RAG Support Copilot',
    timeline: '8-Week Build · Trust & Accuracy',
    headline: 'Cutting hallucination rate from 18% to 2.1% with strict confidence abstention.',
    summary:
      'Designed an internal support copilot that cites exact policy chunks and automatically routes low-confidence queries to humans instead of guessing.',
    metrics: [
      { label: 'Avg Resolution Time', before: '4.2 min', after: '38 sec', delta: '-85% time' },
      { label: 'Hallucination Rate', before: '18.0%', after: '2.1%', delta: '-88% errors' },
      { label: 'Tier-2 Escalations', before: '44%', after: '21%', delta: '-52% escalations' },
      { label: 'Agent Adoption', before: '31%', after: '86%', delta: '+55 pts' },
    ],
    narrative: {
      problem:
        'Support agents ignored the first version of the AI copilot because it occasionally fabricated refund policies with total confidence.',
      whyItMattered:
        'One wrong AI answer created legal and financial liability. Agents spent more time fact-checking the AI than writing replies manually.',
      whatIDid: [
        'Partnered with ML engineering to enforce strict RAG grounding with clickable inline policy citations on every claim.',
        'Defined a confidence threshold (< 0.78 similarity/rerank score) where the AI explicitly abstains and routes to a human queue.',
        'Added a 1-click "Flag Wrong Policy" feedback loop tied directly to stale knowledge-base articles.',
      ],
      whyItWorked:
        'Trust is a UX feature, not just a model metric. Once agents saw exact source citations and knew the AI would say "I am not sure" when uncertain, adoption surged.',
    },
    whyMoments: {
      insight:
        'Agents did not need the AI to answer 100% of tickets—they needed to be 100% sure the AI was not lying on the 75% it did answer.',
      decisionShift:
        'Introduced forced abstention ("Cannot verify from policy docs — escalate") instead of letting the LLM fall back on general pre-training.',
      tradeOff:
        'Accepted an 8% drop in autonomous ticket coverage in exchange for near-zero policy hallucination risk and 2.7x higher agent adoption.',
    },
    workflowComparison: {
      beforeSteps: [
        '1. Agent reads ticket',
        '2. Searches 40+ Notion/Confluence docs',
        '3. AI generates unverified guess',
        '4. Agent re-checks docs anyway',
      ],
      afterSteps: [
        '1. AI retrieves top policy chunks + cites lines',
        '2. High confidence -> 1-click approve & send',
        '3. Low confidence -> auto-abstain & escalate',
      ],
    },
    stack: ['RAG + Reranking', 'Confidence Thresholds', 'Inline Citations', 'Human Feedback Loop'],
  },
  {
    id: 'evalpulse-qa',
    num: '04',
    product: 'EVALPULSE GATE',
    role: 'AI Platform PM (Sample Case)',
    domain: 'LLMOps · Automated Evaluation & Routing',
    timeline: '4-Week Build · Reliability & Cost',
    headline: 'Replacing 3-day manual "vibe checks" with a 12-minute automated LLM eval gate.',
    summary:
      'Built an internal CI/CD evaluation pipeline and tiered model router that caught prompt regressions before production and cut inference spend by 60%.',
    metrics: [
      { label: 'Release QA Time', before: '3 days', after: '12 mins', delta: '-99% time' },
      { label: 'Silent Regressions', before: '4 / mo', after: '0 / mo', delta: '100% caught' },
      { label: 'Inference Cost', before: '$1.00x', after: '$0.40x', delta: '-60% cost' },
      { label: 'Golden Eval Suite', before: '0 cases', after: '240 cases', delta: 'Automated' },
    ],
    narrative: {
      problem:
        'Every time the team tweaked a prompt to fix one edge case, two other workflows silently broke in production days later.',
      whyItMattered:
        'Shipping AI features felt like guesswork. Engineers feared touching prompts, slowing product velocity and keeping expensive flagship models everywhere.',
      whatIDid: [
        'Curated a 240-case "Golden Dataset" from real production failures, edge cases, and high-value user intents.',
        'Integrated LLM-as-a-judge + deterministic format assertions into PR checks, blocking merges if faithfulness or latency regressed.',
        'Used eval scores to safely route 70% of simple classification tasks from a frontier model to a fast, low-cost model.',
      ],
      whyItWorked:
        'Turning subjective "prompt vibes" into pass/fail CI metrics gave the team confidence to ship faster and optimize cost without breaking UX.',
    },
    whyMoments: {
      insight:
        'Most production failures happened on boring formatting and edge-case inputs—not complex reasoning—which deterministic evals catch immediately.',
      decisionShift:
        'Made eval pass-rate a hard merge requirement for prompt changes, treating prompts like production code.',
      tradeOff:
        'Added 12 minutes to every prompt deployment and blocked quick unverified hotfixes, trading raw speed for zero silent regressions.',
    },
    workflowComparison: {
      beforeSteps: [
        '1. Edit prompt in playground',
        '2. Test 3–5 happy-path examples',
        '3. Ship to production',
        '4. Discover regression via user complaints',
      ],
      afterSteps: [
        '1. Edit prompt in PR',
        '2. Auto-run 240 golden evals + latency/cost diff',
        '3. Ship only when quality gate passes',
      ],
    },
    stack: ['LLM Evals', 'Golden Datasets', 'Model Routing', 'Cost/Latency Optimization'],
  },
]
