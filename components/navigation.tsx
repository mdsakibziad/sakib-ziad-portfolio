'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { SITE_CONFIG as site } from '@/lib/portfolio-content'

export function Navigation() {
  const path = usePathname()
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const close = () => dialog.current?.close()
  useEffect(close, [path])
  useEffect(() => {
    const wide = matchMedia('(min-width: 768px)')
    wide.addEventListener('change', close)
    return () => wide.removeEventListener('change', close)
  }, [])
  const links = site.nav.map(({label, href}) => (
    <Link key={href} href={href} onClick={close}
      aria-current={path === href || path.startsWith(href + '/') ? 'page' : undefined}>
      {label}{href === '/contact' && <ArrowUpRight size={16} aria-hidden />}
    </Link>
  ))
  return <>
    <header className="sticky top-0 z-40 bg-[#FAF9F6] border-b border-[#D9DDD8]">
      <div className="journal-container flex items-center justify-between h-16 md:h-[74px]">
        <Link className="font-serif text-[30px]" href="/">{site.brandMark}</Link>
        <nav aria-label="Primary navigation" className="deskNav hidden md:flex">{links}</nav>
        <button className="md:hidden inline-flex gap-2 items-center text-sm min-h-11 px-2"
          ref={trigger} aria-expanded={open} aria-controls="mobile-menu" aria-label="Open navigation menu"
          onClick={() => { dialog.current?.showModal(); setOpen(true) }}>Menu <Menu size={19}/></button>
      </div>
    </header>
    <dialog id="mobile-menu" ref={dialog} aria-label="Mobile navigation"
      onClose={() => { setOpen(false); trigger.current?.focus({preventScroll:true}) }}>
      <div className="flex items-center justify-between border-b pb-3">
        <span className="font-serif text-[28px]">{site.brandMark}</span>
        <button onClick={close} aria-label="Close navigation menu" className="flex gap-2 items-center px-2 min-h-11 text-sm">Close <X size={18}/></button>
      </div>
      <nav aria-label="Mobile pages">{links}</nav>
      <a className="journal-link text-base py-3" href={site.mailto}>{site.email}</a>
    </dialog>
  </>
}
