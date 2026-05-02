import SectionLabel from '@/components/ui/SectionLabel'
import Card from '@/components/ui/Card'

const programs = [
  {
    title: 'Professional Diplomas',
    description:
      'Industry-recognised qualifications built for career advancement. Accredited by leading awarding bodies and respected by employers across the UK and internationally.',
    duration: '6–12 months',
  },
  {
    title: 'Short Courses',
    description:
      'Focused, flexible learning designed to fit around your life. Gain practical skills and recognised certificates in as little as four weeks.',
    duration: '4–12 weeks',
  },
  {
    title: 'Mentorship & Coaching',
    description:
      'One-to-one guidance from experienced industry professionals. Tailored to your goals, career stage, and the specific challenges you face.',
    duration: 'Flexible',
  },
]

export default function Programs() {
  return (
    <section id="programs" className="border-t border-border bg-card py-32 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <SectionLabel>Our Programs</SectionLabel>
          <h2 className="font-serif text-4xl font-normal leading-[1.2] tracking-[-0.01em] text-foreground">
            What We Offer
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {programs.map((program) => (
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
