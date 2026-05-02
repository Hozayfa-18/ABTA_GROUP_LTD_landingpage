'use client'

import { useLanguage } from '@/lib/LanguageContext'
import { translations } from '@/lib/translations'
import SectionLabel from '@/components/ui/SectionLabel'

export default function About() {
  const { locale } = useLanguage()
  const t = translations[locale].about

  return (
    <section id="about" className="border-t border-border bg-background py-32 px-6">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-16 md:grid-cols-2">
        <div>
          <SectionLabel>{t.label}</SectionLabel>
          <h2 className="font-serif text-4xl font-normal leading-[1.2] tracking-[-0.01em] text-foreground">
            {t.heading}
          </h2>
          <p className="mt-6 font-sans text-base leading-[1.75] tracking-[0.01em] text-muted-foreground">
            {t.p1}
          </p>
          <p className="mt-4 font-sans text-base leading-[1.75] tracking-[0.01em] text-muted-foreground">
            {t.p2}
          </p>
        </div>

        <div className="flex h-80 items-center justify-center rounded-lg border border-border bg-muted">
          <span className="font-mono text-xs tracking-[0.1em] text-muted-foreground uppercase">
            {t.imagePlaceholder}
          </span>
        </div>
      </div>
    </section>
  )
}
