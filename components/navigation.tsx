'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/portfolio-content'
import { cn } from '@/lib/utils'

export function Navigation() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const isNavItemActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    closeButtonRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleClose = () => {
    setMenuOpen(false)
    requestAnimationFrame(() => triggerRef.current?.focus())
  }

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#D9DDD8]">
      <div className="journal-container">
        <nav
          className="flex items-center justify-between h-16 sm:h-20"
          aria-label="Primary navigation"
        >
          <Link
            href="/"
            className="font-serif text-2xl sm:text-[1.75rem] tracking-[-0.015em] text-[#191B1A] hover:text-[#155847] transition-colors py-2 min-h-[44px] inline-flex items-center"
          >
            {SITE_CONFIG.brandMark}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-7 lg:gap-9">
            {SITE_CONFIG.nav.map(({ label, href }) => {
              const active = isNavItemActive(href)
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'text-[15px] font-medium py-2 min-h-[44px] inline-flex items-center border-b-2 transition-colors duration-200',
                    active
                      ? 'text-[#155847] border-[#155847]'
                      : 'text-[#555D59] border-transparent hover:text-[#191B1A] hover:border-[#D9DDD8]'
                  )}
                >
                  {label}
                </Link>
              )
            })}
          </div>

          {/* Mobile Menu Trigger (>= 44px tap area) */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label="Open navigation menu"
            className="md:hidden inline-flex items-center gap-2 min-h-[44px] min-w-[44px] px-3 text-sm font-medium text-[#191B1A] border border-[#D9DDD8] bg-[#FAF9F6] hover:border-[#155847] transition-colors"
          >
            <Menu className="w-4 h-4" aria-hidden="true" />
            <span>Menu</span>
          </button>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 bg-[#FAF9F6] text-[#191B1A] flex flex-col justify-between p-5 sm:p-8 md:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#D9DDD8] pb-4">
            <Link
              href="/"
              onClick={handleClose}
              className="font-serif text-2xl text-[#191B1A] py-2 min-h-[44px] inline-flex items-center"
            >
              {SITE_CONFIG.brandMark}
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              aria-label="Close navigation menu"
              className="inline-flex items-center gap-2 min-h-[44px] min-w-[44px] px-3 text-sm font-medium text-[#191B1A] border border-[#D9DDD8] hover:border-[#155847] transition-colors"
            >
              <span>Close</span>
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <ul className="space-y-2 py-8" aria-label="Mobile pages">
            {SITE_CONFIG.nav.map(({ label, href }) => {
              const active = isNavItemActive(href)
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'block font-serif text-4xl py-2.5 min-h-[48px] transition-colors',
                      active ? 'text-[#155847] underline underline-offset-8' : 'text-[#191B1A]'
                    )}
                  >
                    {label}
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="border-t border-[#D9DDD8] pt-5 space-y-2 text-sm text-[#555D59]">
            <p className="font-medium text-[#191B1A]">{SITE_CONFIG.footer.identity}</p>
            <a href={SITE_CONFIG.mailto} className="journal-link inline-block py-1">
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
