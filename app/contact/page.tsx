import { CONTACT_CONTENT, SITE_CONFIG } from '@/lib/portfolio-content'
import { ContactForm } from '@/components/contact-form'

export default function ContactPage() {
  return (
    <div className="bg-[#FAF9F6] text-[#191B1A]">
      <section className="journal-container pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 border-b border-[#D9DDD8]">
        <div className="max-w-[65ch] space-y-6">
          <p className="journal-eyebrow">{CONTACT_CONTENT.eyebrow}</p>
          <h1 className="journal-h1">{CONTACT_CONTENT.headline}</h1>
          <p className="text-[#555D59] leading-[1.55]">{CONTACT_CONTENT.intro}</p>
        </div>
      </section>

      <section className="journal-container py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Invitations & Direct Links */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6 divide-y divide-[#D9DDD8] border-b border-[#D9DDD8] pb-8">
              {CONTACT_CONTENT.prompts.map((prompt) => (
                <section key={prompt.title} className="pt-6 first:pt-0 space-y-2">
                  <h2 className="font-semibold text-lg sm:text-xl text-[#191B1A]">
                    {prompt.title}
                  </h2>
                  <p className="text-[#555D59] leading-[1.55]">{prompt.body}</p>
                </section>
              ))}
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-base">
                <a
                  href={SITE_CONFIG.mailto}
                  className="journal-link min-h-[44px] inline-flex items-center"
                >
                  Email Sakib
                </a>
                <span aria-hidden="true" className="text-[#D9DDD8]">
                  /
                </span>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="journal-link min-h-[44px] inline-flex items-center"
                >
                  Connect on LinkedIn
                </a>
              </div>

              <div className="space-y-1 text-sm text-[#555D59]">
                <p>
                  <a href={SITE_CONFIG.mailto} className="hover:text-[#155847] transition-colors">
                    {SITE_CONFIG.email}
                  </a>
                </p>
                <p>
                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#155847] transition-colors"
                  >
                    {SITE_CONFIG.linkedinLabel}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  )
}
