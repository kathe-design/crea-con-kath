import { create } from 'zustand';
import { get, set } from 'idb-keyval';
import { DEFAULT_DOCUMENT } from '../data/catalog';
import type {
  GridCell,
  GridPresetId,
  NavTab,
  OverlayItem,
  VisionBoardDocument,
} from '../types/visionBoard';

const SAVED_DESIGNS_KEY = 'crea-con-kath-saved-designs-v1';
const MAX_HISTORY = 50;

interface VisionBoardState {
  doc: VisionBoardDocument;
  history: VisionBoardDocument[];
  future: VisionBoardDocument[];
  activeTab: NavTab;
  selectedCellId: string | null;
  selectedOverlayId: string | null;
  zoom: number;
  showGridGuides: boolean;
  savedDesigns: VisionBoardDocument[];
  isExportOpen: boolean;
  isPhrasesModalOpen: boolean;
  isApiConfigOpen: boolean;

  setActiveTab: (tab: NavTab) => void;
  setSelectedCellId: (id: string | null) => void;
  setSelectedOverlayId: (id: string | null) => void;
  setZoom: (zoom: number) => void;
  toggleGridGuides: () => void;
  setExportOpen: (open: boolean) => void;
  setPhrasesModalOpen: (open: boolean) => void;
  setApiConfigOpen: (open: boolean) => void;

  undo: () => void;
  redo: () => void;

  updateHeader: (patch: Partial<Pick<VisionBoardDocument, 'title' | 'titleHighlight' | 'subtitle' | 'name'>>) => void;
  setGridPreset: (presetId: GridPresetId, rows: number, cols: number) => void;
  updateGridStyle: (gap: number, borderRadius: number) => void;
  setCellImage: (cellId: string, imageUrl: string, imageAlt?: string) => void;
  placeImageSmart: (imageUrl: string, imageAlt?: string) => void;
  clearCell: (cellId: string) => void;
  swapCells: (fromCellId: string, toCellId: string) => void;

  addOverlay: (item: Omit<OverlayItem, 'id' | 'zIndex'>) => void;
  updateOverlay: (id: string, patch: Partial<OverlayItem>, recordHistory?: boolean) => void;
  removeOverlay: (id: string) => void;
  bringOverlayForward: (id: string) => void;

  selectColor: (hex: string) => void;
  addPaletteColor: (hex: string) => void;

  loadDocument: (doc: VisionBoardDocument) => void;
  createNewBoard: () => void;
  loadSavedDesigns: () => Promise<void>;
  saveCurrentDesign: () => Promise<void>;
  deleteSavedDesign: (id: string) => Promise<void>;
  duplicateSavedDesign: (id: string) => Promise<void>;
}

function cloneDoc(doc: VisionBoardDocument): VisionBoardDocument {
  return JSON.parse(JSON.stringify(doc)) as VisionBoardDocument;
}

function commitDoc(
  state: VisionBoardState,
  nextDoc: VisionBoardDocument
): Partial<VisionBoardState> {
  const stamped: VisionBoardDocument = {
    ...nextDoc,
    updatedAt: new Date().toISOString(),
  };
  const nextHistory = [...state.history, cloneDoc(state.doc)].slice(-MAX_HISTORY);
  return {
    doc: stamped,
    history: nextHistory,
    future: [],
  };
}

