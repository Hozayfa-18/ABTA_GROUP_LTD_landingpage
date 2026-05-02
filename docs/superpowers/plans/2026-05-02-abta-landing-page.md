# ABTA GROUP LTD Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page editorial landing page for ABTA GROUP LTD (education company) with sticky nav, 8 content sections, and a contact form, using Next.js 14 App Router + Tailwind CSS.

**Architecture:** One `app/page.tsx` assembles all section components sequentially. UI primitives (`Button`, `Card`, `SectionLabel`) are shared across sections. The FAQ accordion is the only client component — everything else is a server component.

**Tech Stack:** Next.js 14 (App Router), Tailwind CSS v3, TypeScript (strict), pnpm, next/font/google, Jest + @testing-library/react

---

## File Map

| File | Responsibility |
|---|---|
| `tailwind.config.ts` | Extend theme with CSS variable tokens and font families |
| `app/globals.css` | CSS custom properties, base styles, paper texture pseudo-element |
| `app/layout.tsx` | Load Google Fonts via next/font, apply CSS variable names to body |
| `app/page.tsx` | Assemble Navbar + all 8 sections |
| `components/ui/SectionLabel.tsx` | Rule-line + tracked mono label pattern |
| `components/ui/Button.tsx` | Primary / outline / ghost variants |
| `components/ui/Card.tsx` | White card with accentTop / elevated / hoverEffect props |
| `components/layout/Navbar.tsx` | Sticky nav: wordmark, anchor links, CTA |
| `components/sections/Hero.tsx` | Full-viewport hero with headline, subtext, dual CTAs |
| `components/sections/About.tsx` | Two-column: mission copy + image placeholder |
| `components/sections/Programs.tsx` | 3-column card grid |
| `components/sections/Benefits.tsx` | Asymmetric 2-col: bullets + abstract graphic |
| `components/sections/Stats.tsx` | 4-column stat strip |
| `components/sections/Testimonials.tsx` | 3 student quote cards |
| `components/sections/FAQ.tsx` | Client accordion — only "use client" file |
| `components/sections/Contact.tsx` | Dark-bg contact form + contact details |
| `jest.config.ts` | Jest config for Next.js App Router |
| `jest.setup.ts` | Import @testing-library/jest-dom matchers |

---

## Task 1: Scaffold Next.js project

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `tailwind.config.ts`, `postcss.config.mjs`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`

- [ ] **Step 1: Run create-next-app**

```bash
pnpm create next-app@14 . --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*" --no-git
```

Expected: scaffolded project with `app/`, `public/`, config files.

- [ ] **Step 2: Verify dev server starts**

```bash
pnpm dev
```

Open http://localhost:3000 — should show default Next.js page. Stop with Ctrl+C.

- [ ] **Step 3: Strip default boilerplate from app/page.tsx**

Replace the entire file with:

```tsx
export default function Home() {
  return <main />
}
```

- [ ] **Step 4: Strip default styles from app/globals.css**

Replace the entire file with:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

- [ ] **Step 5: Add .superpowers to .gitignore**

Append to `.gitignore`:

```
# Superpowers brainstorm sessions
.superpowers/
```

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js 14 project"
```

---

## Task 2: Design tokens — Tailwind config + global CSS

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `app/globals.css`

- [ ] **Step 1: Replace tailwind.config.ts**

```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          secondary: 'var(--accent-secondary)',
          foreground: 'var(--accent-foreground)',
        },
        border: {
          DEFAULT: 'var(--border)',
          hover: 'var(--border-hover)',
        },
        card: 'var(--card)',
        ring: 'var(--ring)',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-source-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-ibm-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
```

- [ ] **Step 2: Replace app/globals.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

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

