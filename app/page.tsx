import { notes } from '@/lib/notes'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { HOME_CONTENT as home } from '@/lib/portfolio-content'
import { WorkCards, Resume, Invitation } from '@/components/portfolio'

const strengths = [
  ['Customer discovery','In software sales, I learned to ask what a customer needs to do next before writing down a requirement.'],
  ['Creative direction','I founded Witlyn and took five independent campaigns from audience research through final review.'],
  ['AI automation','I use n8n, APIs and language models to explore which steps a small team can hand off to software.'],
  ['Product judgment','A deadline in a client recap can put a team on the hook. I design checks for moments like that.'],
]

export default function HomePage(){
  return <div className="folio">
    <section className="journal-container hero">
      <div>
        <p className="label">Sakib Ziad &nbsp; / &nbsp; AI Product Manager</p>
        <h1>I design AI tools for the work that happens <em>after a sale.</em></h1>
        <p className="lead">I’ve worked in software sales, creative strategy and AI automation. I design tools that help small teams keep client promises and catch mistakes before delivery.</p>
        <div className="actions">
          <Link className="action" href="/projects">{home.primaryAction.label} <ArrowRight size={17} aria-hidden/></Link>
          <Resume/>
        </div>
        <Link href="/now" className="availability">Open to remote opportunities</Link>
      </div>
      <figure>
        <Image src="/images/sakib-ai-pm-hero.jpg" priority width={960} height={720} sizes="(max-width:760px) 94vw, 540px" alt="Sakib Ziad, surrounded by product discovery, strategy and roadmap notes"/>
      </figure>
    </section>
    <div className="strip"><div className="journal-container">
      <span className="micro">My background</span>
      <span>Software sales</span><b aria-hidden>✳</b><span>Creative strategy</span><b aria-hidden>✳</b><span>AI automation</span>
    </div></div>
    <section className="journal-container split band">
      <div><p className="label">Why me</p><h2>I’ve been on both sides of <em>the handoff.</em></h2>
      <Link className="inlineLink" href="/about">My story <ArrowRight size={17} aria-hidden/></Link></div>
      <div className="strengths">{strengths.map(([name,body])=><div key={name}><h3>{name}</h3><p>{body}</p></div>)}</div>
    </section>
    <section className="journal-container ruled band">
      <div className="sectionTitle"><h2>Selected <em>work.</em></h2><Link href="/projects" className="inlineLink">All projects <ArrowRight size={17} aria-hidden/></Link></div>
      <WorkCards/>
    </section>
    <section className="soft" id="decisions"><div className="journal-container split band">
      <div><p className="label">How I work</p><h2>{home.decisionsHeading}.</h2></div>
      <ol className="rows">{home.decisions.map((d,i)=><li key={d.title}>
        <span className="micro">0{i+1}</span><div><h3>{d.title}</h3><p>{d.body}</p></div>
      </li>)}</ol>
    </div></section>
    <section className="journal-container band split">
      <div><p className="label">AI in practice</p><h2>Where should AI <em>stop?</em></h2></div>
      <div className="proseBox"><p>Take a client call. A language model can suggest a follow-up. A rule can hold back unconfirmed dates. The person doing the work still decides what they can deliver.</p>
      <Link className="inlineLink" href="/projects/client-follow-up">See the review flow <ArrowRight size={17} aria-hidden/></Link></div>
    </section>
    <section className="journal-container split band ruled">
      <div><p className="label">From my notebook</p><h2>Recent <em>writing.</em></h2>
        <Link href="/writing" className="inlineLink">All essays <ArrowRight size={17}/></Link></div>
      <ul className="rows">{notes.map(n=><li key={n.slug}>
        <Link href={'/writing/'+n.slug} className="hover:text-[#155847]"><span className="micro">{n.topic}</span><h3 className="mt-2">{n.title}</h3></Link>
      </li>)}</ul>
    </section>
    <div className="journal-container pb-12"><div className="ruled pt-6 flex flex-wrap items-center gap-x-5">
      <span className="micro">Now</span><Link className="inlineLink !mt-0" href="/now">Exploring how to catch false commitments in client recaps <ArrowRight size={16}/></Link>
    </div></div>
    <Invitation/>
  </div>
}
