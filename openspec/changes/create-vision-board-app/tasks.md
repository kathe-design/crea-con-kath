# Implementation Tasks: Crea con Kath — Vision Board Studio

## 1. Project Setup & Design Tokens
- [ ] 1.1 Initialize React + TypeScript + Vite project in workspace root (`npm create vite@latest`)
- [ ] 1.2 Install dependencies (`tailwindcss`, `lucide-react`, `zustand`, `html-to-image`, `jspdf`, `idb-keyval`)
- [ ] 1.3 Configure Google Fonts (editorial serif + clean sans + handwriting font) and Tailwind custom theme tokens (purple `#7C3AED`, emerald `#0D7A5F`, mint, lavender, dusty rose, cream, botanical background)
- [ ] 1.4 Create `VisionBoardDocument` TypeScript types and Zustand store with 50-step Undo/Redo history

## 2. Top Navigation & Shell Layout
- [ ] 2.1 Build `TopNavbar` with **"Crea con Kath"** logo (laptop-heart SVG), view tabs (`Vision Board`, `Plantillas`, `Inspiración`, `Mis diseños`), **Descargar** CTA, and profile button
- [ ] 2.2 Build 3-column studio shell with botanical corner leaf accents and responsive mobile/tablet drawers

## 3. Center Canvas & Grid System
- [ ] 3.1 Build editable board header (`Mi Vision Board 2027` with purple brush highlight on year + spark/heart doodles, and `Visualiza • Planea • Crea • Logra` mint pill)
- [ ] 3.2 Implement `GridCanvas` supporting `2×2`, `3×3`, `4×4`, `4×6`, `5×5`, and custom rows/cols with cell image drop, click-to-replace, pan/crop, and swap
- [ ] 3.3 Implement `OverlayLayer` with percentage-based positioning, drag, corner resize, rotation handle, z-index controls, and keyboard shortcuts (`Cmd/Ctrl+Z`, `Delete`)
- [ ] 3.4 Build floating bottom canvas toolbar (Undo/Redo, Zoom `50%–200%`, Grid toggle, Fullscreen/Fit)

## 4. Left Sidebar ("Crea tu Vision Board")
- [ ] 4.1 Build Step 1 (`Elige tu cuadrícula`) preset cards with active purple checkmark badge + `Personalizar` popover
- [ ] 4.2 Build Step 2 (`Agrega elementos`) tool buttons (`Texto`, `Stickers`, `Formas`, `Marcos`, `Iconos`, `Flechas`) and item picker popovers
- [ ] 4.3 Implement custom SVG components for torn-paper taped notes, polaroid frames, hand-drawn hearts, spark lines, leaves, and curved arrows
- [ ] 4.4 Build Step 3 (`Paleta de colores`) circular swatches + custom color `+` picker synced with selected overlay
- [ ] 4.5 Build Step 4 (`Frases inspiradoras`) quick cards + `Ver más frases →` trigger

## 5. Right Sidebar (Inspiration & Phrases)
- [ ] 5.1 Create curated `inspirationImages` dataset categorized by `Viajes`, `Estudio`, `Salud`, `Finanzas`, `Hogar` + local image upload handler (compressed Data URL)
- [ ] 5.2 Build `Imágenes de inspiración` panel with live search, category pills, and 3-column draggable/clickable thumbnail grid
- [ ] 5.3 Create curated `phrasesCatalog` dataset categorized by `Motivación`, `Estudio`, `Trabajo`, `Vida`
- [ ] 5.4 Build `Frases para tu Vision Board` panel with category tabs, pastel brush-stroke phrase strips, and `Ver más frases →` modal

## 6. Views: Plantillas, Inspiración, Mis diseños & Export
- [ ] 6.1 Create pre-built templates (including default *"2027 Mi mejor versión"* aesthetic board) and `Plantillas` gallery view
- [ ] 6.2 Build `Inspiración` full-page moodboard/gallery view
- [ ] 6.3 Implement auto-save and `Mis diseños` view (create, open, duplicate, rename, delete) backed by IndexedDB (`idb-keyval`)
- [ ] 6.4 Build `Descargar` modal using `html-to-image` and `jspdf` for clean PNG, JPG, and PDF export (`1x` / `2x` / `3x`)

## 7. Verification
- [ ] 7.1 Verify grid switching, drag-and-drop image placement, overlay editing, undo/redo, and palette updates
- [ ] 7.2 Verify PNG/JPG/PDF export renders cleanly without editor handles or CORS errors
- [ ] 7.3 Run `npm run build` and `tsc --noEmit` with zero errors
