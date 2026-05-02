const navLinks = [
  { label: 'Programs', href: '#programs' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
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
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="font-sans text-sm font-medium tracking-[0.05em] text-muted-foreground transition-colors duration-200 hover:text-foreground"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent px-4 py-2 font-sans text-sm font-medium tracking-[0.06em] text-accent-foreground transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-accent-secondary hover:shadow-md active:translate-y-0"
        >
          Get in Touch
        </a>
      </nav>
    </header>
  )
}
