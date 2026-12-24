import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="journal-container py-24 sm:py-32">
      <div className="max-w-[65ch] space-y-6">
        <p className="journal-eyebrow">404 / PAGE NOT FOUND</p>
        <h1 className="journal-h1">This page doesn&rsquo;t exist.</h1>
        <p className="text-[#555D59] leading-relaxed">
          The link may be outdated or the address may have been mistyped. You can head back to the
          introduction or go straight to the projects.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 bg-[#155847] text-[#FAF9F6] text-base font-medium hover:bg-[#0F4235] transition-colors"
          >
            Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 border border-[#D9DDD8] text-[#191B1A] text-base font-medium hover:border-[#155847] hover:text-[#155847] transition-colors"
          >
            Projects
          </Link>
        </div>
      </div>
    </section>
  )
}
