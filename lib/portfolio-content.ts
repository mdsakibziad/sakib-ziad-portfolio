export interface SeoMeta {
  title: string
  description: string
}

export const SITE_CONFIG = {
  name: 'Sakib Ziad',
  brandMark: 'Sakib Ziad.',
  role: 'AI Product Manager',
  origin: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sakibziad.my').replace(/\/$/, ''),
  email: 'mdsakibziad@gmail.com',
  mailto: 'mailto:mdsakibziad@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/sakib-ziad/',
  linkedinLabel: 'linkedin.com/in/sakib-ziad',
  portraitPath: '/images/sakib-ziad.jpg',
  portraitAlt: 'Monochrome editorial portrait of Sakib Ziad, AI Product Manager',
  copyright: '© 2026 Sakib Ziad',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Projects', href: '/projects' },
    { label: 'Now', href: '/now' },
    { label: 'Writing', href: '/writing' },
    { label: 'Contact', href: '/contact' },
  ] as const,
  footer: {
    identity: 'Sakib Ziad · AI Product Manager',
    availability:
      'Open to remote roles in AI product management, product operations and implementation.',
  },
} as const

export const SEO_METADATA: Record<
  'home' | 'about' | 'projects' | 'witlyn' | 'clientFollowUp' | 'now' | 'contact',
  SeoMeta
> = {
  home: {
    title: 'Sakib Ziad | AI Product Manager',
    description:
      'Explore Sakib Ziad’s work in AI product management, from creative quality checks to tools for client communication and service delivery.',
  },
  about: {
    title: 'About Sakib Ziad | From Sales to AI Product',
    description:
      'How software sales, creative strategy and founding Witlyn shaped the way I approach AI product decisions.',
  },
  projects: {
    title: 'AI Product Case Studies and Concepts | Sakib Ziad',
    description:
      'See my work at Witlyn, a concept for safer client follow-ups and an exploration of bilingual voice interactions.',
  },
  witlyn: {
    title: 'Witlyn Case Study | Sakib Ziad',
    description:
      'The product has to survive the edit. Reviewing 135+ AI-assisted assets across five self-initiated campaigns.',
  },
  clientFollowUp: {
    title: 'Client Follow-Up Concept | Sakib Ziad',
    description:
      'Did we agree to Friday? Designing an AI follow-up assistant that separates client requests from confirmed commitments.',
  },
  now: {
    title: 'What I’m Working On | Sakib Ziad',
    description:
      'What I’m exploring in AI evaluation and client operations, and the kinds of remote product teams I’d like to join.',
  },
  contact: {
    title: 'Contact Sakib Ziad | AI Product and Operations',
    description:
      'Get in touch about remote product roles, AI implementation or a workflow your team wants to improve.',
  },
}

export function pageMeta(path: string, copy: SeoMeta) {
  const image = SITE_CONFIG.origin + '/opengraph-image'
  return {
    ...copy,
    alternates: { canonical: path },
    openGraph: { ...copy, url: path, siteName: SITE_CONFIG.name, images: [image] },
    twitter: { ...copy, card: 'summary_large_image' as const, images: [image] },
  }
}

export const HOME_CONTENT = {
  eyebrow: 'SAKIB ZIAD / AI PRODUCT MANAGER',
  headline: 'I design AI tools for the work that happens after a sale.',
  intro:
    'I’m Sakib Ziad. I’ve worked in software sales, creative strategy and AI automation. I’m interested in how small teams keep track of what they promised a client and catch mistakes before delivery.',
  primaryAction: { label: 'View my work', href: '/projects' },
  secondaryAction: { label: 'Get in touch', href: '/contact' },
  selectedWorkHeading: 'Selected work',
  selectedWork: [
    {
      num: '01',
      title: 'Witlyn',
      status: 'Independent case study',
      summary:
        'What happens when AI gets the lighting right and the product label wrong? My approach to reviewing 135+ assets across five self-initiated campaigns.',
      cta: 'Read the case study',
      href: '/projects/witlyn',
    },
    {
      num: '02',
      title: 'Client Follow-Up',
      status: 'Product concept',
      summary:
        'A client asks for Friday. The team hasn’t agreed. How should an AI assistant write the follow-up?',
      cta: 'Explore the concept',
      href: '/projects/client-follow-up',
    },
  ],
  decisionsHeading: 'How I make product decisions',
  decisions: [
    {
      title: 'Start with the handoff',
      body: 'I look at the moment one person passes work to another. What gets lost, and who has to chase it down?',
    },
    {
      title: 'Give AI a specific job',
      body: 'AI can pull a deadline from a conversation. The person responsible for delivery should confirm it.',
    },
    {
      title: 'Count the corrections',
      body: 'I want to know how much time a draft saves after review and which errors still make it through.',
    },
  ],
  closingLinks: [
    { label: 'More about me', href: '/about' },
    { label: 'What I’m doing now', href: '/now' },
  ],
} as const

