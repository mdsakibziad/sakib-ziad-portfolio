import { ArrowUpRight, Mail } from 'lucide-react'
import { CONTACT_CONTENT as contact, SITE_CONFIG as site } from '@/lib/portfolio-content'
import { ContactForm } from '@/components/contact-form'

export const dynamic = 'force-dynamic'

export default function ContactPage(){
  return <div className="folio journal-container">
    <section className="contactGrid band">
      <div><p className="label">{contact.eyebrow}</p>
        <h1>Let’s talk about <em>your team.</em></h1>
        <p className="lead">{contact.intro}</p>
        <div className="mt-6 flex flex-col items-start">
          <a className="inlineLink !mt-0" href={site.mailto}><Mail size={18}/>{site.email}</a>
          <a className="inlineLink !mt-0" href={site.linkedinUrl}>Connect on LinkedIn <ArrowUpRight size={17}/></a>
        </div>
      </div>
      <ContactForm canSend={Boolean(process.env.RESEND_API_KEY)} />
    </section>
    <section className="workGrid ruled py-14">{contact.prompts.map(p=><div key={p.title}>
      <h2 className="!text-4xl">{p.title}</h2><p className="lead">{p.body}</p>
    </div>)}</section>
  </div>
}
