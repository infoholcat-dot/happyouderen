'use client'

import { useState } from 'react'
import type { Dictionary } from '@/translations'

// ============================================================
// 📧 CONTACTFORMULIER CONFIGURATIE
//
// OPTIE 1 — Formspree (aanbevolen, gratis):
//   1. Ga naar https://formspree.io en maak een gratis account
//   2. Maak een nieuw formulier aan
//   3. Plak uw Form ID hieronder (bijv. 'xpznkqrg')
//
// OPTIE 2 — Fallback e-mail (opent e-mailprogramma van de gebruiker)
//   Laat FORMSPREE_FORM_ID leeg ('') en vul uw e-mailadres in
// ============================================================
const FORMSPREE_FORM_ID = '' // bijv. 'xpznkqrg'
const CONTACT_EMAIL = 'info@happyouderen.nl'

interface Props {
  dict: Dictionary
}

type Status = 'idle' | 'sending' | 'success' | 'error'

export default function ContactForm({ dict }: Props) {
  const [status, setStatus] = useState<Status>('idle')
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    try {
      if (FORMSPREE_FORM_ID) {
        const res = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })
        if (res.ok) {
          setStatus('success')
          setFormData({ name: '', organization: '', email: '', phone: '', message: '' })
        } else {
          setStatus('error')
        }
      } else {
        // Fallback: open email client
        const subject = `Aanvraag van ${formData.name} — ${formData.organization}`
        const body = [
          `Naam: ${formData.name}`,
          `Organisatie: ${formData.organization}`,
          `E-mail: ${formData.email}`,
          `Telefoon: ${formData.phone || '—'}`,
          ``,
          `Bericht:`,
          formData.message,
        ].join('\n')
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
        setStatus('idle')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputClass =
    'w-full px-4 py-3 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent transition-all text-stone-900 placeholder-stone-400'
  const labelClass = 'block text-sm font-medium text-stone-700 mb-2'

  return (
    <section id="contact" className="py-24 bg-orange-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Info */}
          <div>
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 rounded-full px-4 py-2 text-sm font-semibold mb-6">
              {dict.contact.badge}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6">
              {dict.contact.title}
            </h2>
            <p className="text-xl text-stone-600 leading-relaxed mb-10">
              {dict.contact.subtitle}
            </p>

            {/* Direct contact */}
            <div className="mb-10">
              <p className="text-stone-500 font-medium mb-3">{dict.contact.directContact}</p>
              <a
                href={`mailto:${dict.contact.email}`}
                className="inline-flex items-center gap-3 text-orange-600 hover:text-orange-700 font-semibold text-lg transition-colors"
              >
                <span className="text-2xl">✉️</span>
                {dict.contact.email}
              </a>
            </div>

            {/* Trust items */}
            <div className="grid grid-cols-2 gap-4">
              {dict.contact.trustItems.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-stone-700 text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10">
            {status === 'success' ? (
              <div className="text-center py-8">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold text-stone-900 mb-3">Verstuurd!</h3>
                <p className="text-stone-600">{dict.contact.form.success}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>{dict.contact.form.name} *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={dict.contact.form.namePlaceholder}
                      required
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>{dict.contact.form.organization} *</label>
                    <input
                      type="text"
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                      placeholder={dict.contact.form.organizationPlaceholder}
                      required
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>{dict.contact.form.email} *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={dict.contact.form.emailPlaceholder}
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>{dict.contact.form.phone}</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={dict.contact.form.phonePlaceholder}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>{dict.contact.form.message} *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={dict.contact.form.messagePlaceholder}
                    required
                    rows={5}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {status === 'error' && (
                  <p className="text-red-600 text-sm bg-red-50 px-4 py-3 rounded-xl">
                    {dict.contact.form.error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-semibold py-4 rounded-xl text-lg transition-all hover:shadow-lg"
                >
                  {status === 'sending'
                    ? dict.contact.form.sending
                    : dict.contact.form.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
