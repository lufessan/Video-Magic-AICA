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
- **10-Menu Top Bar**: ملف، تحرير، عرض، تأثيرات، صوت، نص، ألوان، حركة، أدوات، تصدير — 500+ actionable items
- **Font Picker in TextPanel**: 150+ Arabic + 300+ English Google Fonts, searchable with live preview, `loadGoogleFont()` on selection
- **Color Grading Presets**: Warm, Cool, Vintage, Vivid, Fade, Dramatic, Golden, Teal-Orange, B&W, Sepia
- **Keyframe Animations Menu**: 8 ready-made animations (Slide In, Zoom, Rotate, Pulse), per-property KF buttons
- **4 Theme Modes**: Dark (default), Light, Sunset, Neon Cyberpunk
- **3D Glassmorphism UI** with animated neon effects
- **Interactive Timeline**: Multi-track editing with clips (video, audio, text, effects, image)
- **RTL Interface**: Full Arabic right-to-left layout using Cairo font
- **AI Panel**: Background removal, TTS (Web Speech API, native browser), translation, music search, clip analysis (GPT-4o-mini), image generation (Pollinations AI free), caption generation (GPT, duration-aware)
- **Media Library**: Local upload + Pexels API integration (free)
- **Music Panel**: OpenVerse API (CC-licensed music from Jamendo and Freesound) — real playable tracks
- **Effects Panel**: 1000+ effects from `effectsDatabase.ts` (built-in)
- **Transitions Panel**: 1000+ transitions from `transitionsDatabase.ts` (built-in)
- **Filters Panel**: 1000+ filters from `filtersDatabase.ts` (built-in)
- **Text Panel**: 1000+ templates from `textTemplatesDatabase.ts` with search + category filter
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
