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
pnpm type-check   # tsc --noEmit
```

## Architecture

App Router conventions apply — pages live under `app/`, shared UI under `components/`, static assets under `public/`.

Tailwind is the sole styling mechanism — no CSS modules or styled-components. Use Tailwind utility classes directly in JSX; extract repeated patterns into components, not custom CSS classes.

All components are server components by default; add `"use client"` only when browser APIs or React state are needed.
