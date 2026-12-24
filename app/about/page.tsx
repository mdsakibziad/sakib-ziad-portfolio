import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ABOUT_CONTENT as about, SITE_CONFIG } from '@/lib/portfolio-content'
import { Invitation, Resume } from '@/components/portfolio'

export default function AboutPage(){
  return <article className="folio">
    <div className="journal-container">
      <section className="story band">
        <div><p className="label">About Sakib</p><h1>I came to product <em>through sales.</em></h1>
          <p className="lead">{about.introLead} <em>{about.introQuestion}</em> {about.introTail}</p>
          <p className="lead">{about.introSecond}</p>
          <div className="actions"><Resume/><Link className="inlineLink" href="/projects">Explore my projects <ArrowRight size={16}/></Link></div>
        </div>
        <div className="headshot"><Image src={SITE_CONFIG.portraitPath} alt={SITE_CONFIG.portraitAlt} width={510} height={600} sizes="(max-width:760px) 85vw, 390px" priority/></div>
      </section>
      <section className="split band ruled">
        <div><p className="label">Experience</p><h2>{about.journeyHeading}.</h2></div>
        <ol className="rows">{about.journey.map((j,i)=><li key={j.title}><span className="micro">0{i+1}</span><div><h3>{j.title}</h3><p>{j.body}</p></div></li>)}</ol>
      </section>
      <section className="split band ruled">
        <div><p className="label">Education & tools</p><h2>{about.aiHeading}.</h2></div>
        <div className="proseBox"><p>{about.aiBody}</p><Link className="inlineLink" href="/now">What I’m learning now <ArrowRight size={16}/></Link></div>
      </section>
    </div><Invitation/>
  </article>
}
