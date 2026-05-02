import SectionLabel from '@/components/ui/SectionLabel'

const benefits = [
  'Expert tutors with real-world industry experience',
  'Flexible study options: online, in-person, and hybrid',
  'Career support from enrolment to employment',
  'Internationally accredited qualifications',
]

export default function Benefits() {
  return (
    <section id="benefits" className="border-t border-border bg-background py-32 px-6">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-16 md:grid-cols-[1.3fr_0.7fr]">
        <div>
          <SectionLabel>Why Choose Us</SectionLabel>
          <h2 className="font-serif text-4xl font-normal leading-[1.2] tracking-[-0.01em] text-foreground">
            The ABTA Difference
          </h2>
          <ul className="mt-8 space-y-5">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-4">
                <span className="mt-1 font-sans text-base font-medium text-accent">—</span>
                <span className="font-sans text-base leading-[1.75] tracking-[0.01em] text-muted-foreground">
                  {benefit}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Abstract decorative graphic */}
        <div className="relative flex h-80 items-center justify-center overflow-hidden rounded-lg bg-muted">
          <div className="absolute inset-0 bg-gradient-to-br from-muted via-background to-muted" />
          <div className="absolute h-48 w-48 rounded-full border border-accent/20" />
          <div className="absolute h-32 w-32 rounded-full border border-accent/20" />
          <div className="absolute h-6 w-6 rounded-full bg-accent/10" />
          <div className="absolute bottom-8 right-8 h-16 w-16 rounded-full border border-accent/15" />
        </div>
      </div>
    </section>
  )
}
