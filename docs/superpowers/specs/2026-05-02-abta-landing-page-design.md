# ABTA GROUP LTD — Landing Page Design Spec

**Date:** 2026-05-02  
**Project:** ABTA GROUP LTD landing page  
**Stack:** Next.js 14 (App Router), Tailwind CSS, TypeScript, pnpm

---

## Overview

A single-page editorial landing page for ABTA GROUP LTD, an education company. Primary audience: students and learners. Primary CTA: contact the team. Design system: Serif editorial (Playfair Display + Source Sans 3, ivory/gold palette).

---

## Design System

### Fonts

Loaded via `next/font` or Google Fonts in `app/layout.tsx`:

- **Playfair Display** — all headings (h1–h3), display numbers, pull quotes
- **Source Sans 3** — body text, UI, navigation
- **IBM Plex Mono** — section labels (small caps pattern)

### Color Tokens

Defined as CSS custom properties in `app/globals.css`:

```css
:root {
  --background: #FAFAF8;
  --foreground: #1A1A1A;
  --muted: #F5F3F0;
  --muted-foreground: #6B6B6B;
  --accent: #B8860B;
  --accent-secondary: #D4A84B;
  --accent-foreground: #FFFFFF;
  --border: #E8E4DF;
  --border-hover: #C8C4BF;
  --card: #FFFFFF;
  --ring: #B8860B;
}
```

Tailwind extended in `tailwind.config.ts` to reference these tokens.

### Spacing

- Section vertical padding: `py-32` to `py-44`
- Container: `max-w-5xl mx-auto px-6`
- Card padding: `p-8` to `p-10`
- Grid gaps: `gap-8` to `gap-12`

### Section Label Pattern

Used at the top of every section:

```tsx
<div className="mb-6 flex items-center gap-4">
  <span className="h-px flex-1 bg-[var(--border)]" />
  <span className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-[var(--accent)]">
    Section Name
  </span>
  <span className="h-px flex-1 bg-[var(--border)]" />
</div>
```

---

## Architecture

### File Structure

```
app/
  layout.tsx          # fonts, global metadata, body bg
  page.tsx            # assembles all section components
  globals.css         # CSS custom properties, base styles

components/
  layout/
    Navbar.tsx        # sticky top nav with anchor links
    Footer.tsx        # minimal footer inside contact section
  sections/
    Hero.tsx
    About.tsx
    Programs.tsx
    Benefits.tsx
    Stats.tsx
    Testimonials.tsx
    FAQ.tsx
    Contact.tsx
  ui/
    Button.tsx        # primary / outline / ghost variants
    Card.tsx          # with accentTop, elevated, hoverEffect props
    SectionLabel.tsx  # the rule-line + mono label pattern
```

All section components are **server components** (no `"use client"`). The FAQ accordion is the only interactive element and gets its own `"use client"` wrapper.

### Page Assembly (`app/page.tsx`)

```tsx
import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Programs from '@/components/sections/Programs'
import Benefits from '@/components/sections/Benefits'
import Stats from '@/components/sections/Stats'
import Testimonials from '@/components/sections/Testimonials'
import FAQ from '@/components/sections/FAQ'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <Benefits />
        <Stats />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
    </>
  )
}
```

---

## Section Specifications

