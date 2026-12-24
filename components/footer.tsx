'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUp, ArrowUpRight } from 'lucide-react'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const pathname = usePathname()
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (pathname === '/') {
    return (
      <footer
        className="bg-[#fcf9f3] text-[#251f1b] border-t border-[#e0dad1]"
        role="contentinfo"
        aria-label="Site footer"
      >
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-[#e0dad1]">
            {/* Col 1 */}
            <div className="space-y-3">
              <p className="font-serif text-2xl text-[#251f1b]">
                Sakib Ziad<span className="text-[#cb7d34]">.</span>
              </p>
              <p className="font-inter text-sm text-[#4e4641] max-w-xs leading-relaxed">
                AI Product Manager building clear workflows, deterministic AI pipelines, and measurable user outcomes.
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4e4641]/75 pt-1">
                OPEN TO GLOBAL &amp; REMOTE ROLES.
              </p>
            </div>

            {/* Col 2 */}
            <div className="space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4e4641]/75 block">
                INDEX
              </span>
              <ul className="space-y-2 font-inter text-sm text-[#251f1b]">
                <li><Link href="/" className="hover:text-[#274e4c] transition-colors">Home</Link></li>
                <li><Link href="/work" className="hover:text-[#274e4c] transition-colors">Case Studies</Link></li>
                <li><Link href="/about" className="hover:text-[#274e4c] transition-colors">About</Link></li>
                <li><Link href="/contact" className="hover:text-[#274e4c] transition-colors">Contact</Link></li>
                <li><a href="/resume.pdf" download="Sakib_Ziad_Resume.pdf" className="hover:text-[#274e4c] transition-colors">Résumé (PDF)</a></li>
              </ul>
            </div>

            {/* Col 3 */}
            <div className="space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4e4641]/75 block">
                ELSEWHERE
              </span>
              <ul className="space-y-2 font-inter text-sm text-[#251f1b]">
                <li>
                  <a
                    href="https://www.linkedin.com/in/sakib-ziad-290104211/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#274e4c] transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/sakibziad/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#274e4c] transition-colors"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:witlyn@sakibziad.my"
                    className="hover:text-[#274e4c] transition-colors"
                  >
                    witlyn@sakibziad.my
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#4e4641]/75">
            <p>© {CURRENT_YEAR} Sakib Ziad</p>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[#251f1b] hover:text-[#274e4c] transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to top</span>
            </button>
          </div>
        </div>
      </footer>
    )
  }

  return (
    <footer
      className="relative bg-[#f4521c] text-[#050609] overflow-hidden select-none"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="container-luxury pt-16 sm:pt-24 pb-8">
        
        {/* ── 4-Column Header Grid (Exact Selora Characteristic) ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start pb-16 sm:pb-24">
          
          {/* Col 1: Identity & Statement */}
          <div className="md:col-span-4 space-y-4">
            <span className="label-mono text-[#050609]/70 text-[11px] block">
              IDX/SZ — {CURRENT_YEAR}
            </span>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-[-0.04em] text-[#050609] leading-none">
              Sakib Ziad
            </h2>
            <p className="font-inter text-sm font-semibold max-w-xs text-[#050609]/85 leading-snug">
              AI Product Manager building clear workflows, deterministic AI pipelines, and measurable user outcomes.
            </p>
          </div>

          {/* Col 2: Direct Contact & Studio */}
          <div className="md:col-span-4 space-y-4">
            <div>
              <a
                href="mailto:witlyn@sakibziad.my"
                className="text-lg sm:text-xl lg:text-2xl font-black tracking-tight text-[#050609] hover:opacity-75 transition-opacity block break-all sm:break-normal"
              >
                witlyn@sakibziad.my
              </a>
              <span className="font-mono text-xs uppercase tracking-wider text-[#050609]/75 block mt-1 font-bold">
                COMMERCIAL INTAKE
              </span>
            </div>

            <div className="pt-2 font-mono text-xs text-[#050609]/80 leading-relaxed font-semibold">
              <span className="text-[#050609] uppercase block font-bold mb-1">STUDIO 2026</span>
              <p>Witlyn Commercial Studio</p>
              <p>Direct-Response &amp; Performance</p>
              <p>Available Worldwide</p>
            </div>
          </div>

          {/* Col 3: Navigation Menu */}
          <div className="md:col-span-2 space-y-3 font-mono text-xs">
            <span className="text-[#050609]/60 uppercase tracking-widest font-bold block mb-2">
              MENU
            </span>
            <ul className="space-y-1.5 font-bold uppercase tracking-wide">
              <li><Link href="/" className="hover:opacity-70 transition-opacity">HOME</Link></li>
              <li><Link href="/work" className="hover:opacity-70 transition-opacity">CASE STUDIES</Link></li>
              <li><Link href="/insights" className="hover:opacity-70 transition-opacity">THINKING</Link></li>
              <li><Link href="/about" className="hover:opacity-70 transition-opacity">ABOUT</Link></li>
              <li><Link href="/contact" className="hover:opacity-70 transition-opacity">CONTACT</Link></li>
              <li><a href="/resume.pdf" download="Sakib_Ziad_Resume.pdf" className="hover:opacity-70 transition-opacity">RÉSUMÉ (PDF)</a></li>
              <li className="pt-2"><Link href="/privacy" className="text-[10px] text-[#050609]/75 hover:opacity-100">PRIVACY POLICY</Link></li>
              <li><Link href="/terms" className="text-[10px] text-[#050609]/75 hover:opacity-100">TERMS OF USE</Link></li>
            </ul>
          </div>

          {/* Col 4: Network & Social */}
          <div className="md:col-span-2 space-y-3 font-mono text-xs">
            <span className="text-[#050609]/60 uppercase tracking-widest font-bold block mb-2">
              SOCIAL
            </span>
            <ul className="space-y-1.5 font-bold uppercase tracking-wide">
              <li>
                <a href="https://www.linkedin.com/in/sakib-ziad-290104211/" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                  LINKEDIN
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/sakibziad/" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                  INSTAGRAM
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/sakibziad.21" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                  FACEBOOK
                </a>
              </li>
              <li>
                <a href="https://witlyn.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                  WITLYN STUDIO
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* ── Colossal Full-Bleed Wordmark (Edge-to-Edge Selora Parity) ── */}
      <div className="w-full overflow-hidden select-none pointer-events-none border-t border-[#050609]/20 pt-8 sm:pt-14 pb-1">
        <p className="font-inter font-black uppercase text-[clamp(2.6rem,18.8vw,32rem)] leading-[0.74] tracking-[-0.065em] text-[#050609] m-0 p-0 whitespace-nowrap text-center w-full">
          SAKIB ZIAD
        </p>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="container-luxury pb-8">
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-wider text-[#050609]/85 font-medium border-t border-[#050609]/20">
          <p>© {CURRENT_YEAR} Sakib Ziad. All work, all rights.</p>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-[#050609] font-bold hover:opacity-75 transition-opacity"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>BACK TO TOP</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
