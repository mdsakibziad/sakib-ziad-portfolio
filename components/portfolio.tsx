import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight, Download, Check, Clock3 } from 'lucide-react'
import { HOME_CONTENT, SITE_CONFIG } from '@/lib/portfolio-content'

export function Resume() {
  return <a className="action outlineBtn" href="/resume.pdf" download="Sakib-Ziad-AI-Product.pdf">Download résumé <Download size={16} aria-hidden/></a>
}

export function Heading({tag, title, intro}: {tag:string;title:string;intro:string}) {
  return <header className="pageHead">
    <p className="label">{tag}</p><h1>{title}</h1><p className="lead">{intro}</p>
  </header>
}

export function WorkCards() {
  return <div className="workGrid">
    {HOME_CONTENT.selectedWork.map((item,i)=><Link href={item.href} key={item.href} className="workTile">
      {i===0 ? <div className="triptych">
        {['solae/editorial/solae-photo-01','lipea/editorial/lipea-photo-01','aura-purify/studio/aura-product-03'].map((src,k)=>
          <div key={src}><Image src={'/images/'+src+'.jpg'} fill sizes="(max-width:740px) 32vw, 195px" alt={['Solaé serum in morning light','Lipéa lip serum','Aura Purify cleanser pump'][k]}/></div>)}
      </div> : <div className="demo" aria-hidden>
        <div className="sheet">
          <div className="flex items-center justify-between"><span className="micro">Call recap</span><span className="text-[#6c847d]">•••</span></div>
          <p>“Friday would be ideal.”</p>
          <div className="reviewLine"><Clock3 size={15}/> Friday <span>Needs confirmation</span></div>
          <div className="reviewLine"><Check size={16}/> Check with design <span>Next step</span></div>
        </div>
      </div>}
      <div className="tileText"><div className="micro">{item.num} &nbsp; / &nbsp; {item.status}</div>
        <h3>{item.title}<ArrowUpRight aria-hidden/></h3>
        <p>{item.summary}</p><span className="inlineLink">{item.cta} <ArrowRight size={16} aria-hidden/></span>
      </div>
    </Link>)}
  </div>
}

export function Invitation() {
  return <section className="invite"><div className="journal-container">
    <p className="label">Get in touch</p>
    <h2>What’s slowing your team down?</h2>
    <p>I’m open to remote roles in AI product management, product operations and implementation.</p>
    <div className="actions"><Link className="action" href="/contact">Let’s talk <ArrowUpRight size={17} aria-hidden/></Link>
    <a className="inlineLink" href={SITE_CONFIG.linkedinUrl}>LinkedIn <ArrowUpRight size={16} aria-hidden/></a></div>
  </div></section>
}
