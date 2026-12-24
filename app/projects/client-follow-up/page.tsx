import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CLIENT_FOLLOW_UP_CONTENT as concept, SEO_METADATA, pageMeta } from '@/lib/portfolio-content'
import { Heading } from '@/components/portfolio'
import { ReviewExample } from '@/components/review-example'

export const metadata = pageMeta('/projects/client-follow-up', SEO_METADATA.clientFollowUp)

export default function ClientFollowUp(){
  return <article className="folio journal-container storyPage">
    <Link className="inlineLink" href="/projects">← All projects</Link>
    <Heading tag={concept.eyebrow} title={concept.headline} intro={concept.intro}/>
    <dl className="facts">
      <div><dt className="micro">For</dt><dd>Agency account managers</dd></div>
      <div><dt className="micro">My role</dt><dd>Product design & evaluation plan</dd></div>
      <div><dt className="micro">Status</dt><dd>Concept · Untested</dd></div>
    </dl>
    <section className="split band"><h2>{concept.mistakeHeading}</h2>
      <div className="proseBox"><blockquote className="serif text-3xl text-[#155847] mb-4">“Friday would be ideal. Can your designer check?”</blockquote>{concept.mistakeBody}</div>
    </section>
    <ReviewExample/>
    <section className="band split">
      <div><p className="label">Proposed workflow</p><h2>{concept.firstVersionHeading}</h2><p className="lead">{concept.firstVersionBody}</p></div>
      <ol className="rows">{[
        ['Extract the evidence','Ask a language model for each task, owner and date, along with the exact phrase that supports it. Leave missing fields blank.'],
        ['Check the commitment','Match each quote against the source. Keep dates out of the agreed list until a person confirms them.'],
        ['Review the reply','Show source and draft together. Let the account manager edit, remove or confirm a date and send the reply manually.']
      ].map(([title,body],i)=><li key={title}><span className="micro">0{i+1}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol>
    </section>
    <section className="split ruled py-12"><div><p className="label">Evaluation plan</p><h2>{concept.testHeading}</h2></div>
      <div className="space-y-8">{concept.tests.map(t=><div key={t.title}><h3>{t.title}</h3><p className="lead">{t.body}</p></div>)}
      <p className="proseBox">I’d record review time per recap, count missed actions and flag every unsupported promise. The first test would include tentative dates, changed deadlines and unnamed owners.</p></div>
    </section>
    <div className="actions"><Link className="action" href="/contact">Discuss this idea <ArrowUpRight size={16}/></Link><Link className="inlineLink" href="/projects">Back to projects</Link></div>
  </article>
}
