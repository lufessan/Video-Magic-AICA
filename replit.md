# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### محرر الفيديو الذكي (Smart AI Video Editor)
- **Location**: `artifacts/video-editor/`
- **Slug**: `video-editor`
- **Preview Path**: `/`
- **Stack**: React 19 + Vite + TypeScript + Zustand + TailwindCSS v4
- **Language**: 100% Arabic UI (RTL)
- **Description**: Professional Arabic-language video editing tool inspired by CapCut

#### Features
- **4 Theme Modes**: Dark (default), Light, Sunset, Neon Cyberpunk
- **3D Glassmorphism UI** with animated neon effects
- **Interactive Timeline**: Multi-track editing with clips (video, audio, text, effects, image)
- **RTL Interface**: Full Arabic right-to-left layout using Cairo font
- **AI Panel**: Background removal, TTS, translation, music search, clip analysis (GPT), image generation (gpt-image-1), caption generation (GPT)
- **Media Library**: Local upload + Pexels API integration (free)
- **Music Panel**: Freesound API integration (free)
- **Panels**: Media, Text, Filters, Effects, Transitions, Music, Stickers, Templates, AI
- **Playback**: Scrubber, play/pause, volume, zoom controls
- **Properties Panel**: Clip-level controls (timing, transform, opacity, volume, speed)
- **Top Menu Bar**: File, Edit, View, Effects, Audio, Text, Export menus in Arabic

#### Key Files
- `src/App.tsx` — Main layout wiring all components
- `src/store/editorStore.ts` — Zustand state management
- `src/types/editor.ts` — TypeScript types
- `src/index.css` — 4-theme CSS system with neon animations
- `src/components/TopMenuBar.tsx` — Menu bar with theme switching
- `src/components/LeftSidebar.tsx` — Panel icons sidebar
- `src/components/ContentPanel.tsx` — Panel content (routes to active panel)
- `src/components/PreviewPanel.tsx` — Video preview with playback controls
- `src/components/Timeline.tsx` — Multi-track timeline with clips
- `src/components/PropertiesPanel.tsx` — Clip property editor
- `src/components/panels/` — 9 content panels (Media, Text, Filters, etc.)