export const ABOUT_CONTENT = {
  eyebrow: 'ABOUT SAKIB',
  headline: 'I came to product through sales.',
  introLead: 'In sales, I learned to listen for the question behind a question. When someone asks,',
  introQuestion: '“Can you deliver by Friday?”',
  introTail:
    'they might be planning a launch, booking a team or trying to keep a promise of their own.',
  introSecond:
    'That’s the part of product management I enjoy most. I want to understand what someone needs to do next and design the product around that moment.',
  journeyHeading: 'How I got here',
  journey: [
    {
      title: 'Customer conversations',
      body: 'At MyEureka, I helped customers compare products and decide what suited them. Explaining the same product to different people taught me how much the right answer depends on the buyer’s priorities.',
    },
    {
      title: 'From conversations to delivery',
      body: 'Working in software sales, I gathered requirements, followed up with clients and helped carry those details into delivery. A small ambiguity in a sales conversation could turn into a much bigger question for the team doing the work.',
    },
    {
      title: 'Founding Witlyn',
      body: 'At Witlyn, I learned how much a well-written brief matters. I researched audiences and competitor ads, wrote briefs and scripts, and directed AI-assisted visuals. I also checked the details a customer would notice, right down to the text on a package.',
    },
  ],
  aiHeading: 'Where AI fits',
  aiBody:
    'I studied computer science with a focus on AI at Lincoln University College in Malaysia. Today I use tools like n8n, APIs and language models to explore which parts of a workflow can be automated and where a person needs to make the call.',
  closingLinks: [
    { label: 'Explore my projects', href: '/projects' },
    { label: 'Contact me', href: '/contact' },
  ],
} as const

export const PROJECTS_CONTENT = {
  eyebrow: 'CASE STUDIES AND PERSONAL PROJECTS',
  headline: 'The decisions behind the work.',
  intro:
    'These projects cover creative production, client communication and voice interfaces. Each one starts with a moment where getting a small detail wrong could cost someone time or trust.',
  items: [
    {
      num: '01',
      title: 'Witlyn',
      status: 'COMPLETED / SELF-INITIATED CAMPAIGNS',
      subtitle: 'Keeping product details accurate across AI-generated visuals',
      body: 'Five campaign packages, 135+ assets and one recurring review question. Does the product on screen still match the brief?',
      cta: 'Read the Witlyn case study',
      href: '/projects/witlyn',
    },
    {
      num: '02',
      title: 'Client Follow-Up',
      status: 'PERSONAL PROJECT / PRODUCT CONCEPT',
      subtitle: 'When is a deadline a promise?',
      body: 'A proposed assistant for small service teams. It turns messy client notes into a draft reply and flags anything the team still needs to confirm.',
      cta: 'Read the product concept',
      href: '/projects/client-follow-up',
    },
    {
      num: '03',
      title: 'Bilingual voice assistant',
      status: 'PERSONAL PROJECT / DESIGN EXPLORATION',
      subtitle: 'Switching languages in the middle of a task',
      paragraphs: [
        'I explored a voice-first assistant for people who switch between Bangla and English. I tried a 3D interface and considered a speaking avatar. The question I came back to was simpler. How can someone check what the assistant heard before it takes action?',
        'My next test would be a mixed-language reminder. If I say “Kal at five,” the assistant should show tomorrow’s date and ask whether I mean morning or evening before saving it.',
      ],
      cta: 'See what I’m exploring now',
      href: '/now',
    },
  ],
} as const

export const WITLYN_CASE_CONTENT = {
  eyebrow: '01 / INDEPENDENT CASE STUDY',
  headline: 'The product has to survive the edit.',
  intro:
    'At Witlyn, I created five self-initiated campaign packages with more than 135 assets. I owned the work from audience research and creative direction through final review.',
  problemHeading: 'The problem',
  problemBody:
    'A beautiful shot can still fail the brief. A changed label can make a product look unfamiliar. A texture shot can suggest a benefit the product never promised. AI-assisted production made those details an important part of my review.',
  decisionsHeading: 'Three decisions from the work',
  decisions: [
    {
      brand: 'Solaé',
      title: 'Give the product a place in the day',
      body: 'I positioned the sun serum as part of a morning routine. That gave the storyboard a clear setting and kept the product at the centre of each shot.',
    },
    {
      brand: 'Lipéa',
      title: 'Show what the buyer might worry about',
      body: 'For a lip serum, “Will it feel sticky?” is a useful question to design around. I paired benefit-led opening lines with close-up texture shots so the viewer could see the finish.',
    },
    {
      brand: 'Aura Purify',
      title: 'Let the demonstration lead',
      body: 'The cleanser changes from gel to milk. I made that change the main event in the storyboard so the viewer could understand how the product works.',
    },
  ],
  reviewHeading: 'What I checked before approval',
  reviewBody:
    'I compared the packaging and typography with the reference, then checked the product’s appearance across shots. I reviewed the sequence against the original brief to see whether the opening claim and the visuals told the same story.',
  measureHeading: 'What I can measure',
  measureBody:
    'The five packages include briefs, strategy notes, hook videos and ad visuals. These were independent portfolio campaigns. For a live test, I’d compare two opening shots with the same audience and offer, then track how many viewers reached the product page.',
  nextLink: { prefix: 'Next project', label: 'Client Follow-Up', href: '/projects/client-follow-up' },
} as const

