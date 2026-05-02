# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Landing page for **ABTA GROUP LTD** — built with Next.js (App Router) and Tailwind CSS.

## Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript (strict)
- **Package manager**: pnpm

## Commands

```bash
pnpm dev          # start dev server on http://localhost:3000
pnpm build        # production build
pnpm start        # serve production build
pnpm lint         # ESLint
pnpm test         # Jest (all tests)
pnpm test:watch   # Jest in watch mode
```

## Architecture

Single-page layout: `app/page.tsx` assembles all section components in order. `app/layout.tsx` loads Google Fonts via `next/font/google` and applies CSS variable names to the body.

**Component structure:**
- `components/ui/` — shared primitives: `SectionLabel`, `Button`, `Card`
- `components/layout/` — `Navbar` (sticky, anchor links)
- `components/sections/` — one file per page section: `Hero`, `About`, `Programs`, `Benefits`, `Stats`, `Testimonials`, `FAQ`, `Contact`

**Design tokens:** CSS custom properties defined in `app/globals.css` (`--background`, `--accent`, `--border`, etc.), extended into Tailwind via `tailwind.config.ts`. Always use token-based classes (`bg-accent`, `text-foreground`) — never raw hex values.

**Font families:** `font-serif` (Playfair Display), `font-sans` (Source Sans 3), `font-mono` (IBM Plex Mono). All map to CSS variables set by `next/font`.

**Server vs client:** All components are server components by default. Only `FAQ.tsx` uses `"use client"` (accordion state) and `Contact.tsx` (form `onSubmit`).

**Tests:** `components/ui/__tests__/` and `components/sections/__tests__/`. Tests use `@testing-library/react` + `aria-*` attribute assertions (not CSS visibility, which jsdom cannot compute).
