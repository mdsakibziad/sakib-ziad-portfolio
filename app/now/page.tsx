import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { NOW_CONTENT as now, SEO_METADATA, pageMeta } from '@/lib/portfolio-content'
import { Heading } from '@/components/portfolio'

export const metadata = pageMeta('/now', SEO_METADATA.now)
const paths = [
  ['/projects/witlyn','Read the case study'],
  ['/projects/client-follow-up','Try the review example'],
  ['/writing','Read my notes'],
  ['/contact','Get in touch']
]

export default function NowPage(){
  return <article className="folio journal-container pb-16">
    <Heading tag={now.dateLabel} title={now.headline} intro={now.intro}/>
    {now.sections.map(({title,paragraphs},i)=><section className="split ruled py-10" key={title}>
      <h2 className="!text-[clamp(32px,3vw,43px)]">{title}</h2>
      <div className="proseBox space-y-3">{paragraphs.map(p=><p key={p}>{p}</p>)}
        <Link className="inlineLink" href={paths[i][0]}>{paths[i][1]} <ArrowRight size={16}/></Link>
      </div>
    </section>)}
  </article>
}
