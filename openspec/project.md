# Crea con Kath — Vision Board Studio

## Purpose
Web application for creating, customizing, and exporting personalized Vision Boards ("Crea con Kath"), featuring an interactive grid-based and freeform collage canvas, curated inspiration images, motivational phrases, decorative elements (text, stickers, shapes, frames, icons, arrows), color palettes, templates, and high-resolution image/PDF export.

## Tech Stack (Target)
- **Framework**: Astro + React (interactive islands) + TypeScript
- **Styling**: Tailwind CSS with custom pastel/botanical design tokens
- **Image Search**: Google Custom Search JSON API (free tier: 100 queries/day via `PUBLIC_GOOGLE_CSE_KEY` + `PUBLIC_GOOGLE_CSE_CX` or in-app config) with zero-key Wikimedia Commons fallback + curated local gallery
- **Canvas & Interactions**: CSS Grid + interactive drag-and-drop + percentage-based SVG/DOM overlay layer
- **Export**: `html-to-image` + `jspdf` for PNG, JPG, and PDF download
- **Persistence**: `idb-keyval` (IndexedDB) / `localStorage` for "Mis diseños"

## Conventions
- UI language: Spanish (es-ES / es-LA)
- Spec-driven development via OpenSpec (`openspec/changes/<change-id>/`)
- Requirements use `MUST` / `SHALL` / `SHOULD` and `GIVEN / WHEN / THEN` scenarios.
