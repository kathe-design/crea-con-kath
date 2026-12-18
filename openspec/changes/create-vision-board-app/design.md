# Design: Crea con Kath — Vision Board Studio

## Architecture Overview
A client-first Single Page Application (SPA) built with **React + TypeScript + Vite** and **Tailwind CSS**, structured around a central **Document State Store** (Zustand or React Context + `useReducer` with undo/redo history middleware).

### Layout Structure (Desktop-First 3-Column Studio + Top Bar)
```text
┌─────────────────────────────────────────────────────────────────────────┐
│ [Crea con Kath]   (Vision Board | Plantillas | Inspiración | Mis diseños)│
│                                                     [Descargar]  (User) │
├──────────────────┬──────────────────────────────────┬───────────────────┤
│ Crea tu          │   Mi Vision Board 2027  ♡        │ Imágenes de       │
│ Vision Board     │   [Visualiza • Planea • Crea...] │ inspiración       │
│                  │                                  │ [Search...]       │
│ 1 Elige tu       │  ┌──────┬──────┬──────┬──────┐   │ [Todas][Viajes].. │
│   cuadrícula     │  │      │      │      │      │   │ ┌───┬───┬───┐     │
│   [2x2][3x3][4x4]│  ├──────┼──────┴──────┼──────┤   │ │   │   │   │     │
│   [4x6][5x5][Per]│  │      │  2027       │      │   │ ├───┼───┼───┤     │
│                  │  │      │  Mi mejor   │      │   │ │   │   │   │     │
│ 2 Agrega         │  │      │  versión    │      │   │ └───┴───┴───┘     │
│   elementos      │  ├──────┼─────────────┼──────┤   ├───────────────────┤
│   [Txt][Stk][Frm]│  │      │             │      │   │ Frases para tu    │
│   [Mrc][Icn][Flc]│  └──────┴─────────────┴──────┘   │ Vision Board      │
│                  │                                  │ [Motivación]...   │
│ 3 Paleta de      │   [↶ ↷]  [− 100% +]  [⊞] [⛶]   │ [Brush Phrase 1]  │
│   colores        │                                  │ [Brush Phrase 2]  │
│   ● ● ● ● ● (+)  │                                  │ ...               │
│                  │                                  │ [Ver más frases →]│
│ 4 Frases         │                                  │                   │
│   inspiradoras   │                                  │                   │
│   [Card 1..5]    │                                  │                   │
│   [Ver más →]    │                                  │                   │
└──────────────────┴──────────────────────────────────┴───────────────────┘
```
*Responsive behavior*: On tablet/mobile viewports (`< 1024px`), left and right sidebars collapse into toggleable bottom/side drawers so the canvas remains usable.

## Data Model

```ts
export interface VisionBoardDocument {
  id: string;
  title: string;           // e.g. "Mi Vision Board 2027"
  titleHighlight: string;  // e.g. "2027"
  subtitle: string;        // e.g. "Visualiza • Planea • Crea • Logra"
  grid: {
    rows: number;          // e.g. 4
    cols: number;          // e.g. 4
    gap: number;           // px
    borderRadius: number;  // px
    presetId: '2x2' | '3x3' | '4x4' | '4x6' | '5x5' | 'custom';
  };
  palette: string[];       // Active hex colors
  activeColor: string;
  backgroundColor: string;
  cells: GridCell[];       // Ordered grid slots (supports rowSpan / colSpan)
  overlays: OverlayItem[]; // Freeform elements above grid (torn notes, stickers, text, doodles)
  updatedAt: string;
}

export interface GridCell {
  id: string;
  row: number;
  col: number;
  rowSpan: number;
  colSpan: number;
  imageUrl?: string;
  imageAlt?: string;
  objectPosition?: string; // Crop/pan focal point
  zoom?: number;
  backgroundColor?: string;
}

export type OverlayType = 'text' | 'sticker' | 'shape' | 'frame' | 'icon' | 'arrow' | 'phrase';

export interface OverlayItem {
  id: string;
  type: OverlayType;
  x: number;               // Percentage (0-100) relative to canvas width
  y: number;               // Percentage (0-100) relative to canvas height
  width: number;           // Percentage
  height: number;          // Percentage
  rotation: number;        // Degrees
  zIndex: number;
  content?: string;        // Text / phrase / SVG key
  style: {
    color?: string;
    backgroundColor?: string;
    fontFamily?: 'display' | 'handwriting' | 'serif' | 'sans';
    fontSize?: number;
    frameVariant?: 'torn-paper' | 'taped-note' | 'polaroid' | 'brush-strip';
    tapeColor?: string;
  };
}
```

## Key Technical Decisions
1. **Two-Layer Canvas (CSS Grid + Percentage-Positioned Overlay Layer)**:
   - *Rationale*: A CSS Grid base makes `2 × 2`, `3 × 3`, `4 × 4`, `4 × 6`, `5 × 5` snapping and image drop targets effortless and crisp. Meanwhile, an absolute overlay layer using percentage coordinates (`x%`, `y%`) lets central focal cards (like the taped `"2027 Mi mejor versión"` torn-paper note), hand-drawn hearts/sparks, and pastel phrase strips sit cleanly across cell boundaries and scale smoothly with zoom.
2. **History Stack (Undo/Redo)**:
   - Snapshot-based history (capped at 50 states) tracking `grid`, `cells`, `overlays`, `title`, `subtitle`, and `palette` changes, excluding transient UI state like hover or zoom level.
3. **Client-Side Export (`html-to-image` + `jspdf`)**:
   - Export temporarily resets canvas zoom to `100%` and hides selection handles/grid guides before rasterizing at `2x` or `3x` pixel ratio so downloaded PNG/JPG/PDF files are crisp and free of editor chrome.
4. **Asset Strategy**:
   - Curated high-quality stock images (local/Unsplash-compatible metadata catalog) categorized by `Viajes`, `Estudio`, `Salud`, `Finanzas`, `Hogar`, plus user file upload (`FileReader` / Object URL / compressed Data URL for `localStorage` persistence).
   - Hand-drawn SVG doodle library for hearts, spark lines, curved arrows, torn-paper edges, and masking tape.

## Risks & Mitigations
- **CORS during canvas export**: External image URLs without `crossOrigin="anonymous"` can taint canvas export. *Mitigation*: Serve bundled/local assets or CORS-enabled CDN images, and convert uploaded images to Data URLs.
- **`localStorage` quota (~5MB)**: Storing many high-res uploaded images can exceed quota. *Mitigation*: Resize/compress user-uploaded images to max 1600px WebP/JPEG before saving, or use IndexedDB (`idb-keyval`) for saved designs.
