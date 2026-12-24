import { pageMeta } from '@/lib/portfolio-content'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Heading } from '@/components/portfolio'
import { notes } from '@/lib/notes'

export const metadata = pageMeta('/writing',{title:'Writing | Sakib Ziad',description:'Notes on AI evaluation, client communication and reviewing generated work.'})

export default function Writing(){
  return <section className="folio journal-container pb-20">
    <Heading tag="Writing" title="Notes from the work." intro="Short essays on the moments when a person needs to check what AI got right."/>
    {notes.map(note=><Link className="split ruled group py-10" key={note.slug} href={'/writing/'+note.slug}>
      <span className="micro">{note.topic}</span>
      <div><h2 className="!text-[clamp(33px,3vw,45px)] group-hover:text-[#155847]">{note.title}</h2>
        <p className="lead">{note.intro}</p><span className="inlineLink">Read essay <ArrowUpRight size={17}/></span>
      </div>
    </Link>)}
  </section>
}
