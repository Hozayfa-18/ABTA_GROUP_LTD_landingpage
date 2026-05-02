'use client'

import { useState } from 'react'
import { useLanguage } from '@/lib/LanguageContext'
import { translations } from '@/lib/translations'
import SectionLabel from '@/components/ui/SectionLabel'

export default function FAQ() {
  const { locale } = useLanguage()
  const t = translations[locale].faq
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="border-t border-border bg-card py-32 px-6">
      <div className="mx-auto max-w-2xl">
        <div className="mb-16 text-center">
          <SectionLabel>{t.label}</SectionLabel>
          <h2 className="font-serif text-4xl font-normal leading-[1.2] tracking-[-0.01em] text-foreground">
            {t.heading}
          </h2>
        </div>

        <div className="divide-y divide-border">
          {t.items.map((faq, index) => (
            <div key={faq.question}>
              <button
                onClick={() => toggle(index)}
                aria-expanded={openIndex === index}
                className="flex min-h-[44px] w-full items-center justify-between py-5 text-left touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <span className="font-sans text-base font-medium text-foreground">
                  {faq.question}
                </span>
                <span className="ml-6 shrink-0 font-sans text-xl font-light text-accent">
                  {openIndex === index ? '−' : '+'}
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-200 ease-out ${
                  openIndex === index ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="font-sans text-sm leading-[1.75] text-muted-foreground">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