@layer base {
  body {
    background-color: var(--background);
    color: var(--foreground);
    font-family: var(--font-source-sans), system-ui, sans-serif;
  }

  /* Paper texture overlay */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 9999;
    opacity: 0.3;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
  }
}
```

- [ ] **Step 3: Verify dev server compiles without errors**

```bash
pnpm dev
```

No TypeScript or Tailwind errors in terminal. Stop with Ctrl+C.

- [ ] **Step 4: Commit**

```bash
git add tailwind.config.ts app/globals.css
git commit -m "feat: add design tokens and global styles"
```

---

## Task 3: Font setup in app/layout.tsx

**Files:**
- Modify: `app/layout.tsx`

- [ ] **Step 1: Replace app/layout.tsx**

```tsx
import type { Metadata } from 'next'
import { Playfair_Display, Source_Sans_3, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-source-sans',
  display: 'swap',
})

const ibmMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ABTA Group Ltd — Education for Ambitious Learners',
  description: 'Professional diplomas, short courses, and mentorship programmes designed to transform ambitious learners into confident professionals.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${sourceSans.variable} ${ibmMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  )
}
```

- [ ] **Step 2: Verify fonts load**

```bash
pnpm dev
```

Open http://localhost:3000 — page background should be `#FAFAF8` (warm ivory), not white. Stop.

- [ ] **Step 3: Commit**

```bash
git add app/layout.tsx
git commit -m "feat: configure Google Fonts via next/font"
```

---

## Task 4: Configure Jest + Testing Library

**Files:**
- Create: `jest.config.ts`
- Create: `jest.setup.ts`
- Modify: `package.json` (add test script + devDependencies)
- Modify: `tsconfig.json` (include jest types)

- [ ] **Step 1: Install testing dependencies**

```bash
pnpm add -D jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event ts-jest @types/jest
```

- [ ] **Step 2: Create jest.config.ts**

```ts
import type { Config } from 'jest'
import nextJest from 'next/jest.js'

const createJestConfig = nextJest({ dir: './' })

const config: Config = {
  testEnvironment: 'jsdom',
  setupFilesAfterFramework: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
}

export default createJestConfig(config)
```

- [ ] **Step 3: Create jest.setup.ts**

```ts
import '@testing-library/jest-dom'
```

- [ ] **Step 4: Add test script to package.json**

Open `package.json`, find the `"scripts"` block, and add:

```json
"test": "jest",
"test:watch": "jest --watch"
```

- [ ] **Step 5: Verify Jest runs**

```bash
pnpm test
```

Expected output: `No tests found, exiting with code 1` (or `Test Suites: 0 passed`). No config errors.

- [ ] **Step 6: Commit**

```bash
git add jest.config.ts jest.setup.ts package.json
git commit -m "chore: configure Jest and Testing Library"
```

---

## Task 5: SectionLabel UI primitive

**Files:**
- Create: `components/ui/SectionLabel.tsx`
- Create: `components/ui/__tests__/SectionLabel.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `components/ui/__tests__/SectionLabel.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import SectionLabel from '../SectionLabel'

describe('SectionLabel', () => {
  it('renders the label text', () => {
    render(<SectionLabel>Our Programs</SectionLabel>)
    expect(screen.getByText('Our Programs')).toBeInTheDocument()
  })

  it('applies mono font and tracking classes', () => {
    render(<SectionLabel>Test</SectionLabel>)
    const label = screen.getByText('Test')
    expect(label).toHaveClass('font-mono')
    expect(label).toHaveClass('uppercase')
  })
})
```

- [ ] **Step 2: Run test to confirm it fails**

```bash
pnpm test SectionLabel
```

Expected: FAIL — "Cannot find module '../SectionLabel'"

- [ ] **Step 3: Create components/ui/SectionLabel.tsx**

```tsx
interface SectionLabelProps {
  children: React.ReactNode
  className?: string
}

