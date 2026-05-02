import SectionLabel from '@/components/ui/SectionLabel'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-32"
    >
      {/* Ambient glow */}
      <div className="absolute h-96 w-96 rounded-full bg-accent/[0.02] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <SectionLabel>Education · Excellence · Growth</SectionLabel>

        <h1 className="mt-6 font-serif text-5xl font-normal leading-[1.1] tracking-[-0.02em] text-foreground sm:text-6xl md:text-7xl">
          Unlock Your Potential
          <br />
          <em>With ABTA Group</em>
        </h1>

        <p className="mx-auto mt-6 max-w-lg font-sans text-lg leading-[1.75] tracking-[0.01em] text-muted-foreground">
          Transforming ambitious learners into confident professionals through
          world-class education, expert mentorship, and internationally
          accredited programmes.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#contact"
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-accent px-8 py-3 font-sans text-sm font-medium tracking-[0.06em] text-accent-foreground shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-accent-secondary hover:shadow-md active:translate-y-0 sm:w-auto"
          >
            Get in Touch
          </a>
          <a
            href="#programs"
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-foreground bg-transparent px-8 py-3 font-sans text-sm font-medium tracking-[0.06em] text-foreground transition-all duration-200 ease-out hover:border-accent hover:bg-muted hover:text-accent sm:w-auto"
          >
            Our Programs
          </a>
        </div>
      </div>
    </section>
  )
}
