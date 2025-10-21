# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15 application built with React 19, TypeScript, and Tailwind CSS 4. The project is a landing page for "Nano Banana" (appears to be an image editing application) featuring multiple marketing sections including hero, features, editor demo, showcase, testimonials, and FAQ.

## Development Commands

```bash
# Development server (runs on http://localhost:3000)
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Linting
npm run lint
```

Note: This project uses `pnpm` as the package manager (indicated by `pnpm-lock.yaml`).

## Architecture

### App Router Structure
- Uses Next.js 15 App Router (`app/` directory)
- Single-page application with all sections on the home route
- `app/layout.tsx`: Root layout with Google Fonts (Geist, Geist Mono) and Vercel Analytics
- `app/page.tsx`: Main page composition of all landing page sections

### Component Organization

**Page-level components** (in `components/`):
- `header.tsx`: Sticky navigation header with client-side interactivity
- `hero-section.tsx`: Top landing section
- `features-section.tsx`: Feature highlights
- `editor-section.tsx`: Editor demonstration
- `showcase-section.tsx`: Product showcase
- `testimonials-section.tsx`: User testimonials
- `faq-section.tsx`: FAQ accordion
- `footer.tsx`: Site footer

**UI components** (in `components/ui/`):
- shadcn/ui component library (New York style variant)
- 60+ pre-built components including forms, dialogs, navigation, data display, etc.

### Styling System

- **Tailwind CSS 4** with PostCSS
- **shadcn/ui** configuration in `components.json`
- CSS variables-based theming with dark mode support
- Custom OKLCH color system defined in `app/globals.css`
- Custom animations: `float` keyframe animation and `tw-animate-css` library
- Path aliases: `@/` maps to root directory

### Import Aliases

Configured in `components.json` and `tsconfig.json`:
- `@/components` → components directory
- `@/lib` → lib directory
- `@/hooks` → hooks directory
- `@/components/ui` → UI components
- `@/lib/utils` → utility functions

### Utilities

- `lib/utils.ts`: Contains `cn()` helper for merging Tailwind classes using `clsx` and `tailwind-merge`
- `hooks/use-toast.ts`: Toast notification hook
- `hooks/use-mobile.ts`: Mobile viewport detection hook

## Configuration Notes

- TypeScript strict mode enabled with build errors ignored (`ignoreBuildErrors: true`)
- Image optimization disabled (`unoptimized: true`)
- All components use the "use client" directive where needed for interactivity
- Analytics via Vercel Analytics package

## Key Dependencies

- **UI**: Radix UI primitives, shadcn/ui, Lucide icons
- **Forms**: react-hook-form, zod, @hookform/resolvers
- **Theming**: next-themes for dark mode
- **Utilities**: date-fns, clsx, tailwind-merge
- **Charts**: recharts
- **Other**: embla-carousel-react, sonner (toasts), vaul (drawer), cmdk (command menu)