export default function SectionLabel({ children, className = '' }: SectionLabelProps) {
  return (
    <div className={`mb-6 flex items-center gap-4 ${className}`}>
      <span className="h-px flex-1 bg-border" />
      <span className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-accent">
        {children}
      </span>
      <span className="h-px flex-1 bg-border" />
    </div>
  )
}
```

- [ ] **Step 4: Run tests to confirm they pass**

```bash
pnpm test SectionLabel
```

Expected: PASS — 2 tests passing.

- [ ] **Step 5: Commit**

```bash
git add components/ui/SectionLabel.tsx components/ui/__tests__/SectionLabel.test.tsx
git commit -m "feat: add SectionLabel UI primitive"
```

---

## Task 6: Button UI primitive

**Files:**
- Create: `components/ui/Button.tsx`
- Create: `components/ui/__tests__/Button.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `components/ui/__tests__/Button.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import Button from '../Button'

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument()
  })

  it('applies primary variant classes by default', () => {
    render(<Button>Primary</Button>)
    const btn = screen.getByRole('button')
    expect(btn).toHaveClass('bg-accent')
  })

  it('applies outline variant classes', () => {
    render(<Button variant="outline">Outline</Button>)
    const btn = screen.getByRole('button')
    expect(btn).toHaveClass('border')
    expect(btn).not.toHaveClass('bg-accent')
  })

  it('applies ghost variant classes', () => {
    render(<Button variant="ghost">Ghost</Button>)
    const btn = screen.getByRole('button')
    expect(btn).not.toHaveClass('bg-accent')
    expect(btn).not.toHaveClass('border')
  })
})
```

- [ ] **Step 2: Run test to confirm it fails**

```bash
pnpm test Button
```

Expected: FAIL — "Cannot find module '../Button'"

- [ ] **Step 3: Create components/ui/Button.tsx**

```tsx
import { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-accent text-accent-foreground shadow-sm hover:-translate-y-0.5 hover:bg-accent-secondary hover:shadow-md active:translate-y-0',
  outline:
    'border border-foreground bg-transparent text-foreground hover:bg-muted hover:border-accent hover:text-accent',
  ghost:
    'bg-transparent text-muted-foreground hover:text-foreground hover:underline hover:decoration-accent hover:underline-offset-4',
}

const sizeClasses: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm min-h-[44px]',
  lg: 'px-8 py-4 text-base min-h-[44px]',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        inline-flex items-center justify-center rounded-md font-sans font-medium
        tracking-[0.06em] transition-all duration-200 ease-out touch-manipulation
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
        disabled:pointer-events-none disabled:opacity-50
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}
```

- [ ] **Step 4: Run tests to confirm they pass**

```bash
pnpm test Button
```

Expected: PASS — 4 tests passing.

- [ ] **Step 5: Commit**

```bash
git add components/ui/Button.tsx components/ui/__tests__/Button.test.tsx
git commit -m "feat: add Button UI primitive with primary/outline/ghost variants"
```

---

## Task 7: Card UI primitive

**Files:**
- Create: `components/ui/Card.tsx`
- Create: `components/ui/__tests__/Card.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `components/ui/__tests__/Card.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import Card from '../Card'

describe('Card', () => {
  it('renders children', () => {
    render(<Card>Card content</Card>)
    expect(screen.getByText('Card content')).toBeInTheDocument()
  })

  it('adds accent top border when accentTop is true', () => {
    const { container } = render(<Card accentTop>Content</Card>)
    expect(container.firstChild).toHaveClass('border-t-accent')
  })

  it('adds elevated shadow when elevated is true', () => {
    const { container } = render(<Card elevated>Content</Card>)
    expect(container.firstChild).toHaveClass('shadow-md')
  })
})
```

- [ ] **Step 2: Run test to confirm it fails**

```bash
pnpm test Card
```

Expected: FAIL — "Cannot find module '../Card'"

- [ ] **Step 3: Create components/ui/Card.tsx**

```tsx
interface CardProps {
  children: React.ReactNode
  accentTop?: boolean
  elevated?: boolean
  hoverEffect?: boolean
  className?: string
}