export const CLIENT_FOLLOW_UP_CONTENT = {
  eyebrow: '02 / PRODUCT CONCEPT',
  headline: 'Did we agree to Friday?',
  intro:
    'A small agency finishes a client call. The client wants the first draft by Friday. The designer needs to check capacity. Someone has to send a recap before the next meeting.',
  mistakeHeading: 'The mistake I’d design around',
  clientNoteLabel: 'Client note',
  clientNoteQuote: '“Friday would be ideal. Can your designer check?”',
  mistakeBody:
    'An AI summary that says “We’ll deliver on Friday” has just made a commitment on behalf of the team. A polished email makes that mistake easy to miss.',
  firstVersionHeading: 'What the first version would do',
  firstVersionBody:
    'The account manager pastes in the notes. The assistant separates confirmed decisions from open questions and shows the original sentence beside each proposed deadline. The account manager reviews the draft and sends it manually.',
  suggestedReplyLabel: 'Suggested reply',
  suggestedReplyQuote:
    '“I’ll check Friday with our designer and get back to you with a confirmed delivery date.”',
  whereAiHeading: 'Where I’d use AI',
  whereAiBody:
    'I’d use a language model to interpret informal wording and draft the reply. A simple rule would keep every unconfirmed date out of the list of agreed deadlines. The reviewer could correct a date or remove it entirely.',
  testHeading: 'How I’d test the idea',
  tests: [
    {
      title: 'Would a checklist work just as well?',
      body: 'I’d give account managers comparable sets of sample notes and ask them to write recaps with a checklist and with the assistant. I’d compare review time, missed action items and commitments that the client or team never made.',
    },
    {
      title: 'What would stop me from releasing it?',
      body: 'If the assistant saves time but introduces false promises, I’d keep it in testing. I’d inspect the failed examples and test a simpler version that only highlights unresolved questions.',
    },
  ],
  closingLinks: [
    { label: 'Back to projects', href: '/projects' },
    { label: 'Discuss this idea', href: '/contact' },
  ],
} as const

export const NOW_CONTENT = {
  dateLabel: 'DECEMBER 2026',
  headline: 'What I’m working on now.',
  intro:
    'I’m moving from creative strategy into AI product management. I’m most interested in the everyday work of small teams that sell a service and then have to deliver it.',
  sections: [
    {
      title: 'Documenting my work at Witlyn',
      paragraphs: [
        'I’m looking back at how I evaluated AI-generated work. For each campaign, I’m tracing one decision from the buyer’s concern to the brief, the visual and the final review.',
      ],
    },
    {
      title: 'Exploring client follow-up',
      paragraphs: [
        'I’m working through a question from software sales. Can an assistant help a team write a faster recap while keeping requests, estimates and commitments separate?',
        'The next step is to put a few difficult examples through a plain checklist. That will give me something concrete to compare an AI draft against.',
      ],
    },
    {
      title: 'Learning to evaluate AI',
      paragraphs: [
        'I’m looking at mistakes that sound reasonable. A summary can get every name and date right and still assign a task to the wrong person. I want to test for those errors and understand how much work it takes to catch them.',
      ],
    },
    {
      title: 'Looking for my next team',
      paragraphs: [
        'I’m open to remote roles in AI product management, product operations and AI implementation. I’d like to work closely with customers and engineers, especially on tools for sales, support or service delivery.',
      ],
    },
  ],
  closingLinks: [
    { label: 'Explore my work', href: '/projects' },
    { label: 'Get in touch', href: '/contact' },
  ],
} as const

export const CONTACT_CONTENT = {
  eyebrow: 'CONTACT SAKIB',
  headline: 'Let’s talk about your team.',
  intro:
    'If you’re hiring for a remote product role or exploring an AI workflow, I’d love to hear what your team is working on.',
  prompts: [
    {
      title: 'Hiring for a product role',
      body: 'Send me the role and a little about the customers I’d be working with. I’m especially interested in teams where I can spend time with users and help shape what gets built.',
    },
    {
      title: 'Have a workflow in mind?',
      body: 'Tell me where the work slows down, who gets involved and what a better outcome would look like. A short example is enough.',
    },
  ],
  form: {
    heading: 'Contact form',
    nameLabel: 'Your name',
    emailLabel: 'Email address',
    messageLabel: 'What’s on your mind?',
    messagePlaceholder:
      'How can I help? A few lines about the role, project or problem are plenty.',
    submitLabel: 'Send message',
    submittingLabel: 'Sending...',
    draftButtonLabel: 'Open email draft',
    successMessage: 'Thanks for reaching out. Your message is on its way to me.',
    errorMessage: 'Your message didn’t go through. Please try again or email me directly.',
  },
} as const
