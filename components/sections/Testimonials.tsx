import SectionLabel from '@/components/ui/SectionLabel'
import Card from '@/components/ui/Card'

const testimonials = [
  {
    quote:
      'ABTA transformed my career trajectory completely. The tutors were exceptional and the curriculum truly prepared me for the real world.',
    name: 'Sarah M.',
    detail: 'Graduate, 2024',
  },
  {
    quote:
      'The flexibility of the programme allowed me to study while working full-time. I never felt behind or unsupported.',
    name: 'James K.',
    detail: 'Diploma Student',
  },
  {
    quote:
      'I secured a role at a top firm within three months of completing my course. The career support team was invaluable.',
    name: 'Amina T.',
    detail: 'Short Course, 2023',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="border-t border-border bg-background py-32 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <SectionLabel>Student Stories</SectionLabel>
          <h2 className="font-serif text-4xl font-normal leading-[1.2] tracking-[-0.01em] text-foreground">
            What Our Students Say
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name} hoverEffect>
              <div className="font-serif text-5xl leading-none text-accent">&ldquo;</div>
              <p className="mt-4 font-sans text-sm leading-[1.75] text-muted-foreground">
                {t.quote}
              </p>
              <div className="mt-6 border-t border-border pt-4">
                <p className="font-sans text-sm font-semibold text-foreground">{t.name}</p>
                <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase">
                  {t.detail}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
