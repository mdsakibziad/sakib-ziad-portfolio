'use client'

import React from 'react'
import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/portfolio-content'

export function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const topEl = document.getElementById('top')
    if (topEl) {
      topEl.focus({ preventScroll: true })
    }
  }

  return (
    <footer
      className="bg-[#FAF9F6] text-[#191B1A] border-t border-[#D9DDD8]"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="journal-container py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#D9DDD8]">
          <div className="md:col-span-6 space-y-2.5">
            <p className="font-serif text-2xl text-[#191B1A]">{SITE_CONFIG.footer.identity}</p>
            <p className="text-base text-[#555D59] max-w-md leading-relaxed">
              {SITE_CONFIG.footer.availability}
            </p>
          </div>

          <div className="md:col-span-6 flex flex-col sm:flex-row md:justify-end gap-6 sm:gap-10 items-start sm:items-end">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {SITE_CONFIG.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[#555D59] hover:text-[#155847] transition-colors py-1 min-h-[44px] inline-flex items-center"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#555D59]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="journal-link py-1 min-h-[44px] inline-flex items-center"
            >
              LinkedIn
            </a>
            <span aria-hidden="true" className="text-[#D9DDD8]">
              /
            </span>
            <a
              href={SITE_CONFIG.mailto}
              className="journal-link py-1 min-h-[44px] inline-flex items-center"
            >
              Email
            </a>
            <span aria-hidden="true" className="text-[#D9DDD8]">
              /
            </span>
            <button
              type="button"
              onClick={handleBackToTop}
              className="journal-link py-1 min-h-[44px] inline-flex items-center cursor-pointer"
            >
              Back to top
            </button>
          </div>

          <p>{SITE_CONFIG.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
