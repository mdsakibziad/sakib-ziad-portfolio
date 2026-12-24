import type { Metadata } from 'next'
import Link from 'next/link'
import { PROJECTS_CONTENT, SEO_METADATA, SITE_CONFIG } from '@/lib/portfolio-content'

export const metadata: Metadata = {
  title: SEO_METADATA.projects.title,
  description: SEO_METADATA.projects.description,
  alternates: { canonical: `${SITE_CONFIG.origin}/projects` },
  openGraph: {
    title: SEO_METADATA.projects.title,
    description: SEO_METADATA.projects.description,
    url: `${SITE_CONFIG.origin}/projects`,
  },
}

export default function ProjectsPage() {
  return (
    <div className="bg-[#FAF9F6] text-[#191B1A]">
      <section className="journal-container pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 border-b border-[#D9DDD8]">
        <div className="max-w-[65ch] space-y-6">
          <p className="journal-eyebrow">{PROJECTS_CONTENT.eyebrow}</p>
          <h1 className="journal-h1">{PROJECTS_CONTENT.headline}</h1>
          <p className="text-[#555D59] leading-[1.55]">{PROJECTS_CONTENT.intro}</p>
        </div>
      </section>

      <section className="journal-container py-12 sm:py-16">
        <div className="divide-y divide-[#D9DDD8] border-t border-b border-[#D9DDD8]">
          {PROJECTS_CONTENT.items.map((project) => (
            <article
              key={project.num}
              className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              <div className="lg:col-span-4 space-y-2">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-mono text-xs text-[#155847]">{project.num}</span>
                  <h2 className="font-serif text-3xl text-[#191B1A] font-normal">
                    {project.title}
                  </h2>
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#555D59]">
                  {project.status}
                </p>
              </div>

              <div className="lg:col-span-8 space-y-4 max-w-[65ch]">
                <h3 className="font-semibold text-xl text-[#191B1A]">{project.subtitle}</h3>

                {'body' in project ? (
                  <p className="text-[#555D59] leading-[1.55]">{project.body}</p>
                ) : (
                  <div className="space-y-4">
                    {project.paragraphs.map((p, idx) => (
                      <p key={idx} className="text-[#555D59] leading-[1.55]">
                        {p}
                      </p>
                    ))}
                  </div>
                )}

                <div className="pt-2">
                  <Link
                    href={project.href}
                    className="journal-link inline-flex items-center min-h-[44px]"
                  >
                    {project.cta}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
