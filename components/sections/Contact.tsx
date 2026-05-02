'use client'

import SectionLabel from '@/components/ui/SectionLabel'

export default function Contact() {
  return (
    <section id="contact" className="border-t border-border bg-foreground py-32 px-6">
      <div className="mx-auto max-w-xl text-center">
        <SectionLabel className="[&>span:first-child]:bg-white/10 [&>span:last-child]:bg-white/10 [&>span:not(:first-child):not(:last-child)]:text-accent-secondary">
          Get In Touch
        </SectionLabel>

        <h2 className="font-serif text-4xl font-normal leading-[1.2] tracking-[-0.01em] text-white">
          Ready to Begin
          <br />
          <em>Your Journey?</em>
        </h2>
        <p className="mt-4 font-sans text-base leading-[1.75] text-white/60">
          Our advisors are here to help you find the right programme.
        </p>

        <form
          className="mt-10 space-y-4 text-left"
          onSubmit={(e) => e.preventDefault()}
          noValidate
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="sr-only">Your name</label>
              <input
                id="name"
                type="text"
                placeholder="Your name"
                className="h-12 w-full rounded-md border border-white/20 bg-transparent px-4 font-sans text-sm text-white placeholder:text-white/40 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-foreground"
              />
            </div>
            <div>
              <label htmlFor="email" className="sr-only">Email address</label>
              <input
                id="email"
                type="email"
                placeholder="Email address"
                className="h-12 w-full rounded-md border border-white/20 bg-transparent px-4 font-sans text-sm text-white placeholder:text-white/40 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-foreground"
              />
            </div>
          </div>
          <div>
            <label htmlFor="message" className="sr-only">Your message</label>
            <textarea
              id="message"
              rows={4}
              placeholder="Your message"
              className="w-full rounded-md border border-white/20 bg-transparent px-4 py-3 font-sans text-sm text-white placeholder:text-white/40 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-foreground resize-none"
            />
          </div>
          <button
            type="button"
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-accent px-8 py-3 font-sans text-sm font-medium tracking-[0.06em] text-accent-foreground transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-accent-secondary hover:shadow-md active:translate-y-0 sm:w-auto"
          >
            Send Message
          </button>
        </form>

        <div className="mt-10 flex flex-col items-center gap-2 border-t border-white/10 pt-8">
          <a
            href="mailto:hello@abtagroup.com"
            className="font-sans text-sm text-white/60 transition-colors hover:text-white"
          >
            hello@abtagroup.com
          </a>
          <a
            href="tel:+442079460000"
            className="font-sans text-sm text-white/60 transition-colors hover:text-white"
          >
            +44 20 7946 0000
          </a>
        </div>
      </div>
    </section>
  )
}
