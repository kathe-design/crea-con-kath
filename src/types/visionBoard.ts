export type NavTab = 'board' | 'templates' | 'inspiration' | 'designs';

export type GridPresetId = '2x2' | '3x3' | '4x4' | '4x6' | '5x5' | 'custom';

export type ImageCategory = 'Todas' | 'Viajes' | 'Estudio' | 'Salud' | 'Finanzas' | 'Hogar';

export type PhraseCategory = 'Motivación' | 'Estudio' | 'Trabajo' | 'Vida';

export type ElementTool = 'text' | 'sticker' | 'shape' | 'frame' | 'icon' | 'arrow';

export interface GridCell {
  id: string;
  imageUrl?: string;
  imageAlt?: string;
  objectPosition?: string;
  backgroundColor?: string;
}

export type OverlayType = 'text' | 'sticker' | 'shape' | 'frame' | 'icon' | 'arrow' | 'phrase';

export interface OverlayItem {
  id: string;
  type: OverlayType;
  x: number; // 0-100 (%)
  y: number; // 0-100 (%)
  width: number; // (%)
  height: number; // (%)
  rotation: number; // deg
  zIndex: number;
  content: string;
  subContent?: string;
  style: {
    color?: string;
    backgroundColor?: string;
    fontFamily?: 'sans' | 'serif' | 'hand';
    fontSize?: number;
    frameVariant?: 'torn-paper' | 'taped-note' | 'polaroid' | 'brush-strip';
    tapeColor?: string;
    iconKey?: string;
  };
}

export interface VisionBoardDocument {
  id: string;
  name: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  grid: {
    rows: number;
    cols: number;
    gap: number;
    borderRadius: number;
    presetId: GridPresetId;
  };
  palette: string[];
  activeColor: string;
  cells: GridCell[];
  overlays: OverlayItem[];
  updatedAt: string;
}

export interface InspirationImage {
  id: string;
  url: string;
  thumbUrl: string;
  alt: string;
  category: Exclude<ImageCategory, 'Todas'>;
  source: 'curated' | 'google' | 'wikimedia' | 'upload';
}

export interface PhraseItem {
  id: string;
  text: string;
  category: PhraseCategory;
  icon: 'heart' | 'sparkles' | 'leaf' | 'star' | 'arrow';
  bgColor: string;
}

export interface BoardTemplate {
  id: string;
  name: string;
  description: string;
  badge: string;
  document: Omit<VisionBoardDocument, 'id' | 'updatedAt'>;
}
