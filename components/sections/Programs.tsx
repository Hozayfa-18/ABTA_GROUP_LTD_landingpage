'use client'

import { useLanguage } from '@/lib/LanguageContext'
import { translations } from '@/lib/translations'
import SectionLabel from '@/components/ui/SectionLabel'
import Card from '@/components/ui/Card'

export default function Programs() {
  const { locale } = useLanguage()
  const t = translations[locale].programs

  return (
    <section id="programs" className="border-t border-border bg-card py-32 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <SectionLabel>{t.label}</SectionLabel>
          <h2 className="font-serif text-4xl font-normal leading-[1.2] tracking-[-0.01em] text-foreground">
            {t.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {t.items.map((program) => (
            <Card key={program.title} accentTop hoverEffect>
              <h3 className="font-serif text-xl font-semibold leading-[1.3] text-foreground">
                {program.title}
              </h3>
              <p className="mt-4 font-sans text-sm leading-[1.75] text-muted-foreground">
                {program.description}
              </p>
              <p className="mt-6 font-mono text-xs font-medium uppercase tracking-[0.1em] text-accent">
                {program.duration}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
