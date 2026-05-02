'use client'

import { useLanguage } from '@/lib/LanguageContext'
import { translations } from '@/lib/translations'
import SectionLabel from '@/components/ui/SectionLabel'
import Card from '@/components/ui/Card'

export default function Testimonials() {
  const { locale } = useLanguage()
  const t = translations[locale].testimonials

  return (
    <section id="testimonials" className="border-t border-border bg-background py-32 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <SectionLabel>{t.label}</SectionLabel>
          <h2 className="font-serif text-4xl font-normal leading-[1.2] tracking-[-0.01em] text-foreground">
            {t.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {t.items.map((item) => (
            <Card key={item.name} hoverEffect>
              <div className="font-serif text-5xl leading-none text-accent">&ldquo;</div>
              <p className="mt-4 font-sans text-sm leading-[1.75] text-muted-foreground">
                {item.quote}
              </p>
              <div className="mt-6 border-t border-border pt-4">
                <p className="font-sans text-sm font-semibold text-foreground">{item.name}</p>
                <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase">
                  {item.detail}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
