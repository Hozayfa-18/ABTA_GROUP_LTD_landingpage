'use client'

import { useLanguage } from '@/lib/LanguageContext'
import { translations } from '@/lib/translations'

export default function Navbar() {
  const { locale, toggle } = useLanguage()
  const t = translations[locale].navbar

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="font-serif text-lg font-semibold tracking-[0.05em] text-foreground"
        >
          ABTA GROUP LTD
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {(
            [
              { key: 'programs', href: '#programs' },
              { key: 'about', href: '#about' },
              { key: 'faq', href: '#faq' },
              { key: 'contact', href: '#contact' },
            ] as const
          ).map(({ key, href }) => (
            <li key={key}>
              <a
                href={href}
                className="font-sans text-sm font-medium tracking-[0.05em] text-muted-foreground transition-colors duration-200 hover:text-foreground"
              >
                {t.links[key]}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1 rounded-md border border-border p-0.5 md:flex">
            {(['en', 'tr'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => toggle(lang)}
                aria-pressed={locale === lang}
                className={`rounded px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-[0.08em] transition-colors duration-150 ${
                  locale === lang
                    ? 'bg-foreground text-background'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>

          <a
            href="#contact"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent px-4 py-2 font-sans text-sm font-medium tracking-[0.06em] text-accent-foreground transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-accent-secondary hover:shadow-md active:translate-y-0"
          >
            {t.cta}
          </a>
        </div>
      </nav>
    </header>
  )
}
