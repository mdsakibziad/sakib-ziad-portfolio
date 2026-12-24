'use client'

import React, { useState } from 'react'
import { CONTACT_CONTENT, SITE_CONFIG } from '@/lib/portfolio-content'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function ContactForm({ canSend = false }: { canSend?: boolean }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'mailto_fallback'>(canSend ? 'idle' : 'mailto_fallback')
  const [fieldError, setFieldError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const validate = () => {
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedMessage = message.trim()

    if (!trimmedName) return 'Please enter your name.'
    if (trimmedName.length > 120) return 'Name must be 120 characters or fewer.'
    if (!trimmedEmail || !EMAIL_RE.test(trimmedEmail)) return 'Please enter a valid email address.'
    if (trimmedEmail.length > 254) return 'Email address is too long.'
    if (!trimmedMessage) return 'Please share a few lines about what is on your mind.'
    if (trimmedMessage.length > 4000) return 'Message must be 4000 characters or fewer.'
    return null
  }

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim() || 'Website visitor'}`)
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    )
    return `${SITE_CONFIG.mailto}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (status === 'submitting') return

    const err = validate()
    if (err) {
      if(status !== 'mailto_fallback') setStatus('idle')
      setFieldError(err)
      return
    }
    setFieldError(null)

    if (status === 'mailto_fallback') {
      window.location.href = buildMailtoHref()
      return
    }

    setStatus('submitting')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'general',
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          companyWebsite: honeypot,
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (res.ok && data.success) {
        setStatus('success')
        setName('')
        setEmail('')
        setMessage('')
        return
      }

      if (res.status === 503 || data.fallback === 'mailto') {
        setStatus('mailto_fallback')
        return
      }

      setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback: ignore if clipboard blocked
    }
  }

  return (
    <div className="min-w-0 border border-[#D9DDD8] bg-white p-5 sm:p-8 space-y-6">
      <h2 className="font-serif text-3xl text-[#191B1A] font-normal">
        {CONTACT_CONTENT.form.heading}
      </h2>

      <form onSubmit={handleSubmit} method="post" action="/api/contact" noValidate className="space-y-5">
        {/* Honeypot */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="contact-company-website">Leave this blank</label>
          <input
            id="contact-company-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-sm font-medium text-[#191B1A]">
            {CONTACT_CONTENT.form.nameLabel}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={120}
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-[#D9DDD8] text-[#191B1A] text-base focus:border-[#155847]"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-sm font-medium text-[#191B1A]">
            {CONTACT_CONTENT.form.emailLabel}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-[#D9DDD8] text-[#191B1A] text-base focus:border-[#155847]"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-message" className="block text-sm font-medium text-[#191B1A]">
            {CONTACT_CONTENT.form.messageLabel}
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            maxLength={4000}
            placeholder={CONTACT_CONTENT.form.messagePlaceholder}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-white border border-[#D9DDD8] text-[#191B1A] placeholder:text-[#555D59]/75 text-base focus:border-[#155847] resize-y"
          />
        </div>

        {fieldError && (
          <p role="alert" className="text-sm text-[#9B1C1C]">
            {fieldError}
          </p>
        )}

        {status === 'success' && (
          <p
            role="status"
            aria-live="polite"
            className="border-l-2 border-[#155847] pl-3 py-1 text-sm text-[#155847] font-medium"
          >
            {CONTACT_CONTENT.form.successMessage}
          </p>
        )}

        {status === 'error' && (
          <p
            role="alert"
            aria-live="assertive"
            className="border-l-2 border-[#9B1C1C] pl-3 py-1 text-sm text-[#9B1C1C]"
          >
            {CONTACT_CONTENT.form.errorMessage}
          </p>
        )}

        {status === 'mailto_fallback' && (
          <div
            role="status"
            aria-live="polite"
            className="border border-[#D9DDD8] bg-white p-4 space-y-2 text-sm text-[#555D59]"
          >
            <p>
              Server delivery isn&rsquo;t active right now. Clicking below opens a pre-filled
              message in your email app so you can send it directly.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <code className="text-[#191B1A] font-mono text-xs">{SITE_CONFIG.email}</code>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="journal-link text-xs min-h-[44px] inline-flex items-center"
              >
                {copied ? 'Copied' : 'Copy address'}
              </button>
            </div>
          </div>
        )}

        <div className="pt-1">
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 bg-[#155847] text-[#FAF9F6] text-base font-medium hover:bg-[#0F4235] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {status === 'submitting'
              ? CONTACT_CONTENT.form.submittingLabel
              : status === 'mailto_fallback'
                ? CONTACT_CONTENT.form.draftButtonLabel
                : CONTACT_CONTENT.form.submitLabel}
          </button>
        </div>
      </form>
    </div>
  )
}
