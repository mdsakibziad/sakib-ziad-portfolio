'use client'

import Link from 'next/link'
import { ArrowUp } from 'lucide-react'
import { SITE_CONFIG as site } from '@/lib/portfolio-content'

export function Footer() {
  return <footer className="border-t border-[#D9DDD8]">
    <div className="journal-container py-12 text-[15px]">
      <div className="grid gap-8 md:grid-cols-[2fr_1fr_1fr] pb-9 border-b">
        <div><p className="font-serif text-[32px]">{site.brandMark}</p><p className="text-[#555D59]">{site.role}</p>
        <a href={site.mailto} className="journal-link inline-flex items-center min-h-11">{site.email}</a></div>
        <nav className="flex gap-x-5 flex-wrap md:flex-col items-start" aria-label="Footer navigation">{site.nav.map(n=>
          <Link key={n.href} className="min-h-11 inline-flex items-center hover:underline" href={n.href}>{n.label}</Link>)}</nav>
        <div className="flex flex-col items-start">
          <a className="journal-link py-3" href={site.linkedinUrl}>LinkedIn</a>
          <a className="journal-link py-3" href="/resume.pdf" download="Sakib-Ziad-AI-Product.pdf">Download résumé</a>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 text-sm text-[#555D59]">
        <span>{site.copyright}</span>
        <button className="inline-flex items-center gap-2 min-h-11" onClick={()=>{
          window.scrollTo({top:0}); document.getElementById('top')?.focus({preventScroll:true})
        }}>Back to top <ArrowUp size={16}/></button>
      </div>
    </div>
  </footer>
}
