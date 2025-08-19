# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

Warp Community is a Next.js 15 application showcasing community-contributed Warp Drive objects (prompts, notebooks, workflows, folders). The project emphasizes accessibility, performance, and a polished user experience with modern web technologies.

**Key Technologies**: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Fumadocs, next-themes

## Development Commands

```bash
npm run dev          # Start development server with Turbopack
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint checks
```

## Architecture & Key Concepts

### App Router Structure
- **Pages**: `/` (landing), `/browse` (collection), `/about`, `/submit`
- **Layout**: Root layout with theme provider, navigation, and toast notifications
- **Components**: Organized in `/src/components/` with reusable UI components

### Theme System
- Uses `next-themes` for system-aware dark/light mode switching
- Theme toggle in navigation with smooth transitions
- All components designed with theme-aware color schemes

### Data Model
The application centers around Warp Drive objects with a strict type hierarchy. All objects extend the base `WarpDriveObject` interface and are categorized into four main types:

- **Workflows**: Command sequences with arguments and shell compatibility
- **Notebooks**: Interactive guides with text and code blocks
- **Prompts**: AI prompt templates with context and examples
- **Folders**: Collections of other Warp Drive objects

## TypeScript Type System

**Core Types** (`src/types/index.ts`):
- `WarpDriveObject`: Base interface with common properties
- `WarpWorkflow`, `WarpNotebook`, `WarpPrompt`, `WarpFolder`: Specific implementations
- `AnyWarpDriveObject`: Union type for type-safe handling
- `SearchFilters`, `WarpCardProps`: UI-specific interfaces

**Type Pattern**: All Warp objects include `type`, `name`, `description`, `tags`, `author`, timestamps, and `warp_drive_url`

## Component Architecture

### Core Components
- **`WarpCard`**: Primary display component with type-specific icons/colors and responsive variants
- **`SearchBar`**: Enhanced search with real-time filtering
- **`FilterTabs`**: Multi-dimensional filtering (type, tags) with popular suggestions
- **`Navigation`**: Responsive nav with mobile hamburger menu and theme toggle

### UI Patterns
- **Type-Specific Styling**: Each Warp Drive object type has distinct colors and icons
- **Loading States**: Skeleton components for smooth UX during data fetching
- **Error Boundaries**: Graceful error handling with recovery options
- **Responsive Design**: Mobile-first with progressive enhancement

### Component Props Pattern
Most components accept optional `className` prop for styling flexibility and follow the shadcn/ui convention for variant-based styling.

## Fumadocs Integration

Documentation lives in `/content/docs/` using MDX format:
- `index.mdx`: Documentation home
- `contributing.mdx`: Community contribution guidelines

The docs are integrated into the Next.js app router and styled consistently with the main application theme.

## Community Features

### Sample Data Structure
Example Warp Drive objects are defined in `/src/app/browse/page.tsx` and `/public/examples/` (YAML format) showing:
- Proper argument definitions for workflows
- Comprehensive tagging for discoverability
- Author attribution and metadata
- Shell compatibility specifications

### YAML Example Structure
```yaml
name: "Descriptive Name"
command: "#!/bin/bash\necho 'commands here'"
tags: ["specific", "searchable", "tags"]
description: "Clear description of functionality"
arguments:
  - name: "param_name"
    description: "Parameter description"
    required: true
shells: ["bash", "zsh"]
author: "Author Name"
```

## Development Guidelines

### Component Development
- Use TypeScript interfaces from `/src/types/index.ts`
- Follow shadcn/ui patterns for consistent styling
- Implement proper loading and error states
- Ensure accessibility with ARIA labels and keyboard navigation

### Styling Approach
- Tailwind CSS with theme-aware utilities
- Custom color schemes for each Warp Drive object type
- Responsive design with mobile-first approach
- Consistent spacing and typography scales

### State Management
- React hooks for local component state
- Search and filter state managed at page level
- No external state management library needed for current scope

## Key Files to Reference

- `/src/types/index.ts` - Complete type definitions
- `/src/components/warp-card.tsx` - Primary display component
- `/src/app/browse/page.tsx` - Main collection page with filtering logic
- `/public/examples/*.yml` - Sample Warp Drive object structures
- `/content/docs/contributing.mdx` - Community guidelines