### Navbar
- Sticky (`sticky top-0 z-50`), white background, bottom border in `--border`
- Left: wordmark "ABTA GROUP LTD" in Playfair Display
- Centre: anchor links — Programs, About, FAQ, Contact — Source Sans 3 sm, tracked
- Right: gold "Get in Touch" CTA button (scrolls to #contact)
- Mobile: hide centre links, keep wordmark + CTA

### Hero
- Full viewport height (`min-h-screen`) centered column, `max-w-2xl`
- Section label: "Education · Excellence · Growth"
- H1 in Playfair Display, `text-6xl` → `text-[2.5rem]` mobile, tight leading
- Subheadline: Source Sans 3, `text-lg`, `text-[--muted-foreground]`, relaxed line-height
- Two CTAs side by side: primary gold "Get in Touch" + outline "Our Programs"
- Subtle ambient glow: large blurred circle at 2% accent opacity behind headline (`absolute` div, `w-96 h-96 rounded-full bg-[--accent]/[0.02] blur-3xl`)
- Paper texture overlay at 30% opacity: inline SVG noise filter applied as a pseudo-element (`::before`) on the `<body>` via `globals.css`

### About
- Two-column grid: `grid-cols-[1fr_1fr]`, stacks on mobile
- Left: section label + H2 + body paragraph (2–3 sentences about ABTA's mission)
- Right: placeholder image block with warm `--muted` background
- Content: "Founded to bridge the gap between ambition and achievement, ABTA Group has guided thousands of students toward meaningful careers and lifelong growth. We believe education should be accessible, rigorous, and transformative."

### Programs
- Centred header: section label + H2 "What We Offer"
- 3-column card grid (`grid-cols-3` → single column mobile), `gap-8`
- Each card: `accentTop` prop (2px gold top border), white background, `hoverEffect`
- Programs:
  1. **Professional Diplomas** — Industry-recognised qualifications built for career advancement.
  2. **Short Courses** — Focused, flexible learning designed to fit around your life.
  3. **Mentorship & Coaching** — One-to-one guidance from experienced industry professionals.

### Benefits
- Asymmetric two-column: `grid-cols-[1.3fr_0.7fr]`, stacks on mobile
- Left: section label + H2 "The ABTA Difference" + 4 benefit bullets with `—` gold dashes
- Bullets:
  1. Expert tutors with real-world industry experience
  2. Flexible study options: online, in-person, and hybrid
  3. Career support from enrolment to employment
  4. Internationally accredited qualifications
- Right: decorative abstract graphic — a `relative` div with stacked `absolute` ring elements: two `rounded-full border border-[--accent]/20` circles at different sizes, a small filled `rounded-full bg-[--accent]/10` dot, all on a `--muted` background with a faint radial gradient

### Stats
- 4-column strip on white background, `py-20`
- Each stat: large Playfair Display number in `--accent`, small-caps label below
- Thin vertical dividers between columns
- Stats:
  - 5,000+ Students Enrolled
  - 30+ Programs Offered
  - 12 Years of Excellence
  - 94% Graduate Satisfaction

### Testimonials
- Centred header: section label + H2 "What Our Students Say"
- 3-column card grid, `gap-8`, stacks on mobile
- Each card: large gold opening quote mark (`"`) at `text-5xl`, quote text, student name + year
- Cards on white background with `--border` border
- Students:
  1. Sarah M., Graduate 2024 — "ABTA transformed my career trajectory completely. The tutors were exceptional and the curriculum truly prepared me for the real world."
  2. James K., Diploma Student — "The flexibility of the programme allowed me to study while working full-time. I never felt behind or unsupported."
  3. Amina T., Short Course 2023 — "I secured a role at a top firm within three months of completing my course. The career support team was invaluable."

### FAQ
- Narrow centred column (`max-w-2xl mx-auto`)
- Centred header: section label + H2 "Common Questions"
- Accordion with `"use client"` — one question open at a time
- Questions and answers:
  1. **Do I need prior qualifications to enrol?** — No formal qualifications are required for most of our programmes. Each course page details any prerequisites, and our advisors can help assess your eligibility.
  2. **Are your qualifications internationally recognised?** — Yes. ABTA Group's diplomas and certificates are accredited by leading awarding bodies and recognised by employers across the UK, Europe, and internationally.
  3. **How long do courses take to complete?** — Short courses run from 4 to 12 weeks. Professional diplomas typically take 6 to 12 months depending on study pace (full-time or part-time).
  4. **Is financial support or payment plans available?** — We offer flexible instalment plans and, for eligible students, access to government-backed funding. Contact our team to discuss your options.
- Each item: bottom border rule, gold `+`/`−` toggle icon, `min-h-[44px]` for accessibility

### Contact
- Dark background (`--foreground` / `#1A1A1A`), light text
- Centred header: section label + H2 "Ready to Begin Your Journey?"
- Subtext: "Our advisors are here to help you find the right programme."
- Contact form: Name, Email (2-col grid), Message textarea (full width), Send Message button
- Form inputs: transparent bg, `--border` border, gold focus ring (`ring-2 ring-[--ring] ring-offset-2`)
- Form is **HTML only in v1** — no server action or API route. The submit button has `type="button"` and logs to console. A mailto fallback link sits below the form.
- Below form: `hello@abtagroup.com` and `+44 20 7946 0000` as plain `<a>` links

---

## Interactions & Animations

- All transitions: `transition-all duration-200 ease-out`
- Button hover: primary lifts `-translate-y-0.5`, shadow enhances
- Card hover: shadow increases, border shifts to `--border-hover`
- FAQ accordion: smooth height animation with `overflow-hidden`
- No entrance animations in v1 (can add Framer Motion later)

---

## Responsive Strategy

- Mobile breakpoint: `< 768px`
- All multi-column grids collapse to single column on mobile
- Hero headline: `text-[2.5rem]` on mobile
- Stats grid: `grid-cols-2` on mobile
- Navbar: hide centre links on mobile, keep wordmark + CTA
- All interactive elements: `min-h-[44px]`, `touch-manipulation`

---

## Accessibility

- Heading hierarchy: H1 (hero) → H2 (section titles) → H3 (card titles)
- All buttons are `<button>` elements, links are `<a>` elements
- Focus rings: `ring-2 ring-[--ring] ring-offset-2` on all interactive elements
- Images: `alt` attributes on all images
- WCAG AA contrast on all text/background combinations

---

## Out of Scope (v1)

- Multi-page routing (programs detail pages)
- CMS integration
- Authentication or student portal
- Animations with Framer Motion
- Blog or news section
