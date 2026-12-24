import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { WITLYN_CASE_CONTENT as study, SEO_METADATA, pageMeta } from '@/lib/portfolio-content'
import { Heading } from '@/components/portfolio'

export const metadata = pageMeta('/projects/witlyn', SEO_METADATA.witlyn)

const frames=[
  {src:'solae/editorial/solae-photo-01',alt:'Solaé serum in a shaft of warm light',note:'Morning light sets the time of day. I still need to be able to read the brand on the bottle.'},
  {src:'lipea/editorial/lipea-photo-03',alt:'Lipéa packaging with a drop of glossy serum',note:'A close-up shows the finish. It cannot prove how the serum feels on someone’s lips.'},
  {src:'aura-purify/studio/aura-product-06',alt:'Amber cleanser becoming milky on a pale surface',note:'The change in texture is visible next to the pump. That connection matters more than a dramatic background.'},
]

export default function WitlynPage(){
  return <article className="folio journal-container storyPage">
    <Link className="inlineLink" href="/projects">← All projects</Link>
    <Heading tag={study.eyebrow} title={study.headline} intro={study.intro}/>
    <dl className="facts">
      <div><dt className="micro">My role</dt><dd>Founder & creative lead</dd></div>
      <div><dt className="micro">Scope</dt><dd>5 campaigns · 135+ assets</dd></div>
      <div><dt className="micro">Status</dt><dd>Independent portfolio work</dd></div>
    </dl>
    <section className="band split"><h2>{study.problemHeading}</h2><p className="proseBox">{study.problemBody}</p></section>
    <h2 className="ruled pt-12">{study.decisionsHeading}</h2>
    {study.decisions.map((d,i)=><section className="frame" key={d.brand}>
      <div className="shot"><Image src={'/images/'+frames[i].src+'.jpg'} alt={frames[i].alt} fill sizes="(max-width:760px) 93vw, 465px"/></div>
      <div><p className="label">0{i+1} &nbsp; / &nbsp; {d.brand}</p><h3>{d.title}</h3>
      <p className="lead">{d.body}</p>
      <div className="mt-7 border-l-2 border-[#376b58] pl-5"><p className="micro">Review note</p>
      <p className="text-[17px] mt-2">{frames[i].note}</p></div></div>
    </section>)}
    <section className="split ruled py-12"><h2>{study.reviewHeading}</h2>
      <div className="proseBox"><p>{study.reviewBody}</p><p className="mt-4">I’d keep the original brief beside the generated image. If a label changes or a shot implies a stronger claim, the frame goes back for another pass.</p></div>
    </section>
    <section className="split ruled py-12"><h2>{study.measureHeading}</h2>
      <div className="proseBox"><p>{study.measureBody}</p><p className="mt-4">I don’t have live campaign data. The asset count describes the scope of the work.</p></div>
    </section>
    <Link className="action" href={study.nextLink.href}>Next project · Client Follow-Up <ArrowRight size={17}/></Link>
  </article>
}
