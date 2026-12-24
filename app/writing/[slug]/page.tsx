import { pageMeta } from '@/lib/portfolio-content'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { notes } from '@/lib/notes'

type Props = {params:{slug:string}}
export const dynamicParams=false
export function generateStaticParams(){ return notes.map(({slug})=>({slug})) }
function find(slug:string){return notes.find(n=>n.slug===slug) ?? notFound()}
export function generateMetadata({params}:Props){
  const n=find(params.slug)
  return pageMeta('/writing/'+n.slug,{title:n.title+' | Sakib Ziad',description:n.intro})
}

export default function Essay({params}:Props){
  const n=find(params.slug)
  return <article className="folio journal-container !max-w-[875px] pb-24 pt-6">
    <Link href="/writing" className="inlineLink">← All writing</Link>
    <header className="pageHead">
      <p className="label">{n.topic} &nbsp; / &nbsp; Sakib Ziad</p>
      <h1 className="!text-[clamp(42px,5vw,66px)]">{n.title}</h1><p className="lead">{n.intro}</p>
    </header>
    {n.body.map(([title,text])=><section key={title} className="ruled py-8">
      <h2 className="!text-[36px]">{title}</h2>
      <p className="proseBox mt-4">{text}</p>
    </section>)}
    <Link className="inlineLink" href={n.href}>{n.action} <ArrowRight size={17}/></Link>
  </article>
}
