import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PROJECTS_CONTENT as projects, SEO_METADATA, pageMeta } from '@/lib/portfolio-content'
import { Heading, WorkCards, Invitation } from '@/components/portfolio'

export const metadata = pageMeta('/projects', SEO_METADATA.projects)

export default function ProjectsPage(){
  const voice=projects.items[2]
  return <div className="folio">
    <div className="journal-container">
      <Heading tag="Case studies & personal projects" title={projects.headline} intro={projects.intro}/>
      <h2 className="sr-only">Featured projects</h2><WorkCards/>
      <section id="voice" className="band split">
        <div className="voice">
          <div className="wave" aria-hidden>{[7,17,30,13,24,49,32,21,13,9,6,19,32,48,28,17,30,17,8,13,6].map((h,i)=><i key={i} style={{height:h}}/>)}</div>
          <p className="serif">“Kal at five.”</p><p className="text-sm">Tomorrow at 5 AM or 5 PM?</p>
          <div className="micro mt-6">Illustrative voice prompt</div>
        </div>
        <div><p className="label">03 &nbsp; / &nbsp; Design exploration</p><h2>{voice.title}</h2>
        {voice.paragraphs.map(p=><p key={p} className="lead">{p}</p>)}
        <Link className="inlineLink" href={voice.href}>{voice.cta} <ArrowRight size={16}/></Link></div>
      </section>
    </div><Invitation/>
  </div>
}
