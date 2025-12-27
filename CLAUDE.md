# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Commands

### Development
```bash
npm run dev       # Start development server with Turbopack
npm run build     # Build production bundle with Turbopack
npm start         # Start production server
npm run lint      # Run ESLint
```

The development server runs on http://localhost:3000

### TypeScript
- All source files use TypeScript with strict mode enabled
- Path alias `@/*` maps to the project root
- Target: ES2017

## Architecture

### Tech Stack
- **Framework**: Next.js 15.5 (App Router)
- **React**: 19.1.0
- **UI Library**: Material-UI v7 (@mui/material)
- **Styling**: MUI Emotion-based styling + CSS Modules
- **Bundler**: Turbopack (via `--turbopack` flag)

### Project Structure

This is a Next.js App Router application with the following structure:

```
app/
├── layout.tsx           # Root layout with MUI theme provider
├── page.tsx             # Home page
├── theme.ts             # MUI theme configuration (custom 'gold' color)
├── globals.css          # Global styles
├── dashboard/           # Dashboard route segment
│   ├── layout.tsx       # Dashboard layout with header/sidebar
│   └── page.tsx         # Dashboard page
└── ui/                  # Shared UI components
    ├── dashboard/       # Dashboard-specific components
    │   ├── DashboardHeader.tsx
    │   └── DashboardSidebar.tsx
    ├── context/         # React contexts
    │   └── DashboardSidebarContext.tsx
    ├── constants.ts     # UI constants (drawer widths)
    └── mixins.ts        # Reusable MUI sx mixins
```

### Key Architectural Patterns

**MUI Integration with Next.js App Router**
- Root layout wraps children with `AppRouterCacheProvider` and `ThemeProvider`
- Theme is defined in `app/theme.ts` and uses custom palette extension for a 'gold' color
- All MUI components must be used in Client Components (`'use client'`)

**Font Loading**
- Uses `next/font` to optimize and load Roboto (primary), Geist Sans, and Geist Mono
- Roboto is set as the default via CSS variable `--font-roboto` in theme typography

**Dashboard Layout**
- Implements responsive sidebar navigation that collapses on mobile
- Desktop vs mobile state is managed separately using `isDesktopNavigationExpanded` and `isMobileNavigationExpanded`
- Uses MUI's `useMediaQuery` with theme breakpoints to determine viewport size
- Sidebar constants (widths) are centralized in `app/ui/constants.ts`
- Transition animations are defined as reusable mixins in `app/ui/mixins.ts`

**Client vs Server Components**
- Theme configuration (`app/theme.ts`) is a Client Component
- Dashboard layout is a Client Component (uses hooks and state)
- Root layout can remain a Server Component (theme provider wraps children)

### MUI Theme Customization

The theme includes a custom `gold` color in the palette:
- To use: `<Button color="gold">Click me</Button>`
- TypeScript module augmentation is in `app/theme.ts` for proper typing

## Development Guidelines

### Adding New Pages
- Create route segments in `app/` directory
- Use Server Components by default, add `'use client'` only when needed
- Import UI components from `@/app/ui/`

### Working with MUI Components
- All interactive MUI components require `'use client'` directive
- Use the custom theme via `useTheme()` hook or `sx` prop
- Reference existing patterns in dashboard components for responsive behavior

### Styling Approach
- Primary: MUI `sx` prop for component-level styles
- Secondary: CSS Modules for page-specific styles (e.g., `page.module.css`)
- Global styles in `app/globals.css`

### Path Aliases
- Use `@/*` to import from project root (e.g., `@/app/ui/dashboard/DashboardHeader`)
