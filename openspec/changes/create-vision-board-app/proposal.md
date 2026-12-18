# Proposal: Crea con Kath — Vision Board Studio

## Why
Users want an intuitive, visually inspiring, Spanish-first web application to design personal Vision Boards (e.g., *"Mi Vision Board 2027"*). Generic design tools can feel overwhelming; **Crea con Kath** streamlines the experience into a guided 4-step left-rail workflow (grid → elements → palette → phrases), a live interactive collage canvas in the center, and a curated inspiration/phrases sidebar on the right.

## What Changes
Introduce the initial greenfield **Crea con Kath** Vision Board application (`create-vision-board-app`) with the following capabilities:
1. **Top Navigation & Workspace Views (`workspace-navigation`)**:
   - Header with *"Crea con Kath"* branding, view switcher (`Vision Board`, `Plantillas`, `Inspiración`, `Mis diseños`), `Descargar` CTA, and user profile menu.
2. **Interactive Vision Board Canvas & Grid System (`canvas-grid`)**:
   - Selectable grid presets (`2 × 2`, `3 × 3`, `4 × 4`, `4 × 6`, `5 × 5`) plus `Personalizar` (custom rows/columns & cell spanning).
   - Editable board header (`Mi Vision Board 2027`) and subtitle (`Visualiza • Planea • Crea • Logra`).
   - Bottom floating toolbar with Undo/Redo, Zoom (`− 100% +`), Grid visibility toggle, and Fullscreen/Fit mode.
3. **Creative Elements & Color Palette (`elements-and-palette`)**:
   - Step 2 element tools: `Texto`, `Stickers`, `Formas`, `Marcos` (including torn-paper & taped notes), `Iconos` (hearts, sparkles, leaves), and `Flechas`.
   - Freeform overlay layer on top of grid cells supporting drag, resize, rotate, z-index ordering, and inline text editing.
   - Step 3 `Paleta de colores` with curated swatches (emerald teal, mint, lavender, dusty rose, cream) and custom color picker (`+`).
4. **Curated Inspiration & Motivational Phrases (`inspiration-and-phrases`)**:
   - Left-rail quick `Frases inspiradoras` list with `Ver más frases →`.
   - Right-rail `Imágenes de inspiración` with search bar, category filters (`Todas`, `Viajes`, `Estudio`, `Salud`, `Finanzas`, `Hogar`), and click/drag-to-canvas image placement (plus local image upload).
   - Right-rail `Frases para tu Vision Board` with category tabs (`Motivación`, `Estudio`, `Trabajo`, `Vida`), pastel brush-stroke phrase cards, and `Ver más frases →`.
5. **Templates, Saved Designs & Export (`templates-and-export`)**:
   - `Plantillas` gallery to load pre-built Vision Board layouts (e.g., 2027 Aesthetic Collage).
   - `Mis diseños` persistence (auto-save & manual save/load/duplicate/delete via `localStorage`/IndexedDB).
   - `Descargar` modal supporting high-resolution PNG, JPG, and PDF export.

## Impact
- **Scope**: New frontend web application in the workspace root.
- **Dependencies**: None existing (greenfield).
- **Non-Goals (v1)**: Real-time multi-user collaboration, paid payment gateway, or server-side user authentication (profile icon opens local preferences/saved boards summary in v1).