export default function Card({
  children,
  accentTop = false,
  elevated = false,
  hoverEffect = false,
  className = '',
}: CardProps) {
  return (
    <div
      className={`
        rounded-lg border border-border bg-card p-8
        ${accentTop ? 'border-t-2 border-t-accent' : ''}
        ${elevated ? 'shadow-md' : 'shadow-sm'}
        ${hoverEffect ? 'transition-all duration-200 ease-out hover:shadow-md hover:border-border-hover hover:bg-muted/30' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  )
}
```

- [ ] **Step 4: Run tests to confirm they pass**

```bash
pnpm test Card
```

Expected: PASS — 3 tests passing.

- [ ] **Step 5: Commit**

```bash
git add components/ui/Card.tsx components/ui/__tests__/Card.test.tsx
git commit -m "feat: add Card UI primitive"
```

---

## Task 8: Navbar

**Files:**
- Create: `components/layout/Navbar.tsx`

- [ ] **Step 1: Create components/layout/Navbar.tsx**

```tsx
import Button from '@/components/ui/Button'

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

        <Button size="sm" asChild={false}>
          <a href="#contact">Get in Touch</a>
        </Button>
      </nav>
    </header>
  )
}
```

Wait — Button renders a `<button>`, not an `<a>`. Use the button directly with an onClick or use a plain styled anchor. Replace the CTA with a plain anchor styled like the primary button:

```tsx
import Button from '@/components/ui/Button'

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
```

- [ ] **Step 2: Add Navbar to app/page.tsx**

```tsx
import Navbar from '@/components/layout/Navbar'

export default function Home() {
  return (
    <>
      <Navbar />
      <main />
    </>
  )
}
```

- [ ] **Step 3: Verify in browser**

```bash
pnpm dev
```

Open http://localhost:3000 — see sticky nav with wordmark, anchor links (hidden on mobile), gold CTA. Stop.

- [ ] **Step 4: Commit**

```bash
git add components/layout/Navbar.tsx app/page.tsx
git commit -m "feat: add Navbar with sticky positioning and anchor links"
```

---

## Task 9: Hero section

**Files:**
- Create: `components/sections/Hero.tsx`

- [ ] **Step 1: Create components/sections/Hero.tsx**

```tsx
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
```

- [ ] **Step 2: Add Hero to app/page.tsx**

```tsx
import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
      </main>
    </>
  )
}
```

- [ ] **Step 3: Verify in browser**

```bash
pnpm dev
```

Open http://localhost:3000 — see full-viewport hero with serif headline, subtext, two CTAs. Check mobile (375px): CTAs stack vertically. Stop.

- [ ] **Step 4: Commit**

```bash
git add components/sections/Hero.tsx app/page.tsx
git commit -m "feat: add Hero section"
```

---

## Task 10: About section

**Files:**
- Create: `components/sections/About.tsx`

- [ ] **Step 1: Create components/sections/About.tsx**

```tsx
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
```

- [ ] **Step 2: Add About to app/page.tsx**

```tsx
import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
      </main>
    </>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add components/sections/About.tsx app/page.tsx
git commit -m "feat: add About section"
```

---

## Task 11: Programs section

**Files:**
- Create: `components/sections/Programs.tsx`

- [ ] **Step 1: Create components/sections/Programs.tsx**

```tsx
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
```

- [ ] **Step 2: Add Programs to app/page.tsx**

```tsx
import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Programs from '@/components/sections/Programs'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
      </main>
    </>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add components/sections/Programs.tsx app/page.tsx
git commit -m "feat: add Programs section"
```

---

## Task 12: Benefits section

**Files:**
- Create: `components/sections/Benefits.tsx`

- [ ] **Step 1: Create components/sections/Benefits.tsx**

```tsx
import SectionLabel from '@/components/ui/SectionLabel'

const benefits = [
  'Expert tutors with real-world industry experience',
  'Flexible study options: online, in-person, and hybrid',
  'Career support from enrolment to employment',
  'Internationally accredited qualifications',
]

export default function Benefits() {
  return (
    <section className="border-t border-border bg-background py-32 px-6">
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
```

- [ ] **Step 2: Add Benefits to app/page.tsx**

```tsx
import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Programs from '@/components/sections/Programs'
import Benefits from '@/components/sections/Benefits'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <Benefits />
      </main>
    </>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add components/sections/Benefits.tsx app/page.tsx
git commit -m "feat: add Benefits section"
```

---

## Task 13: Stats section

**Files:**
- Create: `components/sections/Stats.tsx`

- [ ] **Step 1: Create components/sections/Stats.tsx**

```tsx
const stats = [
  { value: '5,000+', label: 'Students Enrolled' },
  { value: '30+', label: 'Programs Offered' },
  { value: '12', label: 'Years of Excellence' },
  { value: '94%', label: 'Graduate Satisfaction' },
]

export default function Stats() {
  return (
    <section className="border-t border-border bg-card py-20 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={stat.label} className="relative text-center">
              {/* Vertical divider (not after last in each row) */}
              {index < stats.length - 1 && (
                <span className="absolute right-0 top-1/2 hidden h-12 w-px -translate-y-1/2 bg-border md:block" />
              )}
              <div className="font-serif text-5xl font-normal text-accent">
                {stat.value}
              </div>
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
```

- [ ] **Step 2: Add Stats to app/page.tsx**

```tsx
import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Programs from '@/components/sections/Programs'
import Benefits from '@/components/sections/Benefits'
import Stats from '@/components/sections/Stats'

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
      </main>
    </>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add components/sections/Stats.tsx app/page.tsx
git commit -m "feat: add Stats section"
```

---

## Task 14: Testimonials section

**Files:**
- Create: `components/sections/Testimonials.tsx`

- [ ] **Step 1: Create components/sections/Testimonials.tsx**

```tsx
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
    <section className="border-t border-border bg-background py-32 px-6">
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
```

- [ ] **Step 2: Add Testimonials to app/page.tsx**

```tsx
import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Programs from '@/components/sections/Programs'
import Benefits from '@/components/sections/Benefits'
import Stats from '@/components/sections/Stats'
import Testimonials from '@/components/sections/Testimonials'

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
      </main>
    </>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add components/sections/Testimonials.tsx app/page.tsx
git commit -m "feat: add Testimonials section"
```

---

## Task 15: FAQ section (accordion)

**Files:**
- Create: `components/sections/FAQ.tsx`
- Create: `components/sections/__tests__/FAQ.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `components/sections/__tests__/FAQ.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FAQ from '../FAQ'

describe('FAQ', () => {
  it('renders all question buttons', () => {
    render(<FAQ />)
    expect(screen.getByRole('button', { name: /Do I need prior qualifications/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /internationally recognised/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /How long do courses/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /financial support/ })).toBeInTheDocument()
  })

  it('all questions start collapsed (aria-expanded false)', () => {
    render(<FAQ />)
    const buttons = screen.getAllByRole('button')
    buttons.forEach((btn) => expect(btn).toHaveAttribute('aria-expanded', 'false'))
  })

  it('expands a question when clicked (aria-expanded true)', async () => {
    const user = userEvent.setup()
    render(<FAQ />)
    const firstButton = screen.getByRole('button', { name: /Do I need prior qualifications/ })
    await user.click(firstButton)
    expect(firstButton).toHaveAttribute('aria-expanded', 'true')
  })

  it('collapses an open question when clicked again', async () => {
    const user = userEvent.setup()
    render(<FAQ />)
    const firstButton = screen.getByRole('button', { name: /Do I need prior qualifications/ })
    await user.click(firstButton)
    await user.click(firstButton)
    expect(firstButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('closing one question does not expand another', async () => {
    const user = userEvent.setup()
    render(<FAQ />)
    const first = screen.getByRole('button', { name: /Do I need prior qualifications/ })
    const second = screen.getByRole('button', { name: /internationally recognised/ })
    await user.click(first)
    await user.click(second)
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(second).toHaveAttribute('aria-expanded', 'true')
  })
})
```

- [ ] **Step 2: Run test to confirm it fails**

```bash
pnpm test FAQ
```

Expected: FAIL — "Cannot find module '../FAQ'"

- [ ] **Step 3: Create components/sections/FAQ.tsx**

```tsx
'use client'

import { useState } from 'react'
import SectionLabel from '@/components/ui/SectionLabel'

const faqs = [
  {
    question: 'Do I need prior qualifications to enrol?',
    answer:
      'No formal qualifications are required for most of our programmes. Each course page details any prerequisites, and our advisors can help assess your eligibility before you commit.',
  },
  {
    question: 'Are your qualifications internationally recognised?',
    answer:
      "Yes. ABTA Group's diplomas and certificates are accredited by leading awarding bodies and recognised by employers across the UK, Europe, and internationally.",
  },
  {
    question: 'How long do courses take to complete?',
    answer:
      'Short courses run from 4 to 12 weeks. Professional diplomas typically take 6 to 12 months depending on your chosen study pace — full-time or part-time options are available.',
  },
  {
    question: 'Is financial support or payment plans available?',
    answer:
      'We offer flexible instalment plans and, for eligible students, access to government-backed funding. Contact our team to discuss your options before enrolment.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="border-t border-border bg-card py-32 px-6">
      <div className="mx-auto max-w-2xl">
        <div className="mb-16 text-center">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="font-serif text-4xl font-normal leading-[1.2] tracking-[-0.01em] text-foreground">
            Common Questions
          </h2>
        </div>

        <div className="divide-y divide-border">
          {faqs.map((faq, index) => (
            <div key={faq.question}>
              <button
                onClick={() => toggle(index)}
                aria-expanded={openIndex === index}
                className="flex min-h-[44px] w-full items-center justify-between py-5 text-left touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <span className="font-sans text-base font-medium text-foreground">
                  {faq.question}
                </span>
                <span className="ml-6 shrink-0 font-sans text-xl font-light text-accent">
                  {openIndex === index ? '−' : '+'}
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-200 ease-out ${
                  openIndex === index ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="font-sans text-sm leading-[1.75] text-muted-foreground">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run tests to confirm they pass**

```bash
pnpm test FAQ
```

Expected: PASS — 5 tests passing.

- [ ] **Step 5: Add FAQ to app/page.tsx**

```tsx
import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Programs from '@/components/sections/Programs'
import Benefits from '@/components/sections/Benefits'
import Stats from '@/components/sections/Stats'
import Testimonials from '@/components/sections/Testimonials'
import FAQ from '@/components/sections/FAQ'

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
      </main>
    </>
  )
}
```

- [ ] **Step 6: Commit**

```bash
git add components/sections/FAQ.tsx components/sections/__tests__/FAQ.test.tsx app/page.tsx
git commit -m "feat: add FAQ accordion section"
```

---

## Task 16: Contact section

**Files:**
- Create: `components/sections/Contact.tsx`

- [ ] **Step 1: Create components/sections/Contact.tsx**

```tsx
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
```

- [ ] **Step 2: Assemble final app/page.tsx**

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

- [ ] **Step 3: Run all tests**

```bash
pnpm test
```

Expected: all tests pass.

- [ ] **Step 4: Build for production**

```bash
pnpm build
```

Expected: no TypeScript errors, no build errors. Output shows all routes as static.

- [ ] **Step 5: Commit**

```bash
git add components/sections/Contact.tsx app/page.tsx
git commit -m "feat: add Contact section and complete page assembly"
```

---

## Task 17: Update CLAUDE.md

**Files:**
- Modify: `CLAUDE.md`

- [ ] **Step 1: Update CLAUDE.md with actual commands**

Replace the Commands section with:

```markdown
## Commands

\`\`\`bash
pnpm dev          # start dev server on http://localhost:3000
pnpm build        # production build
pnpm start        # serve production build
pnpm lint         # ESLint
pnpm test         # Jest (all tests)
pnpm test:watch   # Jest in watch mode
\`\`\`
```

Also update Architecture section to reflect actual file structure built.

- [ ] **Step 2: Commit**

```bash
git add CLAUDE.md
git commit -m "docs: update CLAUDE.md with final commands and structure"
```