export const useVisionBoardStore = create<VisionBoardState>((setState, getState) => ({
  doc: cloneDoc(DEFAULT_DOCUMENT),
  history: [],
  future: [],
  activeTab: 'board',
  selectedCellId: null,
  selectedOverlayId: null,
  zoom: 100,
  showGridGuides: false,
  savedDesigns: [],
  isExportOpen: false,
  isPhrasesModalOpen: false,
  isApiConfigOpen: false,

  setActiveTab: (tab) => setState({ activeTab: tab }),
  setSelectedCellId: (id) => setState({ selectedCellId: id, selectedOverlayId: null }),
  setSelectedOverlayId: (id) => setState({ selectedOverlayId: id, selectedCellId: null }),
  setZoom: (zoom) => setState({ zoom: Math.min(200, Math.max(50, zoom)) }),
  toggleGridGuides: () => setState((s) => ({ showGridGuides: !s.showGridGuides })),
  setExportOpen: (open) => setState({ isExportOpen: open }),
  setPhrasesModalOpen: (open) => setState({ isPhrasesModalOpen: open }),
  setApiConfigOpen: (open) => setState({ isApiConfigOpen: open }),

  undo: () =>
    setState((s) => {
      if (s.history.length === 0) return s;
      const previous = s.history[s.history.length - 1];
      return {
        doc: previous,
        history: s.history.slice(0, -1),
        future: [cloneDoc(s.doc), ...s.future].slice(0, MAX_HISTORY),
        selectedOverlayId: null,
      };
    }),

  redo: () =>
    setState((s) => {
      if (s.future.length === 0) return s;
      const next = s.future[0];
      return {
        doc: next,
        history: [...s.history, cloneDoc(s.doc)].slice(-MAX_HISTORY),
        future: s.future.slice(1),
        selectedOverlayId: null,
      };
    }),

  updateHeader: (patch) =>
    setState((s) => commitDoc(s, { ...s.doc, ...patch })),

  setGridPreset: (presetId, rows, cols) =>
    setState((s) => {
      const total = rows * cols;
      const nextCells: GridCell[] = Array.from({ length: total }, (_, idx) => {
        const existing = s.doc.cells[idx];
        return existing
          ? { ...existing }
          : { id: `cell-${Date.now()}-${idx}` };
      });
      return commitDoc(s, {
        ...s.doc,
        grid: { ...s.doc.grid, presetId, rows, cols },
        cells: nextCells,
      });
    }),

  updateGridStyle: (gap, borderRadius) =>
    setState((s) =>
      commitDoc(s, {
        ...s.doc,
        grid: { ...s.doc.grid, gap, borderRadius },
      })
    ),

  setCellImage: (cellId, imageUrl, imageAlt) =>
    setState((s) => {
      const cells = s.doc.cells.map((c) =>
        c.id === cellId ? { ...c, imageUrl, imageAlt } : c
      );
      return commitDoc(s, { ...s.doc, cells });
    }),

  placeImageSmart: (imageUrl, imageAlt) =>
    setState((s) => {
      const targetId =
        s.selectedCellId ||
        s.doc.cells.find((c) => !c.imageUrl)?.id ||
        s.doc.cells[0]?.id;
      if (!targetId) return s;
      const cells = s.doc.cells.map((c) =>
        c.id === targetId ? { ...c, imageUrl, imageAlt } : c
      );
      return {
        ...commitDoc(s, { ...s.doc, cells }),
        selectedCellId: targetId,
      };
    }),

  clearCell: (cellId) =>
    setState((s) => {
      const cells = s.doc.cells.map((c) =>
        c.id === cellId ? { ...c, imageUrl: undefined, imageAlt: undefined } : c
      );
      return commitDoc(s, { ...s.doc, cells });
    }),

  swapCells: (fromCellId, toCellId) =>
    setState((s) => {
      if (fromCellId === toCellId) return s;
      const fromCell = s.doc.cells.find((c) => c.id === fromCellId);
      const toCell = s.doc.cells.find((c) => c.id === toCellId);
      if (!fromCell || !toCell) return s;
      const cells = s.doc.cells.map((c) => {
        if (c.id === fromCellId) {
          return { ...c, imageUrl: toCell.imageUrl, imageAlt: toCell.imageAlt };
        }
        if (c.id === toCellId) {
          return { ...c, imageUrl: fromCell.imageUrl, imageAlt: fromCell.imageAlt };
        }
        return c;
      });
      return commitDoc(s, { ...s.doc, cells });
    }),

  addOverlay: (item) =>
    setState((s) => {
      const maxZ = s.doc.overlays.reduce((m, o) => Math.max(m, o.zIndex), 10);
      const id = `ov-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const nextOverlay: OverlayItem = { ...item, id, zIndex: maxZ + 1 };
      return {
        ...commitDoc(s, {
          ...s.doc,
          overlays: [...s.doc.overlays, nextOverlay],
        }),
        selectedOverlayId: id,
        selectedCellId: null,
      };
    }),

  updateOverlay: (id, patch, recordHistory = true) =>
    setState((s) => {
      const overlays = s.doc.overlays.map((o) =>
        o.id === id
          ? {
              ...o,
              ...patch,
              style: patch.style ? { ...o.style, ...patch.style } : o.style,
            }
          : o
      );
      const nextDoc = { ...s.doc, overlays };
      return recordHistory ? commitDoc(s, nextDoc) : { doc: nextDoc };
    }),

  removeOverlay: (id) =>
    setState((s) => ({
      ...commitDoc(s, {
        ...s.doc,
        overlays: s.doc.overlays.filter((o) => o.id !== id),
      }),
      selectedOverlayId: s.selectedOverlayId === id ? null : s.selectedOverlayId,
    })),

  bringOverlayForward: (id) =>
    setState((s) => {
      const maxZ = s.doc.overlays.reduce((m, o) => Math.max(m, o.zIndex), 10);
      const overlays = s.doc.overlays.map((o) =>
        o.id === id ? { ...o, zIndex: maxZ + 1 } : o
      );
      return commitDoc(s, { ...s.doc, overlays });
    }),

  selectColor: (hex) =>
    setState((s) => {
      if (s.selectedOverlayId) {
        const overlays = s.doc.overlays.map((o) => {
          if (o.id !== s.selectedOverlayId) return o;
          if (o.type === 'frame' || o.type === 'phrase' || o.type === 'shape') {
            return { ...o, style: { ...o.style, backgroundColor: hex } };
          }
          return { ...o, style: { ...o.style, color: hex } };
        });
        return commitDoc(s, { ...s.doc, activeColor: hex, overlays });
      }
      return { doc: { ...s.doc, activeColor: hex } };
    }),

  addPaletteColor: (hex) =>
    setState((s) => {
      const exists = s.doc.palette.includes(hex);
      const palette = exists ? s.doc.palette : [...s.doc.palette, hex];
      return commitDoc(s, { ...s.doc, palette, activeColor: hex });
    }),

  loadDocument: (doc) =>
    setState((s) => ({
      ...commitDoc(s, cloneDoc(doc)),
      activeTab: 'board',
      selectedCellId: null,
      selectedOverlayId: null,
    })),

  createNewBoard: () =>
    setState((s) => {
      const blank: VisionBoardDocument = {
        id: `board-${Date.now()}`,
        name: 'Nuevo Vision Board',
        title: 'Mi Vision Board',
        titleHighlight: '2027',
        subtitle: 'Visualiza • Planea • Crea • Logra',
        grid: { rows: 3, cols: 3, gap: 8, borderRadius: 10, presetId: '3x3' },
        palette: [...s.doc.palette],
        activeColor: s.doc.activeColor,
        cells: Array.from({ length: 9 }, (_, i) => ({ id: `new-cell-${i}` })),
        overlays: [],
        updatedAt: new Date().toISOString(),
      };
      return {
        ...commitDoc(s, blank),
        activeTab: 'board',
        selectedCellId: null,
        selectedOverlayId: null,
      };
    }),

  loadSavedDesigns: async () => {
    try {
      const stored = await get<VisionBoardDocument[]>(SAVED_DESIGNS_KEY);
      if (Array.isArray(stored) && stored.length > 0) {
        setState({ savedDesigns: stored });
      } else {
        const initial = [cloneDoc(DEFAULT_DOCUMENT)];
        await set(SAVED_DESIGNS_KEY, initial);
        setState({ savedDesigns: initial });
      }
    } catch {
      // Fallback if IndexedDB is unavailable
      setState({ savedDesigns: [cloneDoc(DEFAULT_DOCUMENT)] });
    }
  },

  saveCurrentDesign: async () => {
    const { doc, savedDesigns } = getState();
    const updated: VisionBoardDocument = {
      ...cloneDoc(doc),
      updatedAt: new Date().toISOString(),
    };
    const exists = savedDesigns.some((d) => d.id === updated.id);
    const nextList = exists
      ? savedDesigns.map((d) => (d.id === updated.id ? updated : d))
      : [updated, ...savedDesigns];
    setState({ savedDesigns: nextList });
    try {
      await set(SAVED_DESIGNS_KEY, nextList);
    } catch {
      // Ignore storage quota errors silently
    }
  },

  deleteSavedDesign: async (id) => {
    const { savedDesigns } = getState();
    const nextList = savedDesigns.filter((d) => d.id !== id);
    setState({ savedDesigns: nextList });
    try {
      await set(SAVED_DESIGNS_KEY, nextList);
    } catch {
      // Ignore
    }
  },

  duplicateSavedDesign: async (id) => {
    const { savedDesigns } = getState();
    const found = savedDesigns.find((d) => d.id === id);
    if (!found) return;
    const copy: VisionBoardDocument = {
      ...cloneDoc(found),
      id: `board-${Date.now()}`,
      name: `${found.name} (Copia)`,
      updatedAt: new Date().toISOString(),
    };
    const nextList = [copy, ...savedDesigns];
    setState({ savedDesigns: nextList });
    try {
      await set(SAVED_DESIGNS_KEY, nextList);
    } catch {
      // Ignore
    }
  },
}));
