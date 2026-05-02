'use client'

import { useLanguage } from '@/lib/LanguageContext'
import { translations } from '@/lib/translations'

export default function Stats() {
  const { locale } = useLanguage()
  const { items } = translations[locale].stats

  return (
    <section id="stats" className="border-t border-border bg-card py-20 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {items.map((stat, index) => (
            <div key={stat.label} className="relative text-center">
              {index < items.length - 1 && (
                <span className="absolute right-0 top-1/2 hidden h-12 w-px -translate-y-1/2 bg-border md:block" />
              )}
              <div className="font-serif text-5xl font-normal text-accent">{stat.value}</div>
              <div className="mt-2 font-mono text-xs font-medium uppercase tracking-[0.1em] text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
