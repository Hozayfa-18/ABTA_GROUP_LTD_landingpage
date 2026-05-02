import SectionLabel from '@/components/ui/SectionLabel'

export default function About() {
  return (
    <section id="about" className="border-t border-border bg-background py-32 px-6">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-16 md:grid-cols-2">
        <div>
          <SectionLabel>About Us</SectionLabel>
          <h2 className="font-serif text-4xl font-normal leading-[1.2] tracking-[-0.01em] text-foreground">
            A Legacy of Learning Excellence
          </h2>
          <p className="mt-6 font-sans text-base leading-[1.75] tracking-[0.01em] text-muted-foreground">
            Founded to bridge the gap between ambition and achievement, ABTA
            Group has guided thousands of students toward meaningful careers and
            lifelong growth. We believe education should be accessible,
            rigorous, and transformative — not a privilege, but a pathway.
          </p>
          <p className="mt-4 font-sans text-base leading-[1.75] tracking-[0.01em] text-muted-foreground">
            With over a decade of experience, our programmes are built on a
            foundation of industry expertise, academic rigour, and genuine care
            for every learner who walks through our doors.
          </p>
        </div>

        {/* Image placeholder */}
        <div className="flex h-80 items-center justify-center rounded-lg border border-border bg-muted">
          <span className="font-mono text-xs tracking-[0.1em] text-muted-foreground uppercase">
            About Image
          </span>
        </div>
      </div>
    </section>
  )
}
